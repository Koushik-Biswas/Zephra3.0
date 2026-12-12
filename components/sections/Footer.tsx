import { footer, site } from "@/lib/content-v9-legacy";
import { Wordmark } from "../ui";

export function Footer() {
  return (
    <footer className="relative z-[2] overflow-hidden border-t border-white/[0.06] bg-obsidian text-white">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_196_161/0.25),transparent)]" />
      <div className="relative mx-auto max-w-[1280px] px-5 pt-16 pb-8 sm:px-8 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" aria-label="Zephra AI home">
              <Wordmark />
            </a>
            <p className="mt-3 max-w-[280px] text-[14px] leading-relaxed text-white/60">
              {footer.tagline[0]}
              <br />
              {footer.tagline[1]}
            </p>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-[13px] font-semibold text-white">{col.title}</h2>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-[13.5px] text-white/60 transition-colors hover:text-glow">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p
          aria-hidden
          className="mt-14 bg-gradient-to-b from-white/[0.14] to-white/[0.02] bg-clip-text font-sans text-[21vw] leading-[0.8] font-bold tracking-[-0.07em] text-transparent select-none"
        >
          zephra
        </p>
        <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] text-white/45">
          <span>{site.legal}</span>
          <span>{site.legalNote}</span>
        </div>
      </div>
    </footer>
  );
}
