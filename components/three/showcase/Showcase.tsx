"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial, PerformanceMonitor } from "@react-three/drei";
import { Bloom, DepthOfField, EffectComposer, Vignette } from "@react-three/postprocessing";
import {
  CanvasTexture,
  Color,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LinearFilter,
  Mesh,
  MeshBasicMaterial,
  NearestFilter,
  ShaderMaterial,
  Shape,
  Vector3,
  type BufferGeometry,
  type PerspectiveCamera,
} from "three";
import { showcase } from "@/lib/content-v9-legacy";

/* ─────────────────────────── Art direction ─────────────────────────── */

/** The one colour in a black and white world. Swap here to re-grade the shot. */
export const SIGNAL = "#00d6a9";
const TARGET = new Vector3(0, 1.62, 0);
const ORBIT_R = 11.8;
const ORBIT_AMP = (20 * Math.PI) / 180; // ±20° = a 40° arc
const SHOULDER = new Vector3(0.62, 2.95, 0.1);

const LOOK = {
  dark: { bg: "#07080a", floor: "#0b0c0e", line: "#f2f2f2", ledOff: "#16191c", ledGain: 2.2, mix: 2.2, bloom: 0.7, vignette: 0.7, env: 1.1, envBg: "#2a2b2e" },
  light: { bg: "#efeeea", floor: "#dcdbd6", line: "#0f1012", ledOff: "#c9c8c3", ledGain: 1.15, mix: 1.0, bloom: 0.3, vignette: 0.3, env: 1.2, envBg: "#a9aaac" },
};
type Look = (typeof LOOK)["dark"];

/* ───────────────────────────── Timeline ────────────────────────────── */

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
/** Deterministic flicker for "power on" moments. */
const flicker = (t: number, seed: number) => (Math.sin(Math.floor(t * 34) * 12.9898 + seed * 78.233) * 43758.5453) % 1 > 0.35;

/* ───────────────────────────── Geometry ────────────────────────────── */

/** A twisted, tapered triangular prism, jittered into ~2,000 flat facets. */
function makeLotGeometry(): BufferGeometry {
  const h = 2.25;
  const g = new CylinderGeometry(1, 1, h, 36, 26, false);
  const pos = g.attributes.position;
  const v = new Vector3();
  const corner = (k: number) => {
    const a = (k % 3) * ((Math.PI * 2) / 3);
    return [Math.sin(a), Math.cos(a)];
  };
  const hash = (x: number, y: number, z: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
    return s - Math.floor(s) - 0.5;
  };
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const t = (v.y + h / 2) / h;
    const r = Math.hypot(v.x, v.z);
    const seed = hash(Math.round(v.x * 1e3), Math.round(v.y * 1e3), Math.round(v.z * 1e3));
    if (r < 1e-4) {
      pos.setXYZ(i, 0, v.y + (t > 0.5 ? 0.06 : 0), 0);
      continue;
    }
    const a = (Math.atan2(v.x, v.z) + Math.PI * 2) % (Math.PI * 2);
    const k = a / ((Math.PI * 2) / 3);
    const side = Math.floor(k);
    const f = k - side;
    const [x0, z0] = corner(side);
    const [x1, z1] = corner(side + 1);
    // Point on the triangle, softened toward the circle for chamfered edges.
    let px = x0 + (x1 - x0) * f;
    let pz = z0 + (z1 - z0) * f;
    px = px * 0.82 + Math.sin(a) * 0.18 * 0.62;
    pz = pz * 0.82 + Math.cos(a) * 0.18 * 0.62;
    const scale = (0.78 - 0.2 * t) * r * (1 + seed * 0.07);
    const tw = t * 0.95 - 0.3;
    const cx = px * Math.cos(tw) - pz * Math.sin(tw);
    const cz = px * Math.sin(tw) + pz * Math.cos(tw);
    pos.setXYZ(i, cx * scale, v.y + seed * 0.035, cz * scale);
  }
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  g.dispose();
  return flat;
}

