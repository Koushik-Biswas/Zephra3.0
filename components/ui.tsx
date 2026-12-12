import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`relative z-[2] mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "", tone = "teal" }: { children: ReactNode; className?: string; tone?: "teal" | "gold" | "light" }) {
  const dot = tone === "gold" ? "bg-gold" : "bg-glow";
  const text = tone === "gold" ? "text-gold-ink" : tone === "light" ? "text-white/80" : "text-teal";
  const shell = tone === "light" ? "border-white/15 bg-white/5" : "border-line bg-card/70";
  return (
    <div className={`eyebrow inline-flex items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur ${shell} ${text} ${className}`}>
      <span aria-hidden className="relative flex size-1.5">
        <span className={`absolute inset-0 animate-ping rounded-full opacity-60 ${dot}`} />
        <span className={`relative size-1.5 rounded-full ${dot}`} />
      </span>
      {children}
    </div>
  );
}

export function SectionTitle({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={`font-display text-[clamp(2.2rem,4.2vw,4rem)] leading-[1.02] font-normal tracking-[-0.03em] text-ink ${className}`}>
      {children}
    </h2>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-sans text-[23px] font-bold tracking-[-0.06em] ${className}`}>
      zephra<span className="ml-0.5 bg-gradient-to-r from-teal to-violet bg-clip-text text-[0.72em] tracking-[-0.02em] text-transparent">AI</span>
    </span>
  );
}

/** Teal → violet gradient text for the one accent phrase per heading. */
export const accent = "bg-gradient-to-r from-teal via-[#0aa58a] to-violet bg-clip-text text-transparent";

/** Drops a trailing text arrow from a copy label when an icon arrow is rendered instead. */
export const bare = (label: string) => label.replace(/\s*[→↓]$/, "");
