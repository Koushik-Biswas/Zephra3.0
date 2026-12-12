"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { NormalBlending, Color, Group, Mesh, MeshStandardMaterial, ShaderMaterial } from "three";
import { AUTHORED_SIZE, rig, smoothstep } from "./rig";

const RINGS = [
  { r: 1.25, axis: [1, 0.3, 0], speed: 0.6 },
  { r: 1.55, axis: [0.2, 1, 0.1], speed: -0.45 },
  { r: 1.85, axis: [0.6, 0.2, 1], speed: 0.32 },
];

/** The locked Conversion Core: amber heart, chrome rings that align and lock. */
export function Vault() {
  const root = useRef<Group>(null);
  const core = useRef<Mesh>(null);
  const rings = useRef<(Group | null)[]>([]);
  const spinT = useRef(0);
  const glowMaterial = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: NormalBlending,
        uniforms: { uIntensity: { value: 0 }, uColor: { value: new Color("#f0b04a") } },
        vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: /* glsl */ `
          uniform float uIntensity; uniform vec3 uColor; varying vec2 vUv;
          void main(){ float d = length(vUv - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - d), 2.4);
            gl_FragColor = vec4(uColor, a * uIntensity); }`,
      }),
    [],
  );
  const coreMaterial = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#5a3a08",
        emissive: new Color("#f2a623"),
        emissiveIntensity: 1.4,
        metalness: 0.6,
        roughness: 0.3,
        flatShading: true,
      }),
    [],
  );

  useFrame((state, rawDt) => {
    const g = root.current;
    if (!g) return;
    const w = rig.w.vault;
    g.visible = w > 0.01;
    if (!g.visible) return;
    const t = state.clock.elapsedTime;
    g.position.copy(rig.pos);
    g.scale.setScalar((rig.size / AUTHORED_SIZE) * (0.7 + 0.3 * w));
    const s = rig.spin.vault;
    g.rotation.y = rig.pointer.x * 0.25 + s.ry * 0.35;
    g.rotation.x = rig.pointer.y * -0.15 + s.rx * 0.35;

    // Rings spin freely, then lock into alignment as the section centres.
    // Throwing the core unlocks them; they settle and re-lock as it slows.
    const lock = smoothstep(0.55, 0.98, w) * (1 - smoothstep(0.08, 0.5, s.energy));
    spinT.current += rawDt * (1 + s.energy * 6);
    RINGS.forEach((spec, i) => {
      const ring = rings.current[i];
      if (!ring) return;
      const free = spinT.current * spec.speed;
      ring.rotation.set(
        spec.axis[0] * free * (1 - lock) + lock * (Math.PI / 2) * 0.12 * i,
        spec.axis[1] * free * (1 - lock),
        spec.axis[2] * free * (1 - lock) + lock * i * 0.9,
      );
      ring.scale.setScalar(w);
    });

    if (core.current) {
      core.current.rotation.y = t * 0.35;
      core.current.rotation.x = t * 0.2;
      core.current.scale.setScalar(0.62 * w * (1 + Math.sin(t * 2.2) * 0.03 * lock));
    }
    coreMaterial.emissiveIntensity = 0.8 + lock * 1.6;
    glowMaterial.uniforms.uIntensity.value = w * (0.35 + lock * 0.55);
  });

  return (
    <group ref={root}>
      <spotLight position={[0, 6, 4]} angle={0.5} penumbra={0.8} intensity={60} color="#ffc56b" distance={20} />
      <mesh position={[0, 0, -0.6]} material={glowMaterial}>
        <planeGeometry args={[7, 7]} />
      </mesh>
      <mesh ref={core} material={coreMaterial}>
        <icosahedronGeometry args={[1, 1]} />
      </mesh>
      {RINGS.map((spec, i) => (
        <group
          key={i}
          ref={(r) => {
            rings.current[i] = r;
          }}
        >
          <mesh>
            <torusGeometry args={[spec.r, 0.035, 12, 140]} />
            <meshStandardMaterial color="#c9ced1" metalness={1} roughness={0.18} envMapIntensity={1.4} />
          </mesh>
          {[0, 1, 2, 3].map((k) => (
            <mesh
              key={k}
              position={[Math.cos((k * Math.PI) / 2) * spec.r, Math.sin((k * Math.PI) / 2) * spec.r, 0]}
              rotation={[0, 0, (k * Math.PI) / 2]}
            >
              <boxGeometry args={[0.16, 0.06, 0.1]} />
              <meshStandardMaterial color="#f2a623" emissive="#f2a623" emissiveIntensity={0.6} metalness={0.8} roughness={0.3} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}
