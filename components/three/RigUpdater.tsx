"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, type PerspectiveCamera } from "three";
import { sceneState, type SceneMode } from "@/lib/sceneState";
import { MODES, damp, rig, smoothstep } from "./rig";

/**
 * Must be mounted before the scene objects so its frame callback runs first.
 * Reads anchor rectangles, converts them to world space and updates `rig`.
 */
export function RigUpdater() {
  const { camera, size } = useThree();
  const anchors = useRef<Partial<Record<SceneMode, HTMLElement>>>({});

  useEffect(() => {
    const collect = () => {
      MODES.forEach((m) => {
        const el = document.querySelector<HTMLElement>(`[data-anchor="${m}"]`);
        if (el) anchors.current[m] = el;
      });
    };
    collect();
    // Anchors can mount late (pinned sections, hydration).
    const id = window.setInterval(collect, 1500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      sceneState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.12);
    const H = size.height;
    const W = size.width;
    // World units per CSS pixel on the z = 0 plane.
    const persp = camera as PerspectiveCamera;
    const unit = (2 * Math.tan(MathUtils.degToRad(persp.fov / 2)) * persp.position.z) / H;

    let wSum = 0;
    let x = 0;
    let y = 0;
    let s = 0;

    for (const m of MODES) {
      const el = anchors.current[m];
      let target = 0;
      if (el && el.offsetParent !== null) {
        const r = el.getBoundingClientRect();
        const cy = r.top + r.height / 2;
        const d = Math.abs(cy - H / 2) / H;
        target = 1 - smoothstep(0.28, 0.72, d);
        if (target > 0.001) {
          x += ((r.left + r.width / 2 - W / 2) * unit) * target;
          y += (-(cy - H / 2) * unit) * target;
          s += r.height * unit * target;
          wSum += target;
        }
      }
      rig.w[m] = damp(rig.w[m], target, 6, dt);
    }

    if (wSum > 0.001) {
      rig.pos.set(
        damp(rig.pos.x, x / wSum, 8, dt),
        damp(rig.pos.y, y / wSum, 8, dt),
        0,
      );
      rig.size = damp(rig.size, s / wSum, 8, dt);
    }

    rig.pointer.x = damp(rig.pointer.x, sceneState.pointer.x, 3, dt);
    rig.pointer.y = damp(rig.pointer.y, sceneState.pointer.y, 3, dt);
    rig.focus = damp(rig.focus, sceneState.focus, 4, dt);
    rig.organic = damp(rig.organic, sceneState.path === "organic" ? 1 : 0, 4, dt);
    rig.howProgress = damp(rig.howProgress, sceneState.howProgress, 6, dt);
    sceneState.pulse = Math.max(0, sceneState.pulse - dt * 0.8);

    // Pointer on the z = 0 plane, for cursor physics and the follow light.
    rig.pointerWorld.set(rig.pointer.x * (W / 2) * unit, rig.pointer.y * (H / 2) * unit, 0);

    // Scroll velocity from Lenis, normalised and smoothed.
    rig.scrollVel = damp(rig.scrollVel, Math.max(-1, Math.min(1, sceneState.scrollVel / 40)), 5, dt);

    // Grab-and-throw: direct manipulation while held, inertia after release.
    const K = 0.0085;
    for (const m of MODES) {
      const d = sceneState.drag[m];
      const s = rig.spin[m];
      if (sceneState.dragging === m) {
        s.rx += d.y * K;
        s.ry += d.x * K;
        s.vx = damp(s.vx, (d.y * K) / dt, 18, dt);
        s.vy = damp(s.vy, (d.x * K) / dt, 18, dt);
      } else {
        s.rx += s.vx * dt;
        s.ry += s.vy * dt;
        const friction = Math.exp(-1.6 * dt);
        s.vx *= friction;
        s.vy *= friction;
        // Tilt springs back upright; spin around the vertical axis is kept.
        s.rx = damp(s.rx, 0, 1.4, dt);
      }
      s.rx = Math.max(-1.1, Math.min(1.1, s.rx));
      s.energy = Math.min(1, Math.hypot(s.vx, s.vy) / 7);
      d.x = 0;
      d.y = 0;
    }
  });

  return null;
}
