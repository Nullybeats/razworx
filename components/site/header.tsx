"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Arrow, Logo } from "./primitives";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="on-light sticky top-0 z-40 border-b border-asphalt bg-concrete">
      <div className="shell flex h-16 items-center justify-between gap-6 lg:h-[4.5rem]">
        <a href="#top" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="meta relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:bg-traffic after:transition-transform hover:after:scale-x-100"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={site.phoneHref}
            className="font-heading hidden text-xl font-bold tracking-wide whitespace-nowrap xl:block"
          >
            {site.phoneDisplay}
          </a>
          <a href="#estimate" className="cta cta-sm hidden sm:inline-flex" onClick={() => setOpen(false)}>
            Request Estimate <Arrow />
          </a>
          <button
            type="button"
            className="flex size-11 flex-col items-center justify-center gap-[6px] border-2 border-asphalt lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-[3px] w-5 bg-asphalt transition-transform ${open ? "translate-y-[4.5px] rotate-45" : ""}`} />
            <span className={`h-[3px] w-5 bg-asphalt transition-transform ${open ? "-translate-y-[4.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="on-dark fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-asphalt text-concrete lg:hidden"
      >
        <nav aria-label="Mobile" className="shell flex min-h-full flex-col pt-4 pb-8">
          {nav.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-line-inv py-4"
            >
              <span className="meta w-6 text-steel-light">0{i + 1}</span>
              <span className="display text-4xl">{n.label}</span>
            </a>
          ))}
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <a href="#estimate" className="cta w-full" onClick={() => setOpen(false)}>
              Request Estimate <Arrow />
            </a>
            <a href={site.phoneHref} className="cta-ghost w-full justify-center">
              Call {site.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
