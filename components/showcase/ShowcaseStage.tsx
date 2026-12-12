"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { m } from "motion/react";
import { canRunWebGL } from "../three/SceneLoader";
import { EASE } from "../motion/presets";
import type { OverlayRefs } from "../three/showcase/Showcase";
import { ShowcaseCard } from "./ShowcaseCard";

const Showcase = dynamic(() => import("../three/showcase/Showcase"), { ssr: false });

/**
 * Full-bleed cinematic stage behind the hero copy: the lot on its pedestal,
 * a callout pinned to it, drag to orbit. Desktop WebGL only; CSS fallback otherwise.
 */
export function ShowcaseStage() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const dragRef = useRef({ v: 0, offset: 0 });
  const [overlay] = useState<OverlayRefs>(() => ({ card: cardRef, line: lineRef, dot: dotRef, drag: dragRef }));
  const last = useRef<number | null>(null);

  useEffect(() => {
    if (!canRunWebGL()) return;
    const id = window.setTimeout(() => setEnabled(true), 250);
    return () => window.clearTimeout(id);
  }, []);

  // Stop rendering when the hero is off screen.
  useEffect(() => {
    const el = stage.current;
    if (!el || !enabled) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [enabled]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.add("showcase");
    return () => document.documentElement.classList.remove("showcase");
  }, [ready]);

  if (!enabled) return null;

  return (
    <div
      ref={stage}
      aria-hidden
      className="absolute inset-0 z-0 cursor-grab touch-pan-y select-none active:cursor-grabbing"
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        last.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (last.current === null) return;
        dragRef.current.v = (e.clientX - last.current) * -0.004;
        last.current = e.clientX;
      }}
      onPointerUp={() => {
        last.current = null;
      }}
      onPointerCancel={() => {
        last.current = null;
      }}
    >
      <m.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ duration: 1.2, ease: EASE }}>
        <Showcase overlay={overlay} onReady={() => setReady(true)} active={active} />
      </m.div>

      {/* Legibility scrim for the copy column. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-canvas via-canvas/75 to-transparent lg:block" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-canvas/80 to-transparent" />

      {/* Leader line + callout card, projected from the lot every frame. */}
      <svg className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <m.line
          ref={lineRef}
          stroke="#00d6a9"
          strokeWidth={1}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={ready ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ delay: 2.0, duration: 0.6, ease: EASE }}
        />
        <m.circle
          ref={dotRef}
          r={3.5}
          fill="#00d6a9"
          initial={{ scale: 0, opacity: 0 }}
          animate={ready ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 1.9, type: "spring", stiffness: 400, damping: 20 }}
        />
      </svg>
      <div ref={cardRef} className="pointer-events-none absolute top-0 left-0 will-change-transform">
        <m.div
          initial={{ clipPath: "inset(0 100% 0 0 round 18px)", opacity: 0 }}
          animate={ready ? { clipPath: "inset(0 0% 0 0 round 18px)", opacity: 1 } : {}}
          transition={{ delay: 2.45, duration: 0.8, ease: EASE }}
        >
          <ShowcaseCard />
        </m.div>
      </div>
    </div>
  );
}
