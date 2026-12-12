// Builds the particle hummingbird used by the 3D world (SPEC 6.2C).
//
// Reads the approved mascot render (docs/brand/mascot-master-A.png, faces right, never mirrored),
// samples its alpha mask, inflates it to 3D with a chamfer distance transform, segments the wings
// with signed, shoulder-weighted flap weights, keeps the real pixel colours, shuffles the points so
// any prefix is a uniform subset (runtime tiers take the first N), and writes:
//
//   public/world/hummingbird.bin    SoA: Int16 xyz (normalised) | Uint8 rgb | Int8 wing | Uint8 rand
//   public/world/hummingbird.json   count, scale, bbox, pivots, axes, byte offsets
//
// Same files go to .lab/public/world/ for the world lab.
//
// Usage:  node scripts/build-bird.mjs [--debug <png>]
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "docs/brand/mascot-master-A.png");
const OUT_DIRS = [path.join(ROOT, "public/world"), path.join(ROOT, ".lab/public/world")];
const debugIdx = process.argv.indexOf("--debug");
const DEBUG_PNG = debugIdx > 0 ? process.argv[debugIdx + 1] : null;

// ---------------------------------------------------------------------------------------------
// Tunables
const STRIDE = 3; // candidate grid stride in source pixels (jittered inside each cell)
const FRONT_COUNT = 45000; // front-layer points (the visible face of the bird)
const BACK_COUNT = 17000; // mirrored back-layer points (body and head only), reads as volume when turning
const PX_PER_UNIT = 656; // 1312 px tall master -> 2 world units tall
const BODY_DEPTH = 0.34; // max half-depth of the body/head dome, world units (~0.55 of the half-width ratio)
const WING_DEPTH = 0.11; // max half-depth of wings and tail (about a third of the body, SPEC .55 : .18)
const SEED = 20261211;

// Wing regions and shoulder pivots, read off the master at 1199x1312 (image space, y down).
// Left wing = image left (the near wing), right wing = image right (the far wing).
const LEFT_WING = [
  [0, 110], [395, 110], [400, 300], [440, 380], [515, 460], [570, 530], [592, 590],
  [575, 660], [530, 720], [470, 770], [400, 800], [0, 815],
];
const RIGHT_WING = [
  [790, 430], [1199, 190], [1199, 830], [760, 830], [790, 740], [822, 680],
  [838, 600], [835, 520], [815, 465],
];
const LEFT_PIVOT = [572, 548];
const RIGHT_PIVOT = [826, 528];
// Flap axes run along each wing root (image space direction, y down).
const LEFT_AXIS = [135, 280];
const RIGHT_AXIS = [25, 230];
// Tail: everything in the long forked teal tail below and left of the belly.
const TAIL = [
  [0, 815], [400, 800], [470, 780], [520, 800], [470, 900], [420, 980], [400, 1025],
  [520, 1035], [600, 1312], [0, 1312],
];

// ---------------------------------------------------------------------------------------------
function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(SEED);

function inPoly(poly, x, y) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// ---------------------------------------------------------------------------------------------
const { data: rgba, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
console.log(`master ${W}x${H}`);

const mask = new Uint8Array(W * H);
let minX = W, minY = H, maxX = 0, maxY = 0;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (rgba[(y * W + x) * 4 + 3] > 127) {
      mask[y * W + x] = 1;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

// Two-pass chamfer (3-4) distance transform: distance to the silhouette edge, in px.
const INF = 1e9;
const dist = new Float32Array(W * H);
for (let i = 0; i < W * H; i++) dist[i] = mask[i] ? INF : 0;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (!dist[i]) continue;
    let d = dist[i];
    if (x > 0) d = Math.min(d, dist[i - 1] + 3);
    if (y > 0) {
      d = Math.min(d, dist[i - W] + 3);
      if (x > 0) d = Math.min(d, dist[i - W - 1] + 4);
      if (x < W - 1) d = Math.min(d, dist[i - W + 1] + 4);
    }
    dist[i] = d;
  }
}
for (let y = H - 1; y >= 0; y--) {
  for (let x = W - 1; x >= 0; x--) {
    const i = y * W + x;
    if (!dist[i]) continue;
    let d = dist[i];
    if (x < W - 1) d = Math.min(d, dist[i + 1] + 3);
    if (y < H - 1) {
      d = Math.min(d, dist[i + W] + 3);
      if (x < W - 1) d = Math.min(d, dist[i + W + 1] + 4);
      if (x > 0) d = Math.min(d, dist[i + W - 1] + 4);
    }
    dist[i] = d;
  }
}
for (let i = 0; i < W * H; i++) dist[i] /= 3;

