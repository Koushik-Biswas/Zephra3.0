"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  Object3D,
  ShaderMaterial,
  Vector3,
} from "three";
import { AUTHORED_SIZE, rig } from "./rig";

const SHARDS = 34;
const Y_AXIS = new Vector3(0, 1, 0);

/** Cone of rings and spokes with deliberately missing, displaced segments. */
function buildFracturedFunnel() {
  const rings = 8;
  const spokes = 30;
  const top = 1.7;
  const bottom = 0.22;
  const yTop = 1.5;
  const yBottom = -1.3;
  const pts: number[] = [];
  const crack = (i: number, j: number) => ((i * 73 + j * 151) % 17) / 17;
  const vertex = (i: number, j: number) => {
    const t = i / (rings - 1);
    const r = top + (bottom - top) * t;
    const a = (j / spokes) * Math.PI * 2;
    const c = crack(i, j);
    const push = c > 0.86 ? 0.18 : 0;
    return [Math.cos(a) * (r + push), yTop + (yBottom - yTop) * t - push * 0.6, Math.sin(a) * (r + push)];
  };
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < spokes; j++) {
      // Ring segment, skipped where the funnel is "cracked".
      if (crack(i, j) < 0.82) pts.push(...vertex(i, j), ...vertex(i, (j + 1) % spokes));
      if (i < rings - 1 && j % 2 === 0 && crack(j, i) < 0.88) pts.push(...vertex(i, j), ...vertex(i + 1, j));
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pts), 3));
  return g;
}

/** Gold "currency" draining from the cracks. Normal blending so it reads on light paper. */
function LeakingCoins({ count }: { count: number }) {
  const { gl } = useThree();
  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    const seeds = new Float32Array(count * 4);
    for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
    g.setAttribute("position", new BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aSeed", new BufferAttribute(seeds, 4));
    return g;
  }, [count]);

  const material = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.5) },
          uColor: { value: new Color("#b4741a") },
          uHot: { value: new Color("#f2a623") },
        },
        vertexShader: /* glsl */ `
          attribute vec4 aSeed;
          uniform float uTime, uPixelRatio;
          varying float vAlpha; varying float vHot;
          void main() {
            // Five leak points around the lower funnel, plus the spout.
            float leak = floor(aSeed.x * 6.0);
            float ang = leak * 1.13 + 0.4;
            float r = leak > 4.5 ? 0.1 : 0.55 + leak * 0.12;
            float y0 = leak > 4.5 ? -1.3 : -0.2 - leak * 0.18;
            float t = fract(aSeed.y + uTime * (0.16 + aSeed.z * 0.12));
            vec3 p = vec3(cos(ang) * r, y0, sin(ang) * r);
            vec3 drift = vec3(cos(ang), 0.0, sin(ang)) * t * (0.4 + aSeed.w * 0.9);
            p += drift + vec3(sin(aSeed.w * 30.0 + t * 6.0) * 0.12, -t * t * 4.2, 0.0);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = (3.0 + aSeed.w * 3.0) * uPixelRatio * (14.0 / -mv.z);
            vAlpha = smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.65, 1.0, t));
            vHot = 1.0 - t;
          }`,
        fragmentShader: /* glsl */ `
          uniform float uOpacity; uniform vec3 uColor, uHot;
          varying float vAlpha; varying float vHot;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float rim = smoothstep(0.32, 0.5, d);
            vec3 col = mix(mix(uColor, uHot, vHot * 0.6), uColor * 0.7, rim);
            gl_FragColor = vec4(col, vAlpha * uOpacity);
          }`,
      }),
    [gl],
  );

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uOpacity.value = rig.w.shards;
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

export function Shards() {
  const root = useRef<Group>(null);
  const funnel = useRef<Group>(null);
  const mesh = useRef<InstancedMesh>(null);
  const funnelGeometry = useMemo(() => buildFracturedFunnel(), []);
  const lineMaterial = useMemo(
    () => new LineBasicMaterial({ color: "#16161b", transparent: true, opacity: 0 }),
    [],
  );

  const shards = useMemo(
    () =>
      Array.from({ length: SHARDS }, (_, i) => {
        const dir = new Vector3(Math.random() - 0.5, Math.random() - 0.35, Math.random() - 0.5).normalize();
        return {
          dir,
          dist: 1.9 + Math.random() * 1.6,
          spin: new Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(0.8),
          scale: 0.5 + Math.random() * 0.9,
          phase: i * 0.7,
          // Spring-damper state for cursor physics.
          off: new Vector3(),
          vel: new Vector3(),
        };
      }),
    [],
  );
  const dummy = useMemo(() => new Object3D(), []);
  const local = useMemo(() => new Vector3(), []);
  const tmp = useMemo(() => new Vector3(), []);

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const g = root.current;
    const m = mesh.current;
    if (!g || !m) return;
    const w = rig.w.shards;
    g.visible = w > 0.01;
    if (!g.visible) return;
    const t = state.clock.elapsedTime;
    g.position.copy(rig.pos);
    g.scale.setScalar(rig.size / AUTHORED_SIZE);

    // Shards burst outward as the section takes over; fast scrolling scatters them further.
    const burst = Math.pow(w, 0.7) * (1 + Math.abs(rig.scrollVel) * 0.35);
    // Cursor in shard space, for repulsion.
    local.copy(rig.pointerWorld).sub(g.position).divideScalar(g.scale.x);
    const spinY = rig.spin.shards.ry;
    shards.forEach((s, i) => {
      const r = s.dist * burst + Math.sin(t * 0.6 + s.phase) * 0.08;
      dummy.position.copy(s.dir).multiplyScalar(r);
      dummy.position.y += Math.sin(t * 0.5 + s.phase) * 0.1;
      dummy.position.applyAxisAngle(Y_AXIS, spinY);
      // Spring-damper: pushed away by the cursor, pulled home by the spring.
      tmp.copy(dummy.position).add(s.off).sub(local);
      tmp.z = 0;
      const d = tmp.length();
      if (d < 1.4 && d > 0.0001) s.vel.addScaledVector(tmp.normalize(), (1.4 - d) * 26 * dt);
      s.vel.addScaledVector(s.off, -14 * dt).multiplyScalar(Math.exp(-4 * dt));
      s.off.addScaledVector(s.vel, dt);
      dummy.position.add(s.off);
      const kick = s.vel.length();
      dummy.rotation.set(t * s.spin.x + s.phase + kick, t * s.spin.y + spinY, t * s.spin.z);
      dummy.scale.setScalar(s.scale * w);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;

    lineMaterial.opacity = 0.6 * w;
    lineMaterial.color.set(document.documentElement.classList.contains("dark") ? "#c9d1d6" : "#16161b");
    if (funnel.current) {
      funnel.current.rotation.y = t * 0.12 + rig.pointer.x * 0.3 + rig.spin.shards.ry;
      funnel.current.rotation.x = 0.22 + rig.pointer.y * -0.1 + rig.spin.shards.rx;
    }
  });

  return (
    <group ref={root}>
      <group ref={funnel}>
        <lineSegments geometry={funnelGeometry} material={lineMaterial} />
        <LeakingCoins count={280} />
      </group>
      <instancedMesh ref={mesh} args={[undefined, undefined, SHARDS]} frustumCulled={false}>
        <tetrahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#5b6470" metalness={0.55} roughness={0.28} envMapIntensity={1.6} flatShading />
      </instancedMesh>
    </group>
  );
}
