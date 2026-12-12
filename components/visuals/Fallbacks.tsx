/** Static-HTML fallbacks for the funnel, gears and vault states. Pure CSS. */

export function CssFunnel() {
  const drips = Array.from({ length: 9 }, (_, i) => ({
    left: 38 + ((i * 11) % 26),
    top: 56 + ((i * 5) % 14),
    delay: (i * 0.41) % 2.6,
  }));
  return (
    <div className="vis-fallback pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
      <svg viewBox="0 0 200 200" className="h-[88%] w-auto text-ink/60">
        <g fill="none" stroke="currentColor" strokeWidth="0.8">
          <ellipse cx="100" cy="42" rx="78" ry="16" />
          <ellipse cx="100" cy="78" rx="56" ry="11" strokeDasharray="40 8 60 14" />
          <ellipse cx="100" cy="110" rx="36" ry="7" strokeDasharray="22 10 30 6" />
          <ellipse cx="100" cy="138" rx="16" ry="3.5" />
          <path d="M22 42 L84 138 M178 42 L116 138 M60 54 L92 138 M140 54 L108 140" strokeDasharray="30 6 50 10" />
        </g>
      </svg>
      {drips.map((d, i) => (
        <span
          key={i}
          className="css-drip absolute size-2 rounded-full bg-gold-deep"
          style={{ left: `${d.left}%`, top: `${d.top}%`, "--delay": `${d.delay}s`, "--fall": "140px" } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

export function CssGears() {
  const gear = (teeth: number) =>
    Array.from({ length: teeth }, (_, i) => (
      <rect key={i} x="-3" y="-44" width="6" height="10" rx="1" transform={`rotate(${(360 / teeth) * i})`} />
    ));
  return (
    <div className="vis-fallback pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
      <svg viewBox="-60 -60 200 140" className="h-full w-auto text-ink/20">
        <g className="css-ring" style={{ "--d": "16s", transformOrigin: "0 0", transformBox: "view-box" } as React.CSSProperties} fill="currentColor">
          <circle r="36" fill="none" stroke="currentColor" strokeWidth="6" />
          {gear(14)}
        </g>
        <g transform="translate(78 22) scale(0.62)">
          <g className="css-ring" style={{ "--d": "10s", animationDirection: "reverse" } as React.CSSProperties} fill="#00c4a1" opacity="0.7">
            <circle r="36" fill="none" stroke="#00c4a1" strokeWidth="6" />
            {gear(10)}
          </g>
        </g>
      </svg>
    </div>
  );
}

export function CssVault() {
  return (
    <div className="vis-fallback pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
      <div className="absolute size-[60%] max-h-full rounded-full bg-gold/25 blur-3xl" />
      {[
        { s: "62%", d: "22s", c: "border-ink/20" },
        { s: "48%", d: "16s", c: "border-gold/50" },
        { s: "34%", d: "12s", c: "border-ink/25" },
      ].map((r, i) => (
        <div
          key={i}
          className={`css-ring absolute aspect-square rounded-full border border-dashed ${r.c}`}
          style={{ height: r.s, "--d": r.d, animationDirection: i % 2 ? "reverse" : "normal" } as React.CSSProperties}
        />
      ))}
      <div className="size-[16%] max-h-24 rotate-45 rounded-md bg-gradient-to-br from-[#ffd48a] to-gold-deep shadow-[0_0_80px_20px_rgba(242,166,35,0.45)]" />
    </div>
  );
}
