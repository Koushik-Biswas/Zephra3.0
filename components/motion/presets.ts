/** Shared motion language: one ease, one spring, one reveal distance. */
export const EASE = [0.16, 1, 0.3, 1] as const;
export const SPRING = { type: "spring", stiffness: 140, damping: 22, mass: 0.9 } as const;
export const SNAPPY = { type: "spring", stiffness: 420, damping: 34 } as const;
export const REVEAL_Y = 28;
