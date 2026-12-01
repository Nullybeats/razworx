"use client";

import { useEffect } from "react";

/** Adds `.is-in` to `[data-reveal]` elements as they enter the viewport. */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return null;
}
