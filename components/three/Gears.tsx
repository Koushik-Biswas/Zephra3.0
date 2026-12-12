"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, Path, Shape } from "three";
import { AUTHORED_SIZE, damp, rig } from "./rig";

function gearGeometry(teeth: number, radius: number) {
  const root = radius * 0.86;
  const tip = radius * 1.08;
  const shape = new Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts: [number, number][] = [
      [root, a],
      [tip, a + step * 0.18],
      [tip, a + step * 0.46],
      [root, a + step * 0.64],
    ];
    pts.forEach(([r, ang], k) => {
      const x = Math.cos(ang) * r;
      const y = Math.sin(ang) * r;
      if (i === 0 && k === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();
  const hole = new Path();
  hole.absarc(0, 0, radius * 0.3, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const g = new ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    bevelSegments: 2,
    curveSegments: 18,
  });
  g.center();
  return g;
}

/** Four meshing gears, one per phase. Pitch radii chain so teeth interlock. */
const SPEC = [
  { teeth: 18, r: 1.05 },
  { teeth: 12, r: 0.7 },
  { teeth: 15, r: 0.875 },
  { teeth: 10, r: 0.58 },
];
const TEAL = new Color("#00c4a1");

export function Gears() {
  const root = useRef<Group>(null);
  const meshes = useRef<(Mesh | null)[]>([]);
  const glow = useRef<number[]>(SPEC.map(() => 0));

  const parts = useMemo(() => {
    let x = -1.55;
    let y = 0.7;
    const out = SPEC.map((s, i) => {
      if (i > 0) {
        const prev = SPEC[i - 1];
        const d = (prev.r + s.r) * 0.97;
        const ang = [-0.75, 0.55, -0.6][i - 1];
        x += Math.cos(ang) * d;
        y += Math.sin(ang) * d;
      }
      return {
        ...s,
        geometry: gearGeometry(s.teeth, s.r),
        material: new MeshStandardMaterial({
          color: "#a9b2b6",
          metalness: 1,
          roughness: 0.24,
          envMapIntensity: 1.3,
          emissive: TEAL,
          emissiveIntensity: 0,
        }),
        position: [x, y, 0] as [number, number, number],
        phase: i % 2 === 0 ? 0 : Math.PI / s.teeth,
      };
    });
    return out;
  }, []);

  useFrame((state, rawDt) => {
    const g = root.current;
    if (!g) return;
    const w = rig.w.gears;
    g.visible = w > 0.01;
    if (!g.visible) return;
    const dt = Math.min(rawDt, 0.05);
    g.position.copy(rig.pos);
    g.scale.setScalar((rig.size / AUTHORED_SIZE) * w);
    // Drag tilts the assembly; horizontal throws drive the whole gear train.
    g.rotation.set(-0.45 + rig.pointer.y * 0.08 + rig.spin.gears.rx * 0.5, 0.35 + rig.pointer.x * 0.12, 0.05);

    const base = state.clock.elapsedTime * 0.12 + rig.howProgress * Math.PI * 3 + rig.spin.gears.ry * 1.6 + rig.scrollVel * 0.3;
    const active = Math.min(SPEC.length - 1, Math.floor(rig.howProgress * SPEC.length * 0.999));
    parts.forEach((p, i) => {
      const m = meshes.current[i];
      if (!m) return;
      const dir = i % 2 === 0 ? 1 : -1;
      m.rotation.z = dir * base * (SPEC[0].teeth / p.teeth) + p.phase;
      // Assemble: gears slide in from depth as the section arrives.
      m.position.z = (1 - w) * (i % 2 ? 2.5 : -2.5);
      glow.current[i] = damp(glow.current[i], (i === active ? 0.55 : 0) + rig.spin.gears.energy * 0.5, 5, dt);
      p.material.emissiveIntensity = glow.current[i];
    });
  });

  return (
    <group ref={root}>
      {parts.map((p, i) => (
        <mesh
          key={i}
          ref={(m) => {
            meshes.current[i] = m;
          }}
          geometry={p.geometry}
          material={p.material}
          position={p.position}
        />
      ))}
    </group>
  );
}
