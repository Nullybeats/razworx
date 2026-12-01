"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Arrow } from "./primitives";

/** Mobile-only action bar. Shows after the hero, hides at the estimate form. */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const form = document.getElementById("estimate");
    if (!hero || !form) return;
    let pastHero = false;
    let atForm = false;
    const update = () => setShow(pastHero && !atForm);
    const a = new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting;
      update();
    });
    const b = new IntersectionObserver(([e]) => {
      atForm = e.isIntersecting;
      update();
    });
    a.observe(hero);
    b.observe(form);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);

  return (
    <div
      data-sticky-cta
      className={`on-dark fixed inset-x-0 bottom-0 z-30 grid grid-cols-[auto_1fr] border-t border-line-inv bg-asphalt pb-[env(safe-area-inset-bottom)] transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      inert={!show}
    >
      <a
        href={site.phoneHref}
        className="font-heading flex min-h-14 items-center px-5 text-lg font-bold tracking-wide text-concrete uppercase"
      >
        Call
      </a>
      <a href="#estimate" className="cta min-h-14">
        Request Estimate <Arrow />
      </a>
    </div>
  );
}
