"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { RigUpdater } from "./RigUpdater";
import { Shards } from "./Shards";
import { Gears } from "./Gears";
import { Vault } from "./Vault";
import { PointerLight } from "./PointerLight";

/**
 * One fixed, transparent canvas behind the page copy. Section anchors decide
 * where the scene sits and which state it is in, so the same object morphs
 * from prism to shards to gears to vault as the visitor scrolls.
 */
export default function Experience({ onReady }: { onReady?: () => void }) {
  const [dpr, setDpr] = useState(1.5);

  return (
    <Canvas
      dpr={[1, dpr]}
      camera={{ position: [0, 0, 14], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", stencil: false }}
      onCreated={({ gl }) => {
        gl.setClearAlpha(0);
        // Give the first frames time to compile shaders before we hide fallbacks.
        window.setTimeout(() => onReady?.(), 350);
      }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} flipflops={3} />
      <RigUpdater />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />
      <PointerLight />
      {/* Baked studio lighting: rendered once, no network HDR. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 2, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2.2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 1.4, 1]} color="#9ff2df" />
        <Lightformer form="rect" intensity={1.6} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 1.2, 1]} color="#ffd08a" />
        <Lightformer form="ring" intensity={2} position={[0, -4, 3]} scale={3} color="#ffffff" />
      </Environment>
      <Shards />
      <Gears />
      <Vault />
    </Canvas>
  );
}
