"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { demo } from "@/lib/content-v9-legacy";
import { track } from "@/lib/track";
import { EASE, SNAPPY } from "./motion/presets";

const BAR_COLORS = ["bg-teal", "bg-violet", "bg-ink/30"];
const swap = {
  initial: { opacity: 0, y: 14, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease: EASE } },
  exit: { opacity: 0, y: -8, filter: "blur(4px)", transition: { duration: 0.2 } },
};

/** Interactive concept of the Zephra workspace. Sample data only. */
export function ProductDemo() {
  const [i, setI] = useState(0);
  const s = demo.stages[i];

  return (
    <div id="product-demo" className="overflow-hidden rounded-[30px] border border-line bg-card text-left shadow-lift">
      <div className="flex items-center justify-between border-b border-line bg-canvas px-5 py-3.5 text-[12px]">
        <div className="flex items-center gap-3">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <strong className="font-semibold text-ink">{demo.workspace}</strong>
        </div>
        <span className="rounded-full bg-violet/10 px-2.5 py-1 font-mono text-[10px] tracking-wider text-violet uppercase">{demo.tag}</span>
      </div>
      <div className="grid md:grid-cols-[190px_1fr] lg:grid-cols-[200px_1fr_300px]">
        <aside aria-label="Example campaign workflow" className="flex gap-1 overflow-x-auto border-b border-line p-2 md:block md:border-r md:border-b-0 md:p-4">
          <p className="eyebrow mb-3 hidden px-2 text-ink-mute md:block">{demo.sidebar}</p>
          {demo.stages.map((st, j) => (
            <button
              key={st.label}
              type="button"
              aria-pressed={j === i}
              onClick={() => {
                setI(j);
                track("demo_stage", { stage: st.label });
              }}
              className={`relative flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium transition-colors md:w-full ${
                j === i ? "text-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              {j === i && <m.span layoutId="demo-stage" transition={SNAPPY} className="absolute inset-0 rounded-xl bg-teal/10 ring-1 ring-teal/25" />}
              <span className={`relative font-mono text-[10.5px] ${j === i ? "text-teal" : "text-ink-mute"}`}>0{j + 1}</span>
              <span className="relative">{st.label}</span>
            </button>
          ))}
        </aside>

        <div aria-live="polite" className="p-5 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={i} {...swap}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10.5px] tracking-wider text-teal uppercase">{demo.campaign}</p>
                  <h3 className="mt-2 font-display text-[clamp(1.6rem,2.2vw,2rem)] leading-tight font-normal text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[13.5px] text-ink-soft">{s.desc}</p>
                </div>
                <span className="shrink-0 rounded-full bg-teal/10 px-2.5 py-1 font-mono text-[10.5px] text-teal">{s.status}</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {s.metrics.map(([label, value, note]) => (
                  <div key={label} className="min-w-0 rounded-2xl border border-line bg-canvas p-3">
                    <span className="block truncate text-[11px] text-ink-mute">{label}</span>
                    <strong className="block font-display text-[clamp(1.2rem,1.9vw,1.6rem)] font-normal text-ink">{value}</strong>
                    <small className="block truncate text-[11px] text-teal">{note}</small>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-2xl border border-line p-4">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium text-ink">{s.viztitle}</span>
                  <span className="font-mono text-[10px] tracking-wider text-ink-mute uppercase">{s.viztag}</span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {s.bars.map(([label, w], j) => (
                    <div key={label} className="grid grid-cols-[110px_1fr] items-center gap-3 text-[11.5px] text-ink-soft">
                      <span className="truncate">{label}</span>
                      <span className="h-2 rounded-full bg-ink/[0.06]">
                        <m.span
                          className={`block h-full rounded-full ${BAR_COLORS[j]}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${w}%` }}
                          transition={{ duration: 0.9, ease: EASE, delay: 0.15 + j * 0.08 }}
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>

        <aside aria-live="polite" className="border-t border-line bg-canvas/60 p-5 sm:p-6 md:col-span-2 lg:col-span-1 lg:border-t-0 lg:border-l">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={i} {...swap}>
              <p className="eyebrow text-violet">{demo.nextMove}</p>
              <h3 className="mt-3 font-display text-[1.45rem] leading-tight font-normal text-ink">{s.decision}</h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-ink-soft">{s.detail}</p>
              <p className="mt-4 flex gap-2 border-t border-line pt-3 text-[12.5px] text-ink">
                <b className="text-teal">✓</b>
                {s.rule}
              </p>
              <p className="mt-3 flex gap-2 border-t border-line pt-3 text-[12.5px] text-ink">
                <b className="text-violet">↳</b>
                {s.next}
              </p>
            </m.div>
          </AnimatePresence>
        </aside>
      </div>
      <div className="flex flex-wrap justify-between gap-3 border-t border-line px-5 py-3 text-[11px] text-ink-mute">
        <span>
          <span className="text-glow">●</span> {demo.footLeft}
        </span>
        <span>{demo.footRight}</span>
      </div>
    </div>
  );
}
