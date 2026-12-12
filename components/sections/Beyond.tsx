"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight } from "lucide-react";
import { beyond } from "@/lib/content-v9-legacy";
import { track } from "@/lib/track";
import { CssFunnel } from "../visuals/Fallbacks";
import { SceneAnchor } from "../SceneAnchor";
import { EASE, SNAPPY } from "../motion/presets";
import { Reveal } from "../motion/Reveal";
import { Container, Eyebrow, SectionTitle } from "../ui";

/** The prism fractures into a leaking funnel: leads that never become business. */
export function Beyond() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = beyond.scenarios[i];
  const n = beyond.scenarios.length;

  const select = (k: number, focus = false) => {
    setI(k);
    if (focus) tabs.current[k]?.focus();
    track("scenario_tab", { tab: beyond.scenarios[k].tab });
  };

  const onKey = (e: React.KeyboardEvent, k: number) => {
    const map: Record<string, number> = { ArrowRight: (k + 1) % n, ArrowLeft: (k + n - 1) % n, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    select(map[e.key], true);
  };

  return (
    <section id="intelligence" aria-labelledby="beyond-title" className="relative bg-canvas py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <Eyebrow tone="gold">{beyond.eyebrow}</Eyebrow>
            <SectionTitle id="beyond-title" className="mt-5 max-w-[680px]">
              {beyond.title}
            </SectionTitle>
            <p className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-ink-soft">{beyond.body}</p>
          </Reveal>
          <SceneAnchor mode="shards" className="h-[34vh] min-h-64 text-ink lg:h-[52vh]">
            <CssFunnel />
          </SceneAnchor>
        </div>

        <Reveal className="mt-12 overflow-hidden rounded-[30px] border border-line bg-card shadow-lift">
          <div role="tablist" aria-label={beyond.tabsLabel} className="flex gap-1 overflow-x-auto border-b border-line bg-canvas p-1.5">
            {beyond.scenarios.map((sc, k) => (
              <button
                key={sc.tab}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                role="tab"
                id={`scenario-tab-${k}`}
                aria-selected={k === i}
                aria-controls="scenario-panel"
                tabIndex={k === i ? 0 : -1}
                onClick={() => select(k)}
                onKeyDown={(e) => onKey(e, k)}
                className={`relative min-w-[140px] flex-1 cursor-pointer rounded-[22px] px-5 py-3.5 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                  k === i ? "text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {k === i && <m.span layoutId="scenario-tab" transition={SNAPPY} className="absolute inset-0 rounded-[22px] bg-card shadow-soft ring-1 ring-line" />}
                <span className="relative">{sc.tab}</span>
              </button>
            ))}
          </div>
          <div id="scenario-panel" role="tabpanel" aria-labelledby={`scenario-tab-${i}`} className="p-6 sm:p-9">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={i}
                className="grid gap-8 lg:grid-cols-2"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              >
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-teal uppercase">{s.tag}</p>
                  <h3 className="mt-3 font-display text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.05] font-normal tracking-[-0.02em] text-ink">{s.title}</h3>
                  <p className="mt-4 leading-relaxed text-ink-soft">{s.desc}</p>
                  <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-teal/10 px-3.5 py-1.5 text-[14px] font-semibold text-teal">
                    <ArrowRight aria-hidden className="size-4" />
                    {s.action}
                  </p>
                </div>
                <table className="w-full self-start text-[14px]">
                  <thead>
                    <tr>
                      {s.cols.map((c, k) => (
                        <th
                          key={c}
                          scope="col"
                          className={`border-b border-line px-2 py-3 font-mono text-[10.5px] font-normal tracking-wider text-ink-mute uppercase ${k ? "text-right" : "text-left"}`}
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.rows.map((r, k) => (
                      <m.tr
                        key={r[0]}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE, delay: 0.1 + k * 0.06 } }}
                      >
                        <th scope="row" className="border-b border-line px-2 py-3.5 text-left font-normal text-ink">
                          {r[0]}
                        </th>
                        <td className="border-b border-line px-2 py-3.5 text-right font-mono text-ink-soft">{r[1]}</td>
                        <td className="border-b border-line px-2 py-3.5 text-right font-mono font-semibold text-ink">{r[2]}</td>
                      </m.tr>
                    ))}
                  </tbody>
                </table>
              </m.div>
            </AnimatePresence>
          </div>
          <p className="border-t border-line bg-canvas px-6 py-3 font-mono text-[10.5px] text-ink-mute sm:px-9">{beyond.foot}</p>
        </Reveal>
        <Reveal>
          <p className="mt-6 text-[15px] text-ink-soft">
            {beyond.feedback}{" "}
            <a href={beyond.feedbackLink.href} className="font-semibold text-teal hover:underline">
              {beyond.feedbackLink.label}
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
