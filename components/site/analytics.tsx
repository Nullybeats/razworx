"use client";

import { useEffect } from "react";
import { setAnalyticsClient, track } from "@/lib/analytics";
import { posthogKey } from "@/lib/site";

/** Page area a click or view happened in: header, footer, or the section id. */
function locate(el: Element): string {
  if (el.closest("header")) return el.closest("#mobile-nav") ? "mobile_menu" : "header";
  if (el.closest("footer")) return "footer";
  if (el.closest("[data-sticky-cta]")) return "sticky_bar";
  return el.closest("section[id]")?.id ?? "utility_bar";
}

export function Analytics() {
  useEffect(() => {
    if (!posthogKey) return;
    let cancelled = false;

    // Loaded after first paint so analytics never competes with the page.
    import("posthog-js").then(({ default: posthog }) => {
      if (cancelled) return;
      posthog.init(posthogKey, {
        api_host: "/ingest",
        ui_host: "https://us.posthog.com",
        defaults: "2025-05-24",
        person_profiles: "always",
        capture_pageview: true,
        capture_pageleave: true,
        autocapture: true,
        session_recording: { maskAllInputs: true },
      });
      setAnalyticsClient({
        capture: (e, p) => posthog.capture(e, p),
        setPersonProperties: (p) => posthog.setPersonProperties(p),
      });
    });

    // Section reach — the scroll fall-off funnel. Fires once per section per page load.
    const seen = new Set<string>();
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          if (e.isIntersecting && !seen.has(id)) {
            seen.add(id);
            track("section_viewed", {
              section: id,
              section_index: sections.indexOf(e.target) + 1,
            });
          }
        }
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    // One delegated listener covers every call, email, CTA and nav link.
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const location = locate(a);
      const label = (a.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 60);
      if (href.startsWith("tel:")) track("phone_clicked", { location });
      else if (href.startsWith("mailto:")) {
        // The built-request email is tracked by the form as estimate_request_sent.
        if (!href.includes("subject=")) track("email_clicked", { location });
      } else if (href === "#estimate") track("cta_clicked", { location, label });
      else if (href.startsWith("#") && (location === "header" || location === "mobile_menu"))
        track("nav_clicked", { location, label, target: href.slice(1) });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelled = true;
      io.disconnect();
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