// Region map: 1 = thin part (wings and tail), 0 = body/head. Box-blurred so depth never steps.
const thin = new Float32Array(W * H);
const regionOf = (x, y) => (inPoly(LEFT_WING, x, y) ? -1 : inPoly(RIGHT_WING, x, y) ? 1 : inPoly(TAIL, x, y) ? 2 : 0);
const region = new Int8Array(W * H);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (!mask[i]) continue;
    const r = regionOf(x, y);
    region[i] = r;
    thin[i] = r === 0 ? 0 : 1;
  }
}
function boxBlur(src, radius) {
  const tmp = new Float32Array(W * H);
  const out = new Float32Array(W * H);
  const n = radius * 2 + 1;
  for (let y = 0; y < H; y++) {
    let acc = 0;
    for (let x = -radius; x <= radius; x++) acc += src[y * W + Math.min(W - 1, Math.max(0, x))];
    for (let x = 0; x < W; x++) {
      tmp[y * W + x] = acc / n;
      acc += src[y * W + Math.min(W - 1, x + radius + 1)] - src[y * W + Math.max(0, x - radius)];
    }
  }
  for (let x = 0; x < W; x++) {
    let acc = 0;
    for (let y = -radius; y <= radius; y++) acc += tmp[Math.min(H - 1, Math.max(0, y)) * W + x];
    for (let y = 0; y < H; y++) {
      out[y * W + x] = acc / n;
      acc += tmp[Math.min(H - 1, y + radius + 1) * W + x] - tmp[Math.max(0, y - radius) * W + x];
    }
  }
  return out;
}
const thinSmooth = boxBlur(boxBlur(thin, 14), 14);

// dMax per class so each part gets a full dome of its own depth.
let dMaxBody = 1, dMaxThin = 1;
for (let i = 0; i < W * H; i++) {
  if (!mask[i]) continue;
  if (region[i] === 0) dMaxBody = Math.max(dMaxBody, dist[i]);
  else dMaxThin = Math.max(dMaxThin, dist[i]);
}
console.log(`dMax body ${dMaxBody.toFixed(1)} px, thin ${dMaxThin.toFixed(1)} px`);

// Luminance gradient (Sobel) for detail-weighted sampling: eyes, brows, bill and bib edges get more points.
const lum = new Float32Array(W * H);
for (let i = 0; i < W * H; i++) lum[i] = (0.2126 * rgba[i * 4] + 0.7152 * rgba[i * 4 + 1] + 0.0722 * rgba[i * 4 + 2]) / 255;
const grad = new Float32Array(W * H);
for (let y = 1; y < H - 1; y++) {
  for (let x = 1; x < W - 1; x++) {
    const i = y * W + x;
    const gx = lum[i - W + 1] + 2 * lum[i + 1] + lum[i + W + 1] - lum[i - W - 1] - 2 * lum[i - 1] - lum[i + W - 1];
    const gy = lum[i + W - 1] + 2 * lum[i + W] + lum[i + W + 1] - lum[i - W - 1] - 2 * lum[i - W] - lum[i - W + 1];
    grad[i] = Math.min(1, Math.hypot(gx, gy) * 1.6);
  }
}
const gradSmooth = boxBlur(grad, 3);

const cx = (minX + maxX) / 2;
const cy = (minY + maxY) / 2;

function wingWeight(side, x, y) {
  if (side !== -1 && side !== 1) return 0;
  const [px, py] = side < 0 ? LEFT_PIVOT : RIGHT_PIVOT;
  const r = Math.hypot(x - px, y - py);
  // 0 at the shoulder, 1 toward the tips: the wing bends, never tears.
  return side * smoothstep(18, 330, r);
}

// Candidates on a jittered grid.
const cands = [];
for (let gy = minY; gy <= maxY; gy += STRIDE) {
  for (let gx = minX; gx <= maxX; gx += STRIDE) {
    const x = Math.min(W - 1, gx + Math.floor(rand() * STRIDE));
    const y = Math.min(H - 1, gy + Math.floor(rand() * STRIDE));
    const i = y * W + x;
    if (!mask[i]) continue;
    cands.push(i);
  }
}
console.log(`candidates ${cands.length}`);

