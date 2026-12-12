"use client";

import { useState } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav } from "@/lib/content-v9-legacy";
import { track } from "@/lib/track";
import { SNAPPY } from "./motion/presets";
import { ThemeToggle } from "./ThemeToggle";
import { Wordmark } from "./ui";

/** Floating glass pill. Tightens once the page scrolls; hides on fast downward scroll. */
export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 600 && y > prev + 4 && !open);
    if (y < prev - 4) setHidden(false);
  });

  return (
    <m.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4"
      animate={{ y: hidden ? -96 : 0 }}
      transition={SNAPPY}
    >
      <m.div
        layout
        transition={SNAPPY}
        className={`glass relative flex w-full items-center justify-between gap-4 rounded-full pr-2 pl-5 ${
          scrolled ? "h-14 max-w-[960px]" : "h-16 max-w-[1240px]"
        }`}
      >
        <a href="#top" aria-label="Zephra AI home" className="shrink-0 text-ink">
          <Wordmark />
        </a>
        <nav aria-label="Main navigation" className="hidden md:block" onPointerLeave={() => setHover(null)}>
          <ul className="flex items-center">
            {nav.links.map((l) => (
              <li key={l.label} className="relative">
                <a
                  href={l.href}
                  onPointerEnter={() => setHover(l.label)}
                  className="relative z-10 block rounded-full px-4 py-2 text-[13.5px] font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
                {hover === l.label && (
                  <m.span layoutId="nav-hover" transition={SNAPPY} className="absolute inset-0 rounded-full bg-ink/[0.06]" />
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <a href={nav.login.href} className="hidden rounded-full px-3 py-2 text-[13.5px] font-medium text-ink-soft hover:text-ink sm:inline">
            {nav.login.label}
          </a>
          <a
            href={nav.cta.href}
            onClick={() => track("cta_click", { location: "nav" })}
            className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-[13.5px] font-semibold text-canvas transition-colors hover:bg-teal hover:text-on-teal"
          >
            {nav.cta.label}
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            aria-controls="mobile-nav"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-full text-ink md:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <m.nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={SNAPPY}
              className="glass absolute inset-x-0 top-[calc(100%+8px)] flex flex-col rounded-3xl p-2 md:hidden"
            >
              {[...nav.links, nav.login].map((l) => (
                <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-[15px] font-medium text-ink hover:bg-ink/5">
                  {l.label}
                </a>
              ))}
            </m.nav>
          )}
        </AnimatePresence>
      </m.div>
    </m.header>
  );
}
