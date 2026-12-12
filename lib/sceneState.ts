/**
 * A tiny mutable bridge between the DOM and the WebGL scene.
 * DOM components write here through the setters; the 3D frame loop reads
 * every frame. Mutable on purpose: no React re-renders on pointer or scroll.
 */
export type SceneMode = "prism" | "shards" | "gears" | "vault";

const zero = () => ({ x: 0, y: 0 });

export const sceneState = {
  /** Pointer in normalised device coordinates, -1..1. */
  pointer: { x: 0, y: 0 },
  /** 1 while a form input has focus. */
  focus: 0,
  /** Brief energy pulse after an interaction. Decays in the frame loop. */
  pulse: 0,
  path: "paid" as "paid" | "organic",
  /** 0..1 progress through the pinned Control timeline. */
  howProgress: 0,
  /** Pixel drag deltas per object, consumed each frame. */
  drag: { prism: zero(), shards: zero(), gears: zero(), vault: zero() } as Record<SceneMode, { x: number; y: number }>,
  /** Object currently grabbed, if any. */
  dragging: null as SceneMode | null,
  /** Lenis scroll velocity (px per frame). */
  scrollVel: 0,
};

export function setFocus(on: boolean) {
  sceneState.focus = on ? 1 : 0;
}

export function setPath(path: "paid" | "organic") {
  sceneState.path = path;
}

export function firePulse() {
  sceneState.pulse = 1;
}

export function addDrag(mode: SceneMode, dx: number, dy: number) {
  sceneState.drag[mode].x += dx;
  sceneState.drag[mode].y += dy;
}

export function setDragging(mode: SceneMode | null) {
  sceneState.dragging = mode;
  if (mode === null) sceneState.pulse = Math.max(sceneState.pulse, 0.5);
}

export function setScrollVel(v: number) {
  sceneState.scrollVel = v;
}

export function setHowProgress(p: number) {
  sceneState.howProgress = p;
}
