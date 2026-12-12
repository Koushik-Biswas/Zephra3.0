import { ArrowRight, Check } from "lucide-react";
import { platform } from "@/lib/content-v9-legacy";
import { ProductDemo } from "../ProductDemo";
import { Item, Reveal, Stagger } from "../motion/Reveal";
import { Container, Eyebrow, SectionTitle, bare } from "../ui";

function Node({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <Item className="card flex min-w-0 flex-col items-center gap-1 rounded-2xl px-2 py-3 text-center">
      <span className="font-mono text-[10px] text-teal">{n}</span>
      <strong className="text-[12.5px] leading-tight font-semibold text-ink">{title}</strong>
      <small className="text-[10.5px] text-ink-mute">{text}</small>
    </Item>
  );
}

const Arrows = () => (
  <Item className="grid grid-cols-3 py-1.5 text-center text-[16px] text-teal/60">
    <span aria-hidden>↕</span>
    <span aria-hidden>↕</span>
    <span aria-hidden>↕</span>
  </Item>
);

export function Platform() {
  return (
    <section id="platform" aria-labelledby="platform-title" className="relative overflow-hidden bg-canvas-2 py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute top-[10%] left-[-20%] h-[80vh] w-[70vw] rotate-180 opacity-70 aurora" />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal>
            <Eyebrow>{platform.eyebrow}</Eyebrow>
            <SectionTitle id="platform-title" className="mt-5 max-w-[600px]">
              {platform.title}
            </SectionTitle>
            <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-ink-soft">{platform.body}</p>
            <ul className="mt-7 space-y-2.5">
              {platform.benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-[15px] font-medium text-ink">
                  <span className="grid size-5 place-items-center rounded-full bg-teal/10">
                    <Check aria-hidden className="size-3 text-teal" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <a href={platform.explore.href} className="group mt-7 inline-flex items-center gap-1.5 text-[14px] font-semibold text-teal">
              {bare(platform.explore.label)}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>

          <figure aria-label={platform.diagramLabel} className="glass m-0 rounded-[30px] p-4 sm:p-5">
            <Stagger>
              <div className="grid grid-cols-3 gap-2">
                {platform.nodesTop.map((n) => (
                  <Node key={n.n} {...n} />
                ))}
              </div>
              <Arrows />
              <Item className="relative overflow-hidden rounded-2xl bg-obsidian px-3 py-5 ring-1 ring-white/10 text-center">
                <span aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_120%_at_50%_0%,rgb(0_196_161/0.45),transparent_70%)]" />
                <strong className="relative block font-display text-[1.8rem] leading-none font-normal text-white">{platform.core.title}</strong>
                <span className="relative mt-1.5 block font-mono text-[11px] tracking-wider text-glow">{platform.core.loop}</span>
                <small className="relative mt-1 block text-[11px] text-white/60">{platform.core.base}</small>
              </Item>
              <Arrows />
              <div className="grid grid-cols-3 gap-2">
                {platform.nodesBottom.map((n) => (
                  <Node key={n.n} {...n} />
                ))}
              </div>
              <Item className="py-1 text-center text-[16px] text-teal/60">
                <span aria-hidden>↑</span>
              </Item>
              <Item>
                <figcaption className="rounded-2xl border border-dashed border-teal/40 bg-teal/5 px-3 py-2.5 text-center font-mono text-[11px] tracking-wider text-teal">
                  {platform.feedback}
                </figcaption>
              </Item>
            </Stagger>
          </figure>
        </div>

        <Reveal className="mt-20">
          <ProductDemo />
          <div className="mt-5 flex flex-wrap gap-6">
            {platform.links.map((l) => (
              <a key={l.href} href={l.href} className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-teal">
                {bare(l.label)}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
