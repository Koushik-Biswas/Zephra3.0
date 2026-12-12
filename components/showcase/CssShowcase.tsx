import { showcase } from "@/lib/content-v9-legacy";
import { CssPrism } from "../visuals/CssPrism";
import { ShowcaseCard } from "./ShowcaseCard";

/** No-WebGL version of the hero lot: pedestal, LED band marquee and the card. Pure CSS. */
export function CssShowcase() {
  return (
    <div className="showcase-fallback relative mx-auto flex w-full max-w-[520px] flex-col items-center" aria-hidden>
      <div className="relative h-[30vh] min-h-56 w-full lg:h-[46vh]">
        {/* Floor ring */}
        <div className="absolute bottom-[2%] left-1/2 h-[16%] w-[86%] -translate-x-1/2 rounded-[50%] border border-ink/50" />
        {/* Pedestal */}
        <div className="absolute bottom-[8%] left-1/2 h-[22%] w-[42%] -translate-x-1/2">
          <div className="absolute inset-x-0 top-[12%] bottom-0 rounded-b-[50%_22%] bg-[linear-gradient(90deg,#050506,#2b2d31_35%,#0a0a0b_60%,#1c1d20_85%,#050506)]" />
          <div className="absolute inset-x-0 top-[24%] h-[3px] bg-[linear-gradient(90deg,#9a9a9a,#fff,#8a8a8a)]" />
          <div className="absolute inset-x-0 bottom-[16%] h-[3px] bg-[linear-gradient(90deg,#9a9a9a,#fff,#8a8a8a)]" />
          <div className="absolute inset-x-0 top-0 h-[26%] rounded-[50%] bg-[#0d0e10] ring-1 ring-white/70" />
        </div>
        {/* The lot */}
        <div className="absolute inset-x-0 top-0 bottom-[26%]">
          <CssPrism />
        </div>
        {/* LED band */}
        <div className="led-band absolute top-[40%] left-1/2 w-[78%] -translate-x-1/2 -rotate-[5deg] overflow-hidden rounded-full border border-[#00d6a9]/30 py-1">
          <div className="led-track flex w-max font-mono text-[15px] leading-none font-bold tracking-[0.08em] whitespace-nowrap text-[#00d6a9]">
            <span>{showcase.band}</span>
            <span>{showcase.band}</span>
          </div>
        </div>
      </div>
      <ShowcaseCard className="mt-3 lg:absolute lg:top-[6%] lg:right-0 lg:mt-0" />
    </div>
  );
}
