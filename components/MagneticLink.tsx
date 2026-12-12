"use client";

import { useRef, type ReactNode } from "react";
import { m, useMotionValue, useSpring } from "motion/react";

/** Link styled as a button that leans toward the pointer on a spring. Inert on touch. */
export function MagneticLink({
  children,
  href,
  className = "",
  strength = 0.3,
  onClick,
}: {
  children: ReactNode;
  href: string;
  className?: string;
  strength?: number;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.6 });

  return (
    <m.a
      ref={ref}
      href={href}
      onClick={onClick}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength * 1.2);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`group inline-flex items-center justify-center gap-2 transition-[background-color,border-color,color,box-shadow] duration-300 ${className}`}
    >
      {children}
    </m.a>
  );
}