function makeGearGeometry(): BufferGeometry {
  const shape = new Shape();
  const teeth = 12;
  for (let i = 0; i < teeth * 2; i++) {
    const a0 = (i / (teeth * 2)) * Math.PI * 2;
    const a1 = ((i + 1) / (teeth * 2)) * Math.PI * 2;
    const r = i % 2 ? 0.48 : 0.6;
    if (i === 0) shape.moveTo(Math.cos(a0) * r, Math.sin(a0) * r);
    shape.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
    shape.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
  }
  const hole = new Shape();
  hole.absarc(0, 0, 0.18, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const g = new ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1, curveSegments: 6 });
  g.center();
  return g;
}

/* ─────────────────────────── LED dot matrix ────────────────────────── */

const ROWS = 9;
const SS = 4; // supersampling of the text raster

function makeTextGrid(text: string, minCols: number) {
  const probe = document.createElement("canvas").getContext("2d")!;
  const font = `700 ${ROWS * SS * 0.86}px ui-monospace, "SFMono-Regular", Menlo, monospace`;
  probe.font = font;
  const one = probe.measureText(text).width;
  const reps = Math.max(1, Math.round((minCols * SS) / one));
  const cols = Math.ceil((one * reps) / SS);
  const c = document.createElement("canvas");
  c.width = cols * SS;
  c.height = ROWS * SS;
  const ctx = c.getContext("2d")!;
  ctx.font = font;
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "middle";
  for (let i = 0; i < reps; i++) ctx.fillText(text, i * one, (ROWS * SS) / 2 + SS * 0.4);
  const tex = new CanvasTexture(c);
  tex.minFilter = LinearFilter;
  tex.magFilter = NearestFilter;
  tex.generateMipmaps = false;
  return { tex, cols };
}

