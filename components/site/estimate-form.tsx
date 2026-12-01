"use client";

import { useId, useRef, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { setTraits, track } from "@/lib/analytics";
import { formAccessKey, site } from "@/lib/site";
import { Arrow } from "./primitives";

const ROLES = [
  "General contractor",
  "Paving / asphalt contractor",
  "Property manager",
  "Property / business owner",
  "HOA / facility manager",
];
const PROPERTY_TYPES = [
  "Retail / shopping center",
  "Office park",
  "Apartments / condos",
  "Warehouse / industrial",
  "Church / school",
  "Restaurant / standalone",
  "Parking garage",
  "New construction",
];
const NEEDS = [
  "Restriping",
  "New layout",
  "ADA stalls",
  "Fire lanes",
  "Crosswalks / arrows",
  "Stencils / numbering",
  "Curb painting",
  "Warehouse lines",
  "Sealcoating",
];
const TIMING = [
  "ASAP — this is urgent",
  "Within 2 weeks",
  "Within 30 days",
  "Planning / budgeting",
  "Tied to a paving or sealcoat job",
];
const KINDS = ["Estimate request", "Bid invitation"] as const;

type Kind = (typeof KINDS)[number];
type Errors = Partial<Record<"name" | "contact" | "address", string>>;

function Field({
  label,
  htmlFor,
  required,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="meta mb-2 block text-steel-light">
        {label}
        {required && <span className="text-traffic"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-err`} className="mt-2 text-sm font-semibold text-orange-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function EstimateForm() {
  const id = useId();
  const resultRef = useRef<HTMLDivElement>(null);
  const [kind, setKind] = useState<Kind>("Estimate request");
  const [stalls, setStalls] = useState(120);
  const [needs, setNeeds] = useState<string[]>(["Restriping"]);
  const [errors, setErrors] = useState<Errors>({});
  const [request, setRequest] = useState<{ text: string; ref: string } | null>(null);
  const [copied, setCopied] = useState(false);
  // idle → sending → sent | failed. "failed" falls back to emailing it by hand.
  const [send, setSend] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  // Funnel instrumentation. Field *names* only — never what was typed.
  const started = useRef(false);
  const completed = useRef(new Set<string>());
  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    track("estimate_form_started");
  };
  const onFormBlur = (e: React.FocusEvent<HTMLFormElement>) => {
    const el = e.target as unknown as HTMLInputElement;
    if (!el.name || el.type === "radio" || !el.value?.trim()) return;
    if (completed.current.has(el.name)) return;
    completed.current.add(el.name);
    track("estimate_field_completed", { field: el.name });
  };

  const toggleNeed = (n: string) =>
    setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (send === "sending") return;
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();

    const next: Errors = {};
    if (!v("name")) next.name = "Add your name so we know who to reply to.";
    if (!v("contact")) next.contact = "Add a phone number or email for the quote.";
    if (!v("address")) next.address = "Add the property address or city.";
    setErrors(next);
    if (Object.keys(next).length) {
      track("estimate_validation_failed", { missing: Object.keys(next) });
    }
    const first = (["name", "contact", "address"] as const).find((k) => next[k]);
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    const ref = "RZ-" + Date.now().toString(36).toUpperCase().slice(-6);
    const lines = [
      `${kind.toUpperCase()} — PARKING LOT STRIPING / SEALCOATING`,
      "-----------------------------------",
      `Reference: ${ref}`,
      `I am a: ${v("role")}`,
      `Name: ${v("name")}`,
      `Company: ${v("company") || "—"}`,
      `Best contact: ${v("contact")}`,
      `Property: ${v("address")}`,
      `Property type: ${v("ptype")}`,
      `Approx. stalls: ${stalls}`,
      `Work needed: ${needs.length ? needs.join(", ") : "—"}`,
      `Timing: ${v("timing")}`,
      ...(kind === "Bid invitation" ? [`Bid due: ${v("biddue") || "—"}`] : []),
      `Notes: ${v("notes") || "—"}`,
      "-----------------------------------",
      kind === "Bid invitation"
        ? "Requested: plug-in bid number within 24 hours. Plans / site plan attached where available."
        : "Requested: written line-item quote within 24 hours + free ADA / fire-lane compliance check.",
    ];
    setRequest({ text: lines.join("\n"), ref });
    const summary = {
      kind,
      role: v("role"),
      property_type: v("ptype"),
      stalls,
      needs,
      needs_count: needs.length,
      timing: v("timing"),
      has_company: !!v("company"),
      has_notes: !!v("notes"),
    };
    track("estimate_request_built", summary);
    setTraits({ role: summary.role, property_type: summary.property_type, request_kind: kind });
    setCopied(false);

    const reveal = () =>
      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        resultRef.current?.focus({ preventScroll: true });
      });

    // A filled honeypot means a bot: show success, send nothing.
    if (!formAccessKey || v("botcheck")) {
      setSend(v("botcheck") ? "sent" : "idle");
      reveal();
      return;
    }

    setSend("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: formAccessKey,
          subject: `${kind} ${ref} — ${v("name")}${v("company") ? `, ${v("company")}` : ""}`,
          from_name: "tampabaystriping.com",
          ...(v("contact").includes("@") ? { replyto: v("contact") } : {}),
          Reference: ref,
          "Request type": kind,
          Role: v("role"),
          Name: v("name"),
          Company: v("company") || "—",
          "Best contact": v("contact"),
          Property: v("address"),
          "Property type": v("ptype"),
          "Approx. stalls": stalls,
          "Work needed": needs.join(", ") || "—",
          Timing: v("timing"),
          ...(kind === "Bid invitation" ? { "Bid due": v("biddue") || "—" } : {}),
          Notes: v("notes") || "—",
        }),
      });
      const ok = res.ok && (await res.json()).success === true;
      setSend(ok ? "sent" : "failed");
      track(ok ? "estimate_request_sent" : "estimate_send_failed", { method: "direct", kind });
    } catch {
      setSend("failed");
      track("estimate_send_failed", { method: "direct", kind });
    }
    reveal();
  }

  async function copy() {
    if (!request) return;
    try {
      await navigator.clipboard.writeText(request.text);
      track("estimate_request_sent", { method: "copy", kind });
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the text is selectable on screen */
    }
  }

  function download() {
    if (!request) return;
    const url = URL.createObjectURL(new Blob([request.text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `razworx-request-${request.ref}.txt`;
    a.click();
    track("estimate_request_sent", { method: "download", kind });
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  const mailto = request
    ? `mailto:${site.email}?subject=${encodeURIComponent(
        `${kind} ${request.ref} — ${site.name}`,
      )}&body=${encodeURIComponent(request.text)}`
    : "#";

  const f = (k: string) => `${id}-${k}`;

  return (
    <div>
      <form
        onSubmit={onSubmit}
        onFocus={markStarted}
        onBlur={onFormBlur}
        noValidate
        className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <fieldset className="sm:col-span-2">
          <legend className="meta mb-2 text-steel-light">Request type</legend>
          <div className="grid grid-cols-2 border border-concrete/30">
            {KINDS.map((k) => (
              <label
                key={k}
                className="font-heading flex min-h-13 cursor-pointer items-center justify-center gap-3 px-3 text-center text-lg font-bold tracking-wide uppercase transition-colors not-first:border-l not-first:border-concrete/30 has-checked:bg-concrete has-checked:text-asphalt has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-traffic"
              >
                <input
                  type="radio"
                  name="kind"
                  value={k}
                  checked={kind === k}
                  onChange={() => {
                    setKind(k);
                    track("estimate_kind_selected", { kind: k });
                  }}
                  className="sr-only"
                />
                {k}
              </label>
            ))}
          </div>
        </fieldset>

        <Field label="I am a" htmlFor={f("role")}>
          <select id={f("role")} name="role" className="field">
            {ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        <Field label="Property type" htmlFor={f("ptype")}>
          <select id={f("ptype")} name="ptype" className="field">
            {PROPERTY_TYPES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>

        <Field label="Your name" htmlFor={f("name")} required error={errors.name}>
          <input
            id={f("name")}
            name="name"
            autoComplete="name"
            className="field"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${f("name")}-err` : undefined}
          />
        </Field>
        <Field label="Company" htmlFor={f("company")}>
          <input id={f("company")} name="company" autoComplete="organization" className="field" />
        </Field>

        <Field label="Best phone or email" htmlFor={f("contact")} required error={errors.contact}>
          <input
            id={f("contact")}
            name="contact"
            className="field"
            placeholder="(727) 555-0100 or you@company.com"
            aria-required="true"
            aria-invalid={!!errors.contact}
            aria-describedby={errors.contact ? `${f("contact")}-err` : undefined}
          />
        </Field>
        <Field label="Property address / city" htmlFor={f("address")} required error={errors.address}>
          <input
            id={f("address")}
            name="address"
            autoComplete="street-address"
            className="field"
            placeholder="4200 34th St S, St. Petersburg"
            aria-required="true"
            aria-invalid={!!errors.address}
            aria-describedby={errors.address ? `${f("address")}-err` : undefined}
          />
        </Field>

        <div className="sm:col-span-2">
          <div className="mb-3 flex items-end justify-between">
            <span id={f("stalls-l")} className="meta text-steel-light">
              Approximate stall count
            </span>
            <output className="font-heading text-4xl leading-none font-bold tabular-nums">
              {stalls}
              {stalls >= 800 && "+"}
            </output>
          </div>
          <Slider
            aria-labelledby={f("stalls-l")}
            min={10}
            max={800}
            step={10}
            value={[stalls]}
            onValueChange={(val) => setStalls(Array.isArray(val) ? val[0] : val)}
            className="py-2"
          />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="meta mb-3 text-steel-light">What does the lot need?</legend>
          <div className="flex flex-wrap gap-2">
            {NEEDS.map((n) => {
              const on = needs.includes(n);
              return (
                <button
                  key={n}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleNeed(n)}
                  className={`flex min-h-11 items-center gap-2.5 border px-3.5 text-sm font-semibold transition-colors ${
                    on
                      ? "border-concrete bg-concrete text-asphalt"
                      : "border-concrete/30 text-concrete hover:border-concrete/60"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-2.5 flex-none ${on ? "bg-asphalt" : "border border-concrete/50"}`}
                  />
                  {n}
                </button>
              );
            })}
          </div>
        </fieldset>

        <Field
          label="Timing"
          htmlFor={f("timing")}
          className={kind === "Bid invitation" ? "" : "sm:col-span-2"}
        >
          <select id={f("timing")} name="timing" className="field" defaultValue={TIMING[2]}>
            {TIMING.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </Field>
        {kind === "Bid invitation" && (
          <Field label="Bid due date" htmlFor={f("biddue")}>
            <input id={f("biddue")} name="biddue" type="date" className="field [color-scheme:dark]" />
          </Field>
        )}

        <Field
          label="Deadlines, phasing, tenant hours"
          htmlFor={f("notes")}
          className="sm:col-span-2"
        >
          <textarea
            id={f("notes")}
            name="notes"
            rows={4}
            className="field resize-y"
            placeholder="Must be done overnight — plaza opens at 7am. Phase the back lot first."
          />
        </Field>

        {/* Honeypot: hidden from people, irresistible to bots */}
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={send === "sending"}
            className="cta w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-72"
          >
            {send === "sending" ? "Sending…" : formAccessKey ? "Send my request" : "Build my request"}
            <Arrow />
          </button>
          <p className="text-sm leading-relaxed text-steel-light">
            {formAccessKey
              ? "No obligation. Goes straight to Rasam — written quote back within 24 hours."
              : "No obligation. Your request is prepared on this device — nothing is sent until you email it."}
          </p>
        </div>
      </form>

      {request && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="status"
          className="mt-10 scroll-mt-24 border-2 border-traffic outline-none"
        >
          <div className="hatch h-3" aria-hidden="true" />
          <div className="p-5 sm:p-7">
            <p className="meta text-traffic">
              {send === "sent" ? "Request sent" : "Ready to send"} · Ref {request.ref}
            </p>
            <h3 className="h-item mt-2 text-3xl">
              {send === "sent"
                ? "Got it. Your quote is on the way within 24 hours."
                : send === "failed"
                  ? "We couldn't send that automatically. Email it instead."
                  : "Your request is built. Send it over."}
            </h3>
            <pre className="mt-5 max-h-80 overflow-auto border border-concrete/20 bg-black/40 p-4 font-mono text-[0.8rem] leading-relaxed whitespace-pre-wrap text-concrete/90">
              {request.text}
            </pre>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {send !== "sent" && (
                <a
                  href={mailto}
                  className="cta"
                  onClick={() => track("estimate_request_sent", { method: "email", kind })}
                >
                  Email it to Razworx <Arrow />
                </a>
              )}
              <button type="button" onClick={copy} className="cta-ghost justify-center">
                {copied ? "Copied" : "Copy"}
              </button>
              <button type="button" onClick={download} className="cta-ghost justify-center">
                Download .txt
              </button>
            </div>
            <p className="mt-4 text-sm text-steel-light">
              {send === "sent" ? (
                <>
                  Sending plans? Email them to{" "}
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(`Plans for ${request.ref}`)}`}
                    className="font-bold text-concrete underline underline-offset-4"
                  >
                    {site.email}
                  </a>
                  . Or call{" "}
                </>
              ) : (
                <>Sending plans? Attach them to the email. Or call{" "}</>
              )}
              <a href={site.phoneHref} className="font-bold text-concrete underline underline-offset-4">
                {site.phoneDisplay}
              </a>{" "}
              and quote the reference.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
