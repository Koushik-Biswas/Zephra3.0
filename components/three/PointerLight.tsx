"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { PointLight } from "three";
import { damp, rig } from "./rig";

/** A soft teal light that trails the cursor, so chrome and glass catch live reflections. */
export function PointerLight() {
  const ref = useRef<PointLight>(null);
  useFrame((_, rawDt) => {
    const l = ref.current;
    if (!l) return;
    const dt = Math.min(rawDt, 0.05);
    l.position.x = damp(l.position.x, rig.pointerWorld.x, 6, dt);
    l.position.y = damp(l.position.y, rig.pointerWorld.y, 6, dt);
    l.intensity = 18 + rig.spin.prism.energy * 30 + rig.spin.vault.energy * 30;
  });
  return <pointLight ref={ref} position={[0, 0, 3.5]} color="#7ff5dc" distance={14} decay={2} />;
}
