import { showcase } from "@/lib/content-v9-legacy";

/** The lot card. Square to the viewer, always. */
export function ShowcaseCard({ className = "" }: { className?: string }) {
  const c = showcase.card;
  return (
    <div className={`glass w-[248px] rounded-[18px] p-4 text-left ${className}`}>
      <p className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-ink-mute uppercase">
        <span>{c.kicker}</span>
        <span aria-hidden className="size-1.5 rounded-full bg-[#00d6a9] shadow-[0_0_10px_#00d6a9]" />
      </p>
      <p className="mt-2 font-display text-[1.55rem] leading-none text-ink">{c.title}</p>
      <div className="mt-3 space-y-1.5 border-t border-line pt-3">
        {c.lines.map((l) => (
          <p key={l} className="text-[12px] leading-snug text-ink-soft">
            {l}
          </p>
        ))}
        <p className="flex justify-between gap-3 pt-1 font-mono text-[10.5px] text-ink-mute uppercase">
          <span>{c.rowLabel}</span>
        </p>
        <p className="text-[12px] text-ink">{c.row}</p>
      </div>
      <p className="mt-3 border-t border-line pt-3 font-mono text-[12px] font-semibold tracking-wide text-teal">{c.signal}</p>
    </div>
  );
}
