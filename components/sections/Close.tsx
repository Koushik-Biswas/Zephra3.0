import { ArrowRight, Check } from "lucide-react";
import { close } from "@/lib/content-v9-legacy";
import { MagneticLink } from "../MagneticLink";
import { CssVault } from "../visuals/Fallbacks";
import { SceneAnchor } from "../SceneAnchor";
import { Parallax, Reveal } from "../motion/Reveal";
import { Container, Eyebrow, SectionTitle, bare } from "../ui";

/** Final call to action under a warm aurora; the 3D core locks its rings here. */
export function Close() {
  return (
    <section id="get-started" aria-labelledby="close-title" className="relative overflow-hidden bg-canvas pt-10 pb-28 lg:pb-36">
      <Parallax distance={160} className="pointer-events-none absolute top-0 left-1/2 h-[100vh] w-[120vw] -translate-x-1/2">
        <div className="size-full bg-[radial-gradient(40%_45%_at_50%_30%,rgb(226_154_27/0.2),transparent_70%),radial-gradient(35%_40%_at_30%_50%,rgb(0_196_161/0.14),transparent_70%),radial-gradient(35%_40%_at_70%_55%,rgb(124_108_242/0.14),transparent_70%)] blur-[10px]" />
      </Parallax>
      <Container>
        <SceneAnchor mode="vault" className="mx-auto h-[34vh] min-h-56 max-w-[520px] text-ink">
          <CssVault />
        </SceneAnchor>
        <Reveal className="mx-auto max-w-[860px] text-center">
          <Eyebrow tone="gold">{close.eyebrow}</Eyebrow>
          <SectionTitle id="close-title" className="mt-5">
            {close.title}
          </SectionTitle>
          <p className="mx-auto mt-5 max-w-[520px] text-[18px] text-ink-soft">{close.body}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <MagneticLink
              href={close.primary.href}
              className="h-13 rounded-full bg-ink px-7 text-[15px] font-semibold text-canvas shadow-[0_14px_40px_-12px_rgb(14_17_22/0.55)] hover:bg-teal hover:text-on-teal"
            >
              {bare(close.primary.label)}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticLink>
            <MagneticLink href={close.secondary.href} strength={0.18} className="glass h-13 rounded-full px-7 text-[15px] font-semibold text-ink">
              {close.secondary.label}
            </MagneticLink>
          </div>
          <p className="mt-5 flex items-center justify-center gap-2 text-[13px] text-ink-soft">
            <Check aria-hidden className="size-4 text-teal" />
            {close.trustline}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