// Weighted sampling without replacement (Efraimidis-Spirakis): key = u^(1/w).
function pick(list, count, weightOf) {
  const keyed = list.map((i) => {
    const w = Math.max(1e-4, weightOf(i));
    return [Math.pow(rand(), 1 / w), i];
  });
  keyed.sort((a, b) => b[0] - a[0]);
  return keyed.slice(0, Math.min(count, keyed.length)).map((k) => k[1]);
}

const front = pick(cands, FRONT_COUNT, (i) => 1 + 2.2 * gradSmooth[i]);
const bodyCands = cands.filter((i) => thinSmooth[i] < 0.5);
const back = pick(bodyCands, BACK_COUNT, () => 1);

const points = [];
function depthAt(i) {
  const t = thinSmooth[i];
  const dB = Math.sqrt(Math.min(1, dist[i] / dMaxBody)) * BODY_DEPTH;
  const dT = Math.sqrt(Math.min(1, dist[i] / dMaxThin)) * WING_DEPTH;
  return dB * (1 - t) + dT * t;
}
function pushPoint(i, back) {
  const x = i % W;
  const y = (i - x) / W;
  const jx = (rand() - 0.5) * 1.2;
  const jy = (rand() - 0.5) * 1.2;
  const side = region[i] === -1 || region[i] === 1 ? region[i] : 0;
  let z = depthAt(i);
  // The far (right) wing recedes from the shoulder, the near (left) wing comes forward a touch.
  if (side === 1) z -= 0.12 * smoothstep(0, 380, Math.hypot(x - RIGHT_PIVOT[0], y - RIGHT_PIVOT[1]));
  if (side === -1) z += 0.05 * smoothstep(0, 450, Math.hypot(x - LEFT_PIVOT[0], y - LEFT_PIVOT[1]));
  if (back) z = -z * 0.92 - (rand() * 0.02);
  else z += (rand() - 0.5) * 0.008;
  points.push({
    x: (x + jx - cx) / PX_PER_UNIT,
    y: -(y + jy - cy) / PX_PER_UNIT,
    z,
    r: rgba[i * 4],
    g: rgba[i * 4 + 1],
    b: rgba[i * 4 + 2],
    w: wingWeight(side, x, y),
    rnd: Math.floor(rand() * 256),
  });
}
for (const i of front) pushPoint(i, false);
for (const i of back) pushPoint(i, true);

// Shuffle so any prefix is a uniform subset (tiers take the first N; the glow pass takes the first 8%).
for (let i = points.length - 1; i > 0; i--) {
  const j = Math.floor(rand() * (i + 1));
  const t = points[i];
  points[i] = points[j];
  points[j] = t;
}

const N = points.length;
let ex = 0, ey = 0, ez = 0;
let bminX = Infinity, bminY = Infinity, bminZ = Infinity, bmaxX = -Infinity, bmaxY = -Infinity, bmaxZ = -Infinity;
for (const p of points) {
  ex = Math.max(ex, Math.abs(p.x));
  ey = Math.max(ey, Math.abs(p.y));
  ez = Math.max(ez, Math.abs(p.z));
  bminX = Math.min(bminX, p.x); bmaxX = Math.max(bmaxX, p.x);
  bminY = Math.min(bminY, p.y); bmaxY = Math.max(bmaxY, p.y);
  bminZ = Math.min(bminZ, p.z); bmaxZ = Math.max(bmaxZ, p.z);
}

// SoA layout. Offsets keep Int16 data 2-byte aligned.
const posBytes = N * 3 * 2;
const colBytes = N * 3;
const buf = Buffer.alloc(posBytes + colBytes + N + N);
const pos = new Int16Array(buf.buffer, buf.byteOffset, N * 3);
const col = new Uint8Array(buf.buffer, buf.byteOffset + posBytes, N * 3);
const wing = new Int8Array(buf.buffer, buf.byteOffset + posBytes + colBytes, N);
const rnd = new Uint8Array(buf.buffer, buf.byteOffset + posBytes + colBytes + N, N);
const q = (v, e) => Math.max(-32767, Math.min(32767, Math.round((v / e) * 32767)));
points.forEach((p, i) => {
  pos[i * 3] = q(p.x, ex);
  pos[i * 3 + 1] = q(p.y, ey);
  pos[i * 3 + 2] = q(p.z, ez);
  col[i * 3] = p.r;
  col[i * 3 + 1] = p.g;
  col[i * 3 + 2] = p.b;
  wing[i] = Math.max(-127, Math.min(127, Math.round(p.w * 127)));
  rnd[i] = p.rnd;
});

