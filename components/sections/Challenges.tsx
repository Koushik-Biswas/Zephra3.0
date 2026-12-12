import { ArrowUpRight } from "lucide-react";
import { challenges } from "@/lib/content-v9-legacy";
import { Item, Reveal, Stagger, TiltCard } from "../motion/Reveal";
import { Container, Eyebrow, SectionTitle, bare } from "../ui";

// Bento rhythm: wide, narrow / narrow, wide.
const SPANS = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4"];
const TINTS = [
  "bg-[radial-gradient(80%_120%_at_100%_0%,rgb(0_196_161/0.12),transparent_60%)]",
  "bg-[radial-gradient(80%_120%_at_100%_0%,rgb(124_108_242/0.12),transparent_60%)]",
  "bg-[radial-gradient(80%_120%_at_100%_0%,rgb(226_154_27/0.12),transparent_60%)]",
  "bg-[radial-gradient(80%_120%_at_100%_0%,rgb(0_196_161/0.1),transparent_60%)]",
];

export function Challenges() {
  return (
    <section id="challenges" aria-labelledby="challenges-title" className="relative bg-canvas pb-24 lg:pb-32">
      <Container className="pt-8">
        <Reveal>
          <Eyebrow>{challenges.eyebrow}</Eyebrow>
          <SectionTitle id="challenges-title" className="mt-5">
            {challenges.title}
          </SectionTitle>
        </Reveal>
        <Stagger className="mt-12 grid gap-4 md:grid-cols-6">
          {challenges.items.map((c, i) => (
            <Item key={c.title} className={SPANS[i]}>
              <TiltCard className={`card group flex h-full flex-col items-start gap-3 overflow-hidden rounded-[30px] p-7 sm:p-9 ${TINTS[i]}`}>
                <span className="font-mono text-[11px] text-ink-mute">0{i + 1}</span>
                <h3 className="font-display text-[clamp(1.6rem,2.3vw,2.1rem)] leading-[1.08] font-normal tracking-[-0.02em] text-ink">{c.title}</h3>
                <p className="max-w-[480px] text-[15.5px] leading-relaxed text-ink-soft">{c.text}</p>
                <a href={c.link.href} className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[14px] font-semibold text-teal after:absolute after:inset-0">
                  {bare(c.link.label)}
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                {c.note && <small className="font-mono text-[11px] text-ink-mute">{c.note}</small>}
              </TiltCard>
            </Item>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
