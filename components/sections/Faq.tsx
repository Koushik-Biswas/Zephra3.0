"use client";

import { useState } from "react";
import { m } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { faq } from "@/lib/content-v9-legacy";
import { EASE } from "../motion/presets";
import { Reveal } from "../motion/Reveal";
import { Container, Eyebrow, SectionTitle, bare } from "../ui";

/** Spring accordion. Answers stay in the DOM (inert when closed) for search and no-JS. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative bg-canvas py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <Eyebrow>{faq.eyebrow}</Eyebrow>
          <SectionTitle id="faq-title" className="mt-5">
            {faq.title}
          </SectionTitle>
          <p className="mt-6 leading-relaxed text-ink-soft">{faq.body}</p>
          <a href={faq.industries.href} className="group mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-teal">
            {bare(faq.industries.label)}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <div className="card mt-8 rounded-[26px] bg-[radial-gradient(90%_120%_at_100%_0%,rgb(124_108_242/0.1),transparent_60%)] p-6">
            <strong className="font-display text-[1.6rem] font-normal text-ink">{faq.pricingTitle}</strong>
            <p className="mt-1 text-[14px] text-ink-soft">{faq.pricingText}</p>
            <a href={faq.pricing.href} className="group mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-teal">
              {bare(faq.pricing.label)}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="space-y-2.5">
          {faq.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`rounded-[22px] border transition-colors ${isOpen ? "border-teal/25 bg-card shadow-soft" : "border-line bg-card/60"}`}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-start justify-between gap-6 px-6 py-5 text-left text-[16.5px] font-semibold text-ink"
                  >
                    {f.q}
                    <m.span
                      aria-hidden
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors ${isOpen ? "bg-teal text-on-teal" : "bg-ink/5 text-ink"}`}
                    >
                      <Plus className="size-4" />
                    </m.span>
                  </button>
                </h3>
                <m.div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!isOpen}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[620px] px-6 pb-6 leading-relaxed text-ink-soft">{f.a}</p>
                </m.div>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