const toBird = ([x, y]) => [+((x - cx) / PX_PER_UNIT).toFixed(4), +(-(y - cy) / PX_PER_UNIT).toFixed(4), 0];
const axis = ([x, y]) => {
  const l = Math.hypot(x, y);
  return [+(x / l).toFixed(4), +(-y / l).toFixed(4), 0];
};
const meta = {
  version: 1,
  source: "docs/brand/mascot-master-A.png",
  count: N,
  front: front.length,
  back: back.length,
  facing: "+x (bill points right, never mirror)",
  units: "world units, bird is 2.0 tall",
  scale: [+ex.toFixed(5), +ey.toFixed(5), +ez.toFixed(5)],
  bbox: {
    min: [+bminX.toFixed(4), +bminY.toFixed(4), +bminZ.toFixed(4)],
    max: [+bmaxX.toFixed(4), +bmaxY.toFixed(4), +bmaxZ.toFixed(4)],
  },
  pivots: { left: toBird(LEFT_PIVOT), right: toBird(RIGHT_PIVOT) },
  axes: { left: axis(LEFT_AXIS), right: axis(RIGHT_AXIS) },
  format: {
    layout: "SoA",
    position: { type: "Int16", normalized: true, components: 3, offset: 0, note: "multiply by scale" },
    color: { type: "Uint8", normalized: true, components: 3, offset: posBytes, space: "sRGB" },
    wing: { type: "Int8", normalized: true, components: 1, offset: posBytes + colBytes, note: "-1 left wing, +1 right wing, 0 body" },
    random: { type: "Uint8", normalized: true, components: 1, offset: posBytes + colBytes + N },
  },
  bytes: buf.length,
};

for (const dir of OUT_DIRS) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, "hummingbird.bin"), buf);
  writeFileSync(path.join(dir, "hummingbird.json"), JSON.stringify(meta, null, 2) + "\n");
}
console.log(`wrote ${N} points, ${(buf.length / 1024).toFixed(1)} KB, scale ${meta.scale.join(", ")}`);

// ---------------------------------------------------------------------------------------------
// Debug sheet: front (true colours) | side (depth) | front (wing weights) | top (depth spread).
if (DEBUG_PNG) {
  const P = 560; // panel size
  const SW = P * 4;
  const SH = P;
  const img = Buffer.alloc(SW * SH * 3, 18);
  const scale = P / 2.3;
  const plot = (panel, u, v, r, g, b) => {
    const px = Math.round(panel * P + P / 2 + u * scale);
    const py = Math.round(SH / 2 - v * scale);
    if (px < panel * P || px >= (panel + 1) * P || py < 0 || py >= SH) return;
    const o = (py * SW + px) * 3;
    img[o] = r;
    img[o + 1] = g;
    img[o + 2] = b;
  };
  // sort by z so nearer points overwrite
  const byZ = [...points].sort((a, b) => a.z - b.z);
  for (const p of byZ) plot(0, p.x, p.y, p.r, p.g, p.b);
  const byX = [...points].sort((a, b) => a.x - b.x);
  for (const p of byX) {
    const t = (p.z / ez + 1) / 2;
    plot(1, p.z * 1.0 * 1.6, p.y, Math.round(40 + 200 * t), Math.round(90 + 120 * (1 - Math.abs(t - 0.5))), Math.round(240 - 200 * t));
  }
  for (const p of byZ) {
    const w = p.w;
    const r = w < 0 ? Math.round(255 * -w) : 40;
    const g = Math.round(60 + 60 * (1 - Math.abs(w)));
    const b = w > 0 ? Math.round(255 * w) : 40;
    plot(2, p.x, p.y, r, g, b);
  }
  // top view (x vs z) shows the depth spread of wings vs body
  const byY = [...points].sort((a, b) => a.y - b.y);
  for (const p of byY) plot(3, p.x, p.z * 1.6, p.r, p.g, p.b);
  // pivots
  for (const pv of [meta.pivots.left, meta.pivots.right]) {
    for (let k = -6; k <= 6; k++) {
      plot(2, pv[0] + k / scale, pv[1], 255, 255, 255);
      plot(2, pv[0], pv[1] + k / scale, 255, 255, 255);
    }
  }
  await sharp(img, { raw: { width: SW, height: SH, channels: 3 } }).png().toFile(DEBUG_PNG);
  console.log(`debug sheet ${DEBUG_PNG}`);
}
