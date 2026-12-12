"use client";

import { useEffect, useRef } from "react";

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  top: 18 + ((i * 37) % 64),
  left: 2 + ((i * 13) % 18),
  delay: (i * 0.37) % 3,
  d: 2.6 + ((i * 7) % 10) / 10,
  warm: i % 3 !== 0,
}));

/**
 * Lightweight stand-in for the WebGL prism: CSS 3D faces, a beam and
 * converging particles. Tilts with the pointer or finger. ~0 KB of JS logic.
 */
export function CssPrism() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        ref.current?.style.setProperty("--ry", `${x * 40}deg`);
        ref.current?.style.setProperty("--rx", `${-8 - y * 20}deg`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="vis-fallback css-prism-stage @container pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
      <div className="absolute inset-[15%] rounded-full bg-teal/10 blur-3xl" />
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className={`css-particle absolute size-1.5 rounded-full ${p.warm ? "bg-gold" : "bg-teal"}`}
          style={
            {
              top: `${p.top}%`,
              left: `${p.left}%`,
              "--tx": `calc(${48 - p.left}cqw)`,
              "--ty": `${(50 - p.top) * 0.9}%`,
              "--delay": `${p.delay}s`,
              "--d": `${p.d}s`,
            } as React.CSSProperties
          }
        />
      ))}
      <div className="css-beam absolute top-1/2 left-1/2 h-[3px] w-[60%] origin-left rotate-[12deg] rounded-full" />
      <div ref={ref} className="css-prism">
        <div className="css-prism-spin">
          <div className="css-prism-face" />
          <div className="css-prism-face" />
          <div className="css-prism-face" />
        </div>
      </div>
    </div>
  );
}