function LedBand({
  text,
  radius,
  height,
  y,
  tilt,
  start,
  dir,
  look,
}: {
  text: string;
  radius: number;
  height: number;
  y: number;
  tilt: [number, number];
  start: number;
  dir: 1 | -1;
  look: Look;
}) {
  const t0 = useRef<number | null>(null);
  const offset = useRef(0);
  const { tex, cols } = useMemo(() => makeTextGrid(text, Math.round(radius * 2 * Math.PI * 46)), [text, radius]);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        toneMapped: false,
        uniforms: {
          uText: { value: tex },
          uGrid: { value: [cols, ROWS] },
          uOffset: { value: 0 },
          uReveal: { value: 0 },
          uOn: { value: new Color(SIGNAL) },
          uOff: { value: new Color(look.ledOff) },
          uGain: { value: look.ledGain },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          uniform sampler2D uText; uniform vec2 uGrid; uniform float uOffset, uReveal, uGain; uniform vec3 uOn, uOff;
          varying vec2 vUv;
          void main() {
            vec2 uv = vec2(fract(vUv.x + uOffset), vUv.y);
            vec2 g = uv * uGrid;
            vec2 cell = floor(g);
            float d = length(fract(g) - 0.5);
            float dotMask = smoothstep(0.44, 0.30, d);
            float lit = step(0.42, texture2D(uText, (cell + 0.5) / uGrid).r);
            // The ring powers on progressively around its circumference.
            float shown = 1.0 - smoothstep(uReveal - 0.015, uReveal, vUv.x);
            float head = exp(-pow((vUv.x - uReveal) * 38.0, 2.0)) * step(uReveal, 0.999);
            float on = lit * shown;
            vec3 col = mix(uOff, uOn * uGain, on) + uOn * uGain * head * 0.6;
            float a = dotMask * (mix(0.22, 1.0, on) + head * 0.4);
            if (!gl_FrontFacing) { a *= 0.32; col *= 0.7; }
            gl_FragColor = vec4(col, a);
          }`,
      }),
    [tex, cols, look.ledOff, look.ledGain],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame((state, dt) => {
    if (t0.current === null) t0.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - t0.current;
    const u = material.uniforms;
    u.uReveal.value = ease(seg(t, start, start + 1.4)) * 1.02;
    // Spin begins as the reveal completes.
    offset.current += dt * 0.018 * dir * ease(seg(t, start + 1.1, start + 2.2));
    u.uOffset.value = offset.current;
  });

  return (
    <group position={[0, y, 0]} rotation={[tilt[0], 0, tilt[1]]}>
      <mesh material={material} renderOrder={2}>
        <cylinderGeometry args={[radius, radius, height, 160, 1, true]} />
      </mesh>
    </group>
  );
}

/** Hairline ring that flickers on and grows to size. */
function ThinRing({ radius, y, tilt, start, look }: { radius: number; y: number; tilt: number; start: number; look: Look }) {
  const ref = useRef<Mesh>(null);
  const t0 = useRef<number | null>(null);
  const mat = useMemo(() => new MeshBasicMaterial({ color: new Color(SIGNAL).multiplyScalar(look.ledGain * 0.7), toneMapped: false, transparent: true }), [look.ledGain]);
  useEffect(() => () => mat.dispose(), [mat]);
  useFrame((state) => {
    if (t0.current === null) t0.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - t0.current;
    const m = ref.current;
    if (!m) return;
    const on = t > start + 0.45 ? 1 : t > start ? (flicker(t, radius) ? 1 : 0.1) : 0;
    mat.opacity = on;
    m.scale.setScalar(0.62 + 0.38 * ease(seg(t, start, start + 0.9)));
  });
  return (
    <mesh ref={ref} position={[0, y, 0]} rotation={[Math.PI / 2 + tilt, 0, 0]} material={mat}>
      <torusGeometry args={[radius, 0.0045, 6, 200]} />
    </mesh>
  );
}

/* ───────────────────────────── Set pieces ──────────────────────────── */

function Pedestal({ radius = 1.1, height = 1, look, position = [0, 0, 0] as [number, number, number], children }: {
  radius?: number;
  height?: number;
  look: Look;
  position?: [number, number, number];
  children?: React.ReactNode;
}) {
  const lugs = 10;
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[radius, radius, height, 96]} />
        <meshPhysicalMaterial color="#060607" roughness={0.12} metalness={0.25} clearcoat={1} clearcoatRoughness={0.05} />
      </mesh>
      {[0.16, 0.84].map((k) => (
        <mesh key={k} position={[0, height * k, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius + 0.012, 0.028 * radius, 12, 120]} />
          <meshStandardMaterial color="#f4f4f4" metalness={1} roughness={0.07} />
        </mesh>
      ))}
      {Array.from({ length: lugs }, (_, i) => {
        const a = (i / lugs) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.sin(a) * (radius + 0.02), height / 2, Math.cos(a) * (radius + 0.02)]} rotation={[0, a, 0]}>
            <boxGeometry args={[0.07 * radius, height * 0.5, 0.05 * radius]} />
            <meshStandardMaterial color="#f4f4f4" metalness={1} roughness={0.1} />
          </mesh>
        );
      })}
      {/* Thin ring on the top face. */}
      <mesh position={[0, height + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius * 0.86, radius * 0.875, 128]} />
        <meshBasicMaterial color={look.line} toneMapped={false} />
      </mesh>
      {/* Larger ring on the floor. */}
      <mesh position={[0, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius * 1.72, radius * 1.74, 160]} />
        <meshBasicMaterial color={look.line} toneMapped={false} />
      </mesh>
      {children}
    </group>
  );
}

function Lot() {
  const geo = useMemo(() => makeLotGeometry(), []);
  const ref = useRef<Group>(null);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
  });
  return (
    <group ref={ref} position={[0, 1 + 1.125, 0]}>
      <mesh geometry={geo}>
        <meshStandardMaterial color="#f2f2f2" metalness={1} roughness={0.1} flatShading envMapIntensity={1.6} />
      </mesh>
    </group>
  );
}

/** The "lantern": a faceted signal gem at chest height. Its light slides over the facets and floor. */
function Lantern() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const g = ref.current;
    if (!g) return;
    g.position.set(0.95 + Math.sin(t * 0.6) * 0.08, 2.15 + Math.sin(t * 1.1) * 0.05, 0.75 + Math.cos(t * 0.6) * 0.1);
    g.rotation.set(t * 0.5, t * 0.7, 0);
  });
  return (
    <group ref={ref}>
      <mesh>
        <octahedronGeometry args={[0.12, 0]} />
        <meshStandardMaterial color={SIGNAL} emissive={SIGNAL} emissiveIntensity={2.2} toneMapped={false} flatShading />
      </mesh>
      <pointLight color={SIGNAL} intensity={9} distance={6} decay={2} />
    </group>
  );
}

function Gear() {
  const geo = useMemo(() => makeGearGeometry(), []);
  const ref = useRef<Mesh>(null);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * 0.25;
  });
  return (
    <mesh ref={ref} geometry={geo} position={[0, 1.42, 0]}>
      <meshStandardMaterial color="#e8e8e8" metalness={1} roughness={0.08} flatShading />
    </mesh>
  );
}

/* ─────────────────────────── Camera + overlay ──────────────────────── */

export type OverlayRefs = {
  card: RefObject<HTMLDivElement | null>;
  line: RefObject<SVGLineElement | null>;
  dot: RefObject<SVGCircleElement | null>;
  drag: RefObject<{ v: number; offset: number }>;
};

function Director({ overlay, wide }: { overlay: OverlayRefs; wide: boolean }) {
  const { camera, size } = useThree();
  const cam = camera as PerspectiveCamera;
  const v = useMemo(() => new Vector3(), []);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Shift the frame so the lot sits right of the copy on wide screens.
    if (wide) cam.setViewOffset(size.width, size.height, -size.width * 0.19, 0, size.width, size.height);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
  }, [cam, size.width, size.height, wide]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.1);
    const t = state.clock.elapsedTime;
    const drag = overlay.drag.current;
    drag.offset += drag.v;
    drag.v *= Math.exp(-3.2 * dt);
    drag.offset *= Math.exp(-0.35 * dt); // drift home after a throw

    // A slow 40° arc, eased at both ends, plus the visitor's own hand.
    const a = Math.sin(t * ((Math.PI * 2) / 14)) * ORBIT_AMP + drag.offset + pointer.current.x * 0.05;
    const h = 2.35 - pointer.current.y * 0.18;
    cam.position.set(Math.sin(a) * ORBIT_R, h, Math.cos(a) * ORBIT_R);
    cam.lookAt(TARGET);
    // Fresh matrices now, or the callout lags a frame behind the orbit.
    cam.updateMatrixWorld();

    // Pin the callout to the shoulder, but keep it fully in frame.
    const card = overlay.card.current;
    if (!card) return;
    v.copy(SHOULDER).project(cam);
    const W = size.width;
    const H = size.height;
    const sx = (v.x * 0.5 + 0.5) * W;
    const sy = (-v.y * 0.5 + 0.5) * H;
    const cw = card.offsetWidth;
    const ch = card.offsetHeight;
    const bottomSafe = (document.getElementById("results")?.offsetHeight ?? 120) + 24;
    const margin = 28;
    const x = Math.min(W - cw - margin, Math.max(sx + 90, margin));
    const y = Math.min(H - bottomSafe - ch, Math.max(96, sy - ch * 0.55));
    card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    const line = overlay.line.current;
    if (line) {
      // Join the card at its nearest edge, whichever side the shoulder is on.
      const over = sx >= x && sx <= x + cw;
      const x2 = over ? sx : sx < x ? x : x + cw;
      const y2 = over ? (sy < y ? y : y + ch) : y + 30;
      line.setAttribute("x1", sx.toFixed(1));
      line.setAttribute("y1", sy.toFixed(1));
      line.setAttribute("x2", x2.toFixed(1));
      line.setAttribute("y2", y2.toFixed(1));
    }
    const dot = overlay.dot.current;
    if (dot) {
      dot.setAttribute("cx", sx.toFixed(1));
      dot.setAttribute("cy", sy.toFixed(1));
    }
  });
  return null;
}

/* ─────────────────────────────── Scene ─────────────────────────────── */

function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => mo.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

export default function Showcase({ overlay, onReady, active }: { overlay: OverlayRefs; onReady: () => void; active: boolean }) {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false);
  const look = dark ? LOOK.dark : LOOK.light;
  const [hq, setHq] = useState(true);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, hq ? 1.6 : 1.1]}
      camera={{ position: [0, 2.35, ORBIT_R], fov: 30, near: 0.1, far: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance", stencil: false }}
      onCreated={() => window.setTimeout(onReady, 400)}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setHq(false)} onIncline={() => setHq(true)} flipflops={3} />
      <color attach="background" args={[look.bg]} />
      <fog attach="fog" args={[look.bg, 15, 32]} />
      <Director overlay={overlay} wide={wide} />

      {/* Key: one large soft source overhead. Rim: hard, from behind. Kicker: low and frontal. */}
      <spotLight position={[0, 9, 1.5]} angle={0.55} penumbra={1} intensity={dark ? 160 : 120} decay={2} />
      <spotLight position={[0.5, 4.5, -6]} angle={0.32} penumbra={0.15} intensity={dark ? 420 : 260} decay={2} />
      <pointLight position={[-2.6, 0.35, 3.4]} intensity={dark ? 7 : 5} decay={2} />
      <ambientLight intensity={dark ? 0.06 : 0.5} />

      <Environment resolution={256} frames={1} environmentIntensity={look.env}>
        {/* A grey studio wall, so mirror facets read as silver instead of void. */}
        <color attach="background" args={[look.envBg]} />
        <Lightformer form="rect" intensity={1.2} position={[0, 2, 9]} scale={[16, 6, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2.2} position={[0, 9, 0]} rotation-x={Math.PI / 2} scale={[12, 12, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={7} position={[0, 3, -8]} scale={[10, 0.35, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.4} position={[0, 0.2, 8]} scale={[12, 0.5, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={3.2} position={[6, 2, 1]} rotation-y={-Math.PI / 2} scale={[6, 0.25, 1]} color={SIGNAL} />
        <Lightformer form="rect" intensity={1.6} position={[-7, 3, -1]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} color="#ffffff" />
      </Environment>

      {/* Hero lot */}
      <Pedestal look={look}>
        <Lot />
      </Pedestal>
      <Lantern />
      <LedBand text={showcase.band} radius={1.2} height={0.3} y={2.25} tilt={[0.12, -0.07]} start={0.3} dir={1} look={look} />
      <LedBand text={showcase.lowerBand} radius={1.0} height={0.18} y={1.45} tilt={[-0.05, 0.04]} start={0.75} dir={-1} look={look} />
      <ThinRing radius={0.95} y={3.5} tilt={0.06} start={1.2} look={look} />
      <ThinRing radius={2.15} y={2.05} tilt={-0.1} start={1.4} look={look} />

      {/* Supporting lots, out of focus. */}
      <Pedestal look={look} radius={0.75} height={0.8} position={[-3.6, 0, -5]}>
        <mesh position={[0, 0.8 + 0.75, 0]} rotation={[0, 0.4, 0]}>
          <octahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial color="#e8e8e8" metalness={1} roughness={0.06} flatShading />
        </mesh>
      </Pedestal>
      <Pedestal look={look} radius={0.7} height={0.75} position={[3.2, 0, 3.6]}>
        <Gear />
      </Pedestal>

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <MeshReflectorMaterial
          resolution={hq ? 768 : 384}
          blur={[380, 110]}
          mixBlur={1}
          mixStrength={look.mix}
          roughness={0.85}
          depthScale={1.1}
          minDepthThreshold={0.35}
          maxDepthThreshold={1.4}
          color={look.floor}
          metalness={0.55}
          mirror={0.6}
        />
      </mesh>

      <EffectComposer multisampling={hq ? 4 : 0}>
        <DepthOfField worldFocusDistance={ORBIT_R} worldFocusRange={3.2} bokehScale={hq ? 5 : 3} />
        <Bloom mipmapBlur luminanceThreshold={0.85} luminanceSmoothing={0.2} intensity={look.bloom} />
        <Vignette offset={0.25} darkness={look.vignette} />
      </EffectComposer>
    </Canvas>
  );
}
