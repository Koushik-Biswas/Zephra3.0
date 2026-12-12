import { ArrowRight, Check, Play } from "lucide-react";
import { hero, results } from "@/lib/content-v9-legacy";
import { CountUp } from "../CountUp";
import { MagneticLink } from "../MagneticLink";
import { RotatingHeadline } from "../RotatingHeadline";
import { CssShowcase } from "../showcase/CssShowcase";
import { ShowcaseStage } from "../showcase/ShowcaseStage";
import { Item, Parallax, Reveal, Stagger } from "../motion/Reveal";

/**
 * Above the fold: headline, intro, both CTAs, platforms, results and clients
 * all inside the first viewport. Behind it, a cinematic stage presents the lot.
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-20">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
      <ShowcaseStage />
      <Parallax distance={220} className="pointer-events-none absolute -top-[20%] right-[-15%] h-[110vh] w-[90vw]">
        <div className="aurora size-full" />
      </Parallax>

      <div className="pointer-events-none relative z-[2] mx-auto grid w-full max-w-[1280px] flex-1 items-center gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-4 lg:px-10">
        <div className="pointer-events-auto max-w-[800px]">
          <Reveal onLoad>
            <RotatingHeadline />
          </Reveal>

          <Reveal onLoad delay={0.08}>
            <p className="mt-[2.4vh] max-w-[600px] text-[clamp(1rem,1.25vw,1.15rem)] leading-relaxed text-ink-soft">{hero.intro}</p>
          </Reveal>

          <Reveal onLoad delay={0.16} className="mt-[2.6vh] flex flex-wrap gap-3">
            <MagneticLink
              href={hero.primary.href}
              className="h-12 rounded-full bg-teal px-6 text-[14.5px] font-semibold text-on-teal shadow-[0_10px_30px_-10px_rgb(11_125_102/0.7)] hover:bg-ink hover:text-canvas"
            >
              {hero.primary.label}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticLink>
            <MagneticLink href={hero.secondary.href} strength={0.18} className="glass h-12 rounded-full px-6 text-[14.5px] font-semibold text-ink">
              <span className="grid size-5 place-items-center rounded-full bg-ink text-canvas">
                <Play aria-hidden className="size-2.5 fill-current" />
              </span>
              {hero.secondary.label}
            </MagneticLink>
          </Reveal>

          <Reveal onLoad delay={0.24}>
            <p className="mt-[2vh] flex items-center gap-2 text-[13px] text-ink-soft">
              <Check aria-hidden className="size-4 text-teal" />
              {hero.trustline}
            </p>
            <p className="mt-[1.6vh] flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] tracking-wider">
              <span className="text-ink-mute">{hero.platformsLabel.toUpperCase()}</span>
              {hero.platforms.map((p) => (
                <span key={p} className="font-semibold text-ink">
                  {p.toUpperCase()}
                </span>
              ))}
            </p>
          </Reveal>
        </div>

        {/* CSS lot for phones and no-WebGL; the WebGL stage replaces it on capable desktops. */}
        <div className="pointer-events-auto">
          <CssShowcase />
        </div>
      </div>

      {/* Results + clients: proof above the fold. */}
      <div id="results" className="relative z-[2] mx-auto w-full max-w-[1280px] px-3 pb-4 sm:px-6 lg:px-8">
        <Reveal onLoad delay={0.3} className="glass rounded-[28px] px-5 py-4 sm:px-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-6">
              <h2 className="eyebrow hidden max-w-[130px] leading-relaxed text-teal xl:block">{results.eyebrow}</h2>
              <Stagger onLoad as="dl" className="grid grid-cols-3 gap-3 lg:flex lg:gap-9">
                {results.items.map((m) => (
                  <Item key={m.label} className="flex flex-col gap-0.5 lg:flex-row lg:items-baseline lg:gap-2.5">
                    <dt className="sr-only">{m.label}</dt>
                    <dd className="font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-none whitespace-nowrap text-ink">
                      {m.lead && <span className="mr-1 font-sans text-[0.45em] text-ink-mute">{m.lead}</span>}
                      <CountUp value={m.value} prefix={m.prefix ?? ""} suffix={m.suffix} />
                    </dd>
                    <dd aria-hidden className="text-[11.5px] leading-snug text-ink-soft lg:max-w-[120px]">
                      {m.label}
                    </dd>
                  </Item>
                ))}
              </Stagger>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <span className="eyebrow text-ink-mute">{results.clientsLabel}</span>
              {results.clients.map((c) => (
                <span key={c} className="font-display text-[1.35rem] leading-none text-ink">
                  {c}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-2.5 text-[10.5px] leading-snug text-ink-mute">{results.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
