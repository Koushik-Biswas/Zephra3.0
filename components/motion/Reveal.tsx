"use client";

import { useRef, type ReactNode } from "react";
import { m, useMotionValue, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import { EASE, REVEAL_Y } from "./presets";

const VIEW = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Fades and lifts its content in once, when it enters the viewport. */
export function Reveal({ children, className = "", delay = 0, onLoad = false }: { children: ReactNode; className?: string; delay?: number; onLoad?: boolean }) {
  const shown = { opacity: 1, y: 0 };
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: REVEAL_Y }}
      {...(onLoad ? { animate: shown } : { whileInView: shown, viewport: VIEW })}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </m.div>
  );
}

const parent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const child: Variants = {
  hidden: { opacity: 0, y: REVEAL_Y * 0.7, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

/** Parent for staggered reveals. Children must be <Item>. */
export function Stagger({ children, className = "", as = "div", onLoad = false }: { children: ReactNode; className?: string; as?: "div" | "ul" | "dl"; onLoad?: boolean }) {
  const Tag = as === "ul" ? m.ul : as === "dl" ? m.dl : m.div;
  return (
    <Tag className={className} initial="hidden" {...(onLoad ? { animate: "show" } : { whileInView: "show", viewport: VIEW })} variants={parent}>
      {children}
    </Tag>
  );
}

export function Item({ children, className = "", as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) {
  const Tag = as === "li" ? m.li : m.div;
  return (
    <Tag className={className} variants={child}>
      {children}
    </Tag>
  );
}

/** Drifts its content against the scroll for depth. */
export function Parallax({ children, className = "", distance = 120 }: { children?: ReactNode; className?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance / 2, distance / 2]);
  return (
    <m.div ref={ref} aria-hidden className={className} style={{ y }}>
      {children}
    </m.div>
  );
}

/** Card that tilts toward the pointer on a spring. Inert on touch. */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sy = useSpring(ry, { stiffness: 180, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glow = useTransform([gx, gy], ([x, y]) => `radial-gradient(420px circle at ${x}% ${y}%, rgb(0 196 161 / 0.12), transparent 60%)`);

  return (
    <m.article
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 1100 }}
      whileHover={{ y: -4 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * 7);
        rx.set(-(py - 0.5) * 7);
        gx.set(px * 100);
        gy.set(py * 100);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <m.span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: glow }} />
      {children}
    </m.article>
  );
}
