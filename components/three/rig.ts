import { Vector3 } from "three";
import type { SceneMode } from "@/lib/sceneState";

/**
 * Per-frame layout of the 3D scene, derived from DOM anchors.
 * Each section places a `[data-anchor="<mode>"]` box where its 3D object
 * should sit. The rig blends between anchors, so one object glides down
 * the page and morphs (prism → shards → gears → vault) as you scroll.
 */
export const MODES: SceneMode[] = ["prism", "shards", "gears", "vault"];

type Spin = { rx: number; ry: number; vx: number; vy: number; energy: number };
const spin = (): Spin => ({ rx: 0, ry: 0, vx: 0, vy: 0, energy: 0 });

export const rig = {
  /** Smoothed visibility weight per mode, 0..1. */
  w: { prism: 0, shards: 0, gears: 0, vault: 0 } as Record<SceneMode, number>,
  /** Blended world position of the active anchor(s). */
  pos: new Vector3(2.5, 0, 0),
  /** Blended anchor height in world units. Objects are authored ~4 units tall. */
  size: 4,
  /** Smoothed pointer, -1..1, and its position on the z = 0 plane. */
  pointer: { x: 0, y: 0 },
  pointerWorld: new Vector3(),
  /** Inertial rotation from grab-and-throw, per object. */
  spin: { prism: spin(), shards: spin(), gears: spin(), vault: spin() } as Record<SceneMode, Spin>,
  /** Smoothed scroll velocity, roughly -1..1. */
  scrollVel: 0,
  focus: 0,
  organic: 0,
  howProgress: 0,
};

export const AUTHORED_SIZE = 4;

export function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

/** Frame-rate independent exponential smoothing. */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}
