"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, m } from "motion/react";
import { Pause, Play } from "lucide-react";
import { hero } from "@/lib/content-v9-legacy";
import { EASE, SNAPPY } from "./motion/presets";
import { accent } from "./ui";

/**
 * Rotating benefit headline. The first full phrase is the accessible name,
 * so screen readers hear one stable heading. Dots and pause meet WCAG 2.2.2.
 */
const QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function getReducedMotion() {
  return window.matchMedia(QUERY).matches;
}

const LONGEST = hero.phrases.reduce((a, b) => (b.length > a.length ? b : a));

export function RotatingHeadline() {
  const [index, setIndex] = useState(0);
  // null = follow the OS reduced-motion setting until the visitor chooses.
  const [choice, setChoice] = useState<boolean | null>(null);
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const playing = choice ?? !reduced;
  const n = hero.phrases.length;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % n);
    }, 3800);
    return () => window.clearInterval(id);
  }, [playing, n]);

  const words = hero.phrases[index].split(" ");

  return (
    <>
      <h1
        id="hero-title"
        aria-label={`${hero.prefix} ${hero.phrases[0]}`}
        className="font-display text-[clamp(2.4rem,min(4.6vw,7vh),5rem)] leading-[1] font-normal tracking-[-0.035em] text-ink"
      >
        <span aria-hidden className="block">
          {hero.prefix}
        </span>
        <span aria-hidden className="grid pb-[0.12em]">
          {/* Reserves the height of the longest phrase so nothing below jumps. */}
          <span className="invisible [grid-area:1/1] italic">{LONGEST}</span>
          <AnimatePresence mode="popLayout" initial={false}>
            <m.span key={index} className="[grid-area:1/1] italic">
              {words.map((w, k) => (
                <m.span
                  key={k}
                  className={`inline-block pr-[0.22em] ${accent}`}
                  initial={{ opacity: 0, y: "0.45em", filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE, delay: k * 0.05 } }}
                  exit={{ opacity: 0, y: "-0.3em", filter: "blur(8px)", transition: { duration: 0.35, ease: EASE, delay: k * 0.025 } }}
                >
                  {w}
                </m.span>
              ))}
            </m.span>
          </AnimatePresence>
        </span>
      </h1>
      <div className="mt-[2vh] flex items-center gap-3" aria-label="Headline benefits" role="group">
        <div className="flex items-center">
          {hero.phrases.map((p, i) => (
            <button
              key={p}
              type="button"
              aria-label={p.replace(/\.$/, "")}
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setChoice(false);
              }}
              className="group relative flex h-7 w-5 cursor-pointer items-center justify-center"
            >
              <span className="block size-1.5 rounded-full bg-ink/15 transition-colors group-hover:bg-teal/50" />
              {i === index && <m.span layoutId="headline-dot" transition={SNAPPY} className="absolute h-1.5 w-4 rounded-full bg-teal" />}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setChoice(!playing)}
          aria-label={playing ? "Pause headline rotation" : "Play headline rotation"}
          className="grid size-7 cursor-pointer place-items-center rounded-full border border-line bg-card text-ink-soft hover:text-ink"
        >
          {playing ? <Pause aria-hidden className="size-3" /> : <Play aria-hidden className="size-3" />}
        </button>
        <span aria-hidden className="font-mono text-[10.5px] tracking-wider text-ink-mute">
          {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
      </div>
    </>
  );
}
