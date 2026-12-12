"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Edges, MeshDistortMaterial } from "@react-three/drei";
import {
  NormalBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  ShaderMaterial,
} from "three";
import { sceneState } from "@/lib/sceneState";
import { AUTHORED_SIZE, rig } from "./rig";

const TEAL = new Color("#0b9c80");
const GOLD = new Color("#e29a1b");

/** Chaotic "raw ad spend" particles converging into the prism. */
function SpendParticles({ count }: { count: number }) {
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
        blending: NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uOrder: { value: 0.3 },
          uOpacity: { value: 0 },
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.5) },
          uWarm: { value: new Color("#e29a1b") },
          uCool: { value: new Color("#0b7d66") },
        },
        vertexShader: /* glsl */ `
          attribute vec4 aSeed;
          uniform float uTime, uOrder, uPixelRatio;
          varying float vAlpha; varying float vMix;
          void main() {
            float speed = 0.05 + aSeed.y * 0.07;
            float t = fract(aSeed.x + uTime * speed * (1.0 + uOrder * 1.2));
            float x = mix(-6.5, -0.2, t);
            float tail = pow(1.0 - t, 1.3);
            float spread = mix(2.4, 0.8, uOrder) * tail;
            float ang = aSeed.z * 6.2831 + uTime * (0.25 + aSeed.w * 0.6) * (1.0 - uOrder * 0.8);
            float wob = sin(uTime * 1.6 + aSeed.w * 23.0 + t * 9.0) * (1.0 - uOrder) * 0.7 * tail;
            vec3 p = vec3(x, sin(ang) * spread + wob + tail * 0.8, cos(ang) * spread * 0.7);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = (2.0 + aSeed.w * 3.5) * uPixelRatio * (14.0 / -mv.z);
            vAlpha = smoothstep(0.2, 0.6, t) * (1.0 - smoothstep(0.93, 1.0, t));
            vMix = aSeed.y;
          }`,
        fragmentShader: /* glsl */ `
          uniform float uOpacity; uniform vec3 uWarm, uCool;
          varying float vAlpha; varying float vMix;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.0, d);
            gl_FragColor = vec4(mix(uWarm, uCool, vMix), a * vAlpha * uOpacity * 0.85);
          }`,
      }),
    [gl],
  );

  useFrame((_, dt) => {
    const u = material.uniforms;
    const energy = rig.spin.prism.energy;
    // Particles rush when you scroll or spin the prism.
    u.uTime.value += dt * (1 + Math.abs(rig.scrollVel) * 2.5 + energy * 2);
    const engage = Math.min(1, Math.hypot(rig.pointer.x, rig.pointer.y) * 0.35);
    u.uOrder.value = Math.min(1, 0.25 + engage + rig.focus * 0.55 + sceneState.pulse * 0.4 + energy * 0.8);
    u.uOpacity.value = rig.w.prism;
  });

  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

/** Focused revenue beam leaving the prism. */
function Beam() {
  const material = useMemo(
    () =>
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uColor: { value: TEAL.clone() },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          uniform float uTime, uIntensity; uniform vec3 uColor; varying vec2 vUv;
          void main() {
            float d = abs(vUv.y - 0.5) * 2.0;
            float core = exp(-d * d * 60.0);
            float glow = exp(-d * d * 7.0) * 0.32;
            float pulses = 0.78 + 0.22 * sin(vUv.x * 46.0 - uTime * 14.0);
            float fade = smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.55, 1.0, vUv.x));
            vec3 col = mix(uColor, vec3(0.486, 0.424, 0.949), smoothstep(0.1, 0.6, vUv.x));
            gl_FragColor = vec4(col, (core + glow) * pulses * fade * uIntensity);
          }`,
      }),
    [],
  );
  const ref = useRef<Group>(null);

  useFrame((state) => {
    const u = material.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    u.uIntensity.value =
      rig.w.prism * (0.55 + rig.focus * 0.6 + sceneState.pulse * 0.9 + Math.abs(rig.pointer.x) * 0.15 + rig.spin.prism.energy * 1.4);
    (u.uColor.value as Color).copy(TEAL).lerp(GOLD, rig.organic);
    if (ref.current) {
      ref.current.rotation.z = -0.22 + rig.pointer.y * 0.1;
      ref.current.scale.y = 1 + rig.focus * 0.5 + sceneState.pulse + rig.spin.prism.energy * 1.2;
    }
  });

  return (
    <group ref={ref} position={[0.35, -0.1, 0]}>
      <mesh position={[6.2, 0, 0]} material={material}>
        <planeGeometry args={[12, 0.55]} />
      </mesh>
    </group>
  );
}

export function Prism({ particles = 900 }: { particles?: number }) {
  const root = useRef<Group>(null);
  const body = useRef<Group>(null);
  const spinY = useRef(0);

  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    const w = rig.w.prism;
    g.visible = w > 0.01;
    if (!g.visible) return;
    g.position.copy(rig.pos);
    g.scale.setScalar((rig.size / AUTHORED_SIZE) * 0.72 * (0.6 + 0.4 * w));
    if (body.current) {
      const s = rig.spin.prism;
      spinY.current += dt * (0.18 + rig.focus * 0.5);
      body.current.rotation.y = spinY.current + s.ry;
      body.current.rotation.x = 0.32 + s.rx + rig.pointer.y * -0.25 + Math.sin(state.clock.elapsedTime * 0.4) * 0.05;
      body.current.rotation.z = rig.pointer.x * -0.18 - rig.scrollVel * 0.35;
      body.current.position.y = rig.scrollVel * -0.4;
      body.current.scale.setScalar(w);
    }
  });

  return (
    <group ref={root}>
      <SpendParticles count={particles} />
      <Beam />
      <group ref={body}>
        <mesh rotation={[0, 0, 0]}>
          <cylinderGeometry args={[1.25, 1.25, 2.9, 3, 1]} />
          <meshPhysicalMaterial
            color="#ffffff"
            roughness={0.06}
            metalness={0}
            transmission={1}
            thickness={1.6}
            ior={1.5}
            iridescence={1}
            iridescenceIOR={1.32}
                        clearcoat={1}
            clearcoatRoughness={0.05}
            envMapIntensity={1.6}
            attenuationColor="#bff5ea"
            attenuationDistance={2.5}
          />
          <Edges threshold={20} color="#0b7d66" />
        </mesh>
        <mesh scale={0.42}>
          <icosahedronGeometry args={[1, 24]} />
          <MeshDistortMaterial color="#eef5f3" metalness={0.9} roughness={0.08} distort={0.4} speed={1.6} envMapIntensity={2.4} emissive="#00c4a1" emissiveIntensity={0.18} />
        </mesh>
      </group>
    </group>
  );
}
