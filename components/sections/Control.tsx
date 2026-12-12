"use client";

import { useEffect, useRef, useState } from "react";
import { m, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { control } from "@/lib/content-v9-legacy";
import { setHowProgress } from "@/lib/sceneState";
import { CssGears } from "../visuals/Fallbacks";
import { SceneAnchor } from "../SceneAnchor";
import { Reveal } from "../motion/Reveal";
import { Container, Eyebrow, bare } from "../ui";

const TAG_COLORS = ["text-teal", "text-gold-ink", "text-violet", "text-ink-mute"];
const DOTS = ["bg-teal", "bg-gold", "bg-violet", "bg-ink/40"];

/**
 * Desktop: a sticky stage scrolls the four decision modes sideways while the
 * 3D gears turn. Mobile and reduced motion: a plain grid.
 */
export function Control() {
  const stage = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [active, setActive] = useState(0);
  const distMV = useMotionValue(0);
  const n = control.decisions.length;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      const d = mq.matches ? Math.max(0, (rail.current?.scrollWidth ?? 0) - (viewport.current?.clientWidth ?? 0)) : 0;
      distMV.set(d);
      setDist(d);
    };
    const ro = new ResizeObserver(measure);
    if (rail.current) ro.observe(rail.current);
    if (viewport.current) ro.observe(viewport.current);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
    };
  }, [distMV]);

  const { scrollYProgress } = useScroll({ target: stage, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const x = useTransform([smooth, distMV], ([p, d]: number[]) => -p * d);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setHowProgress(p);
    setActive(Math.min(n - 1, Math.floor(p * n * 0.999)));
  });

  const pinned = dist > 0;

  return (
    <section id="control" aria-labelledby="control-title" className="relative bg-canvas-2">
      <div ref={stage} style={pinned ? { height: `calc(100svh + ${Math.round(dist * 1.3)}px)` } : undefined}>
        <div className={`flex flex-col justify-center overflow-hidden pt-24 ${pinned ? "sticky top-0 h-[100svh] pt-16" : ""}`}>
          <Container>
            <div className="grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-center">
              <Reveal>
                <Eyebrow>{control.eyebrow}</Eyebrow>
                <h2 id="control-title" className="mt-5 font-display text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.02] font-normal tracking-[-0.03em] text-ink">
                  {control.title[0]}
                  <br />
                  <span className="text-ink-mute italic">{control.title[1]}</span>
                </h2>
                <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-ink-soft">{control.body}</p>
              </Reveal>
              <SceneAnchor mode="gears" className="hidden h-[26vh] text-ink lg:block">
                <CssGears />
              </SceneAnchor>
            </div>

            {pinned && (
              <div className="relative mt-8" aria-hidden>
                <div className="h-[3px] rounded-full bg-ink/[0.07]" />
                <m.div style={{ scaleX: smooth }} className="absolute inset-x-0 top-0 h-[3px] origin-left rounded-full bg-gradient-to-r from-teal via-glow to-violet" />
                <div className="mt-3 grid grid-cols-4">
                  {control.decisions.map((d, i) => (
                    <span key={d.tag} className={`font-mono text-[10.5px] tracking-wider transition-colors duration-300 ${i <= active ? TAG_COLORS[i] : "text-ink/30"}`}>
                      {d.tag.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div ref={viewport} className="mt-8">
              <m.div
                ref={rail}
                role="list"
                aria-label={control.decisionsLabel}
                style={pinned ? { x } : undefined}
                className="grid gap-4 sm:grid-cols-2 lg:flex lg:w-max lg:gap-5"
              >
                {control.decisions.map((d, i) => (
                  <m.article
                    key={d.tag}
                    role="listitem"
                    animate={pinned ? { scale: i === active ? 1 : 0.96, opacity: i === active ? 1 : 0.7 } : undefined}
                    className={`card relative overflow-hidden rounded-[30px] p-7 lg:w-[min(40vw,520px)] lg:p-9 ${
                      pinned && i === active ? "!shadow-lift ring-1 ring-teal/30" : ""
                    }`}
                  >
                    <span className={`inline-flex items-center gap-2 font-mono text-[11px] tracking-wider ${TAG_COLORS[i]}`}>
                      <span aria-hidden className={`size-1.5 rounded-full ${DOTS[i]}`} />
                      {d.tag.toUpperCase()}
                    </span>
                    <h3 className="mt-5 font-display text-[clamp(2.4rem,4.2vw,4.2rem)] leading-none font-normal tracking-[-0.03em] text-ink">{d.title}</h3>
                    <p className="mt-4 max-w-[400px] text-[15.5px] leading-relaxed text-ink-soft">{d.text}</p>
                  </m.article>
                ))}
              </m.div>
            </div>
          </Container>
        </div>
      </div>

      <Container className="pt-12 pb-24 lg:pb-28">
        <Reveal className="card grid items-center gap-6 rounded-[30px] p-7 lg:grid-cols-[1.1fr_1fr_auto] lg:gap-10 lg:p-9">
          <div>
            <h3 className="font-display text-[1.7rem] leading-tight font-normal text-ink">{control.boundariesTitle}</h3>
            <p className="mt-1.5 text-[14px] text-ink-soft">{control.boundariesText}</p>
          </div>
          <ul aria-label="Customer controls" className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {control.boundaries.map((b) => (
              <li key={b} className="flex items-center gap-2 text-[14px] text-ink">
                <span className="grid size-5 place-items-center rounded-full bg-teal/10">
                  <Check aria-hidden className="size-3 text-teal" />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <a href={control.link.href} className="group inline-flex items-center gap-1.5 text-[14px] font-semibold whitespace-nowrap text-teal">
            {bare(control.link.label)}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
