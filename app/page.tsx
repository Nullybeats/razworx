import { EstimateForm } from "@/components/site/estimate-form";
import { Faq } from "@/components/site/faq";
import { Header } from "@/components/site/header";
import { Lanes } from "@/components/site/lanes";
import { Arrow, Eyebrow, Logo, Photo } from "@/components/site/primitives";
import { StickyCta } from "@/components/site/sticky-cta";
import {
  areas,
  contractors,
  contracts,
  facts,
  included,
  services,
  site,
  steps,
  tampaBayCities,
} from "@/lib/site";

const n2 = (i: number) => String(i + 1).padStart(2, "0");
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Page() {
  return (
    <>
      {/* Utility bar */}
      <div className="on-dark bg-asphalt text-concrete">
        <div className="shell flex h-9 items-center justify-between gap-6">
          <p className="meta text-[0.68rem]">
            Based in St. Petersburg <span className="text-traffic">/</span> Serving all of Florida
          </p>
          <p className="meta hidden text-[0.68rem] text-steel-light md:block">
            Night &amp; weekend crews — your lot never has to close
          </p>
          <a href={site.phoneHref} className="meta hidden text-[0.68rem] hover:text-traffic sm:block">
            Call {site.phoneDisplay}
          </a>
        </div>
      </div>

      <Header />

      <main id="main">
        {/* ───────────── 01 HERO ───────────── */}
        <section id="top" className="on-light relative overflow-hidden">
          <div className="shell pt-8 md:pt-12">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
              <Eyebrow>Tampa Bay striping &amp; sealcoating subcontractor</Eyebrow>
              <p className="meta hidden text-steel md:block">
                27.77° N, 82.64° W — St. Petersburg, FL
              </p>
            </div>

            <h1 className="display mt-6 text-[clamp(3.5rem,8.8vw,9rem)] md:mt-8">
              <span className="block">Parking lot striping</span>
              <span className="block">&amp; sealcoating.</span>
              <span className="relative mt-[0.04em] inline-block">
                All of Florida.
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[0.1em] h-[0.09em] bg-traffic"
                />
              </span>
            </h1>
          </div>

          <div className="shell mt-10 grid gap-x-10 gap-y-12 pb-0 md:mt-12 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:pb-16">
              <p className="max-w-[46ch] text-lg leading-relaxed text-[#3d3d3d]">
                Razworx stripes and sealcoats parking lots, commercial driveways, and warehouses for{" "}
                <strong className="font-bold text-asphalt">
                  licensed general contractors, paving companies, and property managers
                </strong>{" "}
                — at night or on weekends, ADA and fire-lane compliant, with a written quote in your
                inbox within 24 hours.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a href="#estimate" className="cta">
                  Request an estimate <Arrow />
                </a>
                <a href={site.phoneHref} className="cta-ghost justify-center">
                  Call {site.phoneDisplay}
                </a>
              </div>
              <ul className="mt-10 border-t border-line text-sm font-semibold">
                {[
                  "Works under your license, on your schedule",
                  "Owns all striping & sealcoating equipment",
                  "Photo proof when the job's done",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 border-b border-line py-3">
                    <span aria-hidden="true" className="h-1.5 w-4 flex-none bg-asphalt" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <figure className="relative lg:col-span-8 lg:-mr-(--gutter)">
              <div className="hero-settle h-full max-lg:-mx-(--gutter)">
                <Photo
                  name="aerial-lot-island"
                  priority
                  alt="Aerial view of a freshly sealcoated and striped commercial parking lot with crisp white stalls, stop bars, and accessible spaces"
                  sizes="(min-width: 1024px) 64vw, 100vw"
                  className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[30rem]"
                />
              </div>
              <div
                aria-hidden="true"
                className="hatch absolute -top-5 left-0 h-5 w-40 md:w-64 max-lg:-ml-(--gutter)"
              />
              <figcaption className="absolute right-0 bottom-0 bg-asphalt px-3 py-2 text-[0.65rem] font-semibold tracking-[0.14em] text-concrete uppercase max-lg:-mr-(--gutter)">
                The standard we stripe to · Illustrative photo
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ───────────── 02 CREDIBILITY ───────────── */}
        <section id="proof" className="on-dark bg-asphalt text-concrete" aria-labelledby="contracts-h">
          <div className="shell">
            <dl className="grid grid-cols-2 lg:grid-cols-4">
              {facts.map((f, i) => (
                <div
                  key={f.big}
                  className={`border-line-inv py-8 md:py-10 ${i % 2 ? "border-l pl-5 md:pl-8" : "pr-4"} ${i > 1 ? "max-lg:border-t" : ""} ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}
                >
                  <dt className="display text-[clamp(2.1rem,4.6vw,4.25rem)] whitespace-nowrap">{f.big}</dt>
                  <dd className="mt-2 text-sm font-medium text-steel-light">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="stalls h-10 text-concrete/20" aria-hidden="true" />

          <div className="shell grid gap-x-10 gap-y-12 pt-20 pb-16 md:pt-28 md:pb-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Eyebrow>Current contracts</Eyebrow>
                <h2 id="contracts-h" className="h-sec mt-6">
                  Already on live contracts.
                </h2>
                <p className="mt-6 max-w-[42ch] leading-relaxed text-steel-light">
                  Razworx isn&apos;t waiting for a first big job. The crew is under contract and
                  on-site for national retail conversions, grocery, public schools, and public
                  roadways across Florida.
                </p>
              </div>
            </div>
            <ol className="lg:col-span-8">
              {contracts.map((c, i) => (
                <li
                  key={c.name}
                  data-reveal
                  style={delay(i * 70)}
                  className="group grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-line-inv py-7 last:border-b md:grid-cols-[4rem_1fr_15rem] md:py-9"
                >
                  <span className="meta pt-2 text-steel-light">{n2(i)}</span>
                  <div>
                    <h3 className="h-item text-[clamp(2rem,4.4vw,3.75rem)]">{c.name}</h3>
                    <p className="mt-3 max-w-[52ch] leading-relaxed text-steel-light">{c.body}</p>
                  </div>
                  <p className="meta col-start-2 mt-4 flex items-start gap-3 text-concrete md:col-start-3 md:mt-2 md:justify-end md:text-right">
                    <span aria-hidden="true" className="mt-[0.3em] h-1.5 w-4 flex-none bg-traffic" />
                    {c.sector}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="shell pb-20 md:pb-28">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 border-t-2 border-concrete pt-6">
              <h3 className="h-item text-3xl md:text-4xl">Contractors we work with</h3>
              <p className="meta text-steel-light">General &amp; paving contractors</p>
            </div>
            <ul className="mt-8 grid grid-cols-1 border-l border-line-inv sm:grid-cols-2 lg:grid-cols-4">
              {contractors.map((c, i) => (
                <li
                  key={c}
                  data-reveal
                  style={delay((i % 4) * 60)}
                  className="flex min-h-28 flex-col justify-between gap-6 border-r border-b border-line-inv p-5 first:border-t sm:nth-[-n+2]:border-t lg:min-h-36 lg:nth-[-n+4]:border-t"
                >
                  <span className="meta text-steel-light">{n2(i)}</span>
                  <span className="h-item text-2xl md:text-[1.75rem]">{c}</span>
                </li>
              ))}
              <li className="border-r border-b border-line-inv sm:col-span-2 lg:col-span-4">
                <a
                  href="#estimate"
                  className="group flex min-h-20 items-center justify-between gap-6 bg-traffic p-5 text-asphalt transition-colors hover:bg-concrete"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="meta">Next</span>
                    <span className="h-item text-2xl md:text-[1.75rem]">Your project</span>
                  </span>
                  <Arrow className="transition-transform group-hover:translate-x-1.5" />
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* ───────────── 03 SERVICES ───────────── */}
        <section id="services" className="on-light py-20 md:py-28" aria-labelledby="services-h">
          <div className="shell">
            <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <Eyebrow>Services — parking lots, driveways, garages, warehouses</Eyebrow>
                <h2 id="services-h" className="h-sec mt-6">
                  Everything on the pavement. One crew.
                </h2>
              </div>
              <p className="max-w-[44ch] self-end leading-relaxed text-[#4a4a4a] lg:col-span-4">
                New layout, restriping, sealcoating, and the compliance markings in between —
                anywhere in Florida, in one mobilization where the job allows.
              </p>
            </div>

            <ol className="mt-14 grid border-t-2 border-asphalt md:grid-cols-2 md:gap-x-10 xl:gap-x-16">
              {services.map((s, i) => (
                <li
                  key={s.name}
                  data-reveal
                  style={delay((i % 2) * 80)}
                  className="group relative grid grid-cols-[3rem_1fr] gap-x-3 border-b border-line py-7 md:py-9"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-px left-0 h-[3px] w-0 bg-traffic transition-[width] duration-500 group-hover:w-full"
                  />
                  <span className="font-heading pt-1 text-xl font-bold text-steel">{n2(i)}</span>
                  <div>
                    <h3 className="h-item text-3xl md:text-4xl">{s.name}</h3>
                    <p className="mt-3 max-w-[50ch] leading-relaxed text-[#4a4a4a]">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────── 04 WORK TYPES ───────────── */}
        <section id="work" className="on-light pb-20 md:pb-28" aria-labelledby="work-h">
          <div className="shell">
            <div className="grid items-end gap-x-10 gap-y-10 lg:grid-cols-12">
              <figure className="lg:col-span-7" data-reveal="wipe">
                <Photo
                  name="warehouse-striping"
                  alt="Warehouse interior with freshly painted yellow and red safety and traffic striping on the concrete floor"
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="photo-zoom aspect-[3/2]"
                />
                <WorkCaption
                  n="A"
                  title="Warehouses & industrial"
                  body="Safety walkways, dock lanes, and traffic lines that survive forklift traffic."
                />
              </figure>
              <div className="lg:col-span-5 lg:pb-24 lg:pl-6">
                <Eyebrow>The work</Eyebrow>
                <h2 id="work-h" className="h-sec mt-6">
                  Lines that pass inspection.
                </h2>
                <p className="mt-6 max-w-[44ch] leading-relaxed text-[#4a4a4a]">
                  Retail lots, warehouse floors, accessible stalls. Different surfaces, same
                  standard: laid out to plan, checked against code before paint goes down.
                </p>
                <p className="mt-6 max-w-[44ch] border-l-[3px] border-asphalt pl-4 text-sm leading-relaxed text-steel">
                  Photos here are illustrative examples of the types of work. Every Razworx job
                  includes before/after photos of your actual property on completion.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-x-10 gap-y-10 md:mt-16 lg:grid-cols-12">
              <figure className="lg:col-span-4 lg:col-start-2" data-reveal="wipe">
                <Photo
                  name="ada-stall"
                  alt="Freshly painted blue ADA accessible parking stalls with wheelchair symbols and striped access aisles"
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  className="photo-zoom aspect-[4/5] max-lg:aspect-[3/2]"
                  imgClassName="object-[30%_center]"
                />
                <WorkCaption
                  n="B"
                  title="ADA & compliance"
                  body="Accessible stalls and aisles laid out to code — the details inspectors check."
                />
              </figure>
              <figure className="lg:col-span-7 lg:mt-24" data-reveal="wipe" style={delay(120)}>
                <Photo
                  name="aerial-retail-lot"
                  alt="Aerial view of a newly striped retail parking lot with directional arrows, crosswalks, and yellow fire-lane hatching"
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="photo-zoom aspect-[16/9]"
                />
                <WorkCaption
                  n="C"
                  title="Retail & commercial lots"
                  body="Full layout, arrows, crosswalks, and fire lanes in one mobilization."
                />
              </figure>
            </div>
          </div>
        </section>

        {/* ───────────── 05 TWO LANES ───────────── */}
        <section
          id="contractors"
          className="on-dark bg-asphalt py-20 text-concrete md:py-28"
          aria-labelledby="lanes-h"
        >
          <div className="shell">
            <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <Eyebrow>Who we work for</Eyebrow>
                <h2 id="lanes-h" className="h-sec mt-6">
                  Built for the people who hire striping.
                </h2>
              </div>
              <p className="flex items-center gap-4 self-end text-steel-light lg:col-span-4 lg:justify-end">
                Pick your lane <Arrow className="rotate-90 text-traffic" />
              </p>
            </div>
            <div className="mt-12">
              <Lanes />
            </div>
          </div>
        </section>

        {/* ───────────── 06 WHAT'S INCLUDED ───────────── */}
        <section id="scope" className="on-light py-20 md:py-28" aria-labelledby="included-h">
          <div className="shell grid gap-x-10 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>The scope sheet</Eyebrow>
              <h2 id="included-h" className="h-sec mt-6">
                Everything included. Nothing vague.
              </h2>
              <p className="mt-6 max-w-[46ch] leading-relaxed text-[#4a4a4a]">
                Most striping quotes are a single number on a page. Ours is a complete package, so
                you know exactly what you&apos;re getting before a single line goes down.
              </p>

              <div className="on-dark mt-10 flex bg-asphalt text-concrete" data-reveal>
                <div className="hatch w-5 flex-none" aria-hidden="true" />
                <div className="p-6 md:p-8">
                  <p className="meta text-traffic">Guarantee</p>
                  <h3 className="h-item mt-3 text-3xl md:text-4xl">The Stripe-It-Right Guarantee</h3>
                  <p className="mt-4 leading-relaxed text-concrete/80">
                    If any line, stall, or stencil isn&apos;t laid out to the agreed plan and code,
                    we come back and fix it free. You don&apos;t pay for our mistakes — ever.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="flex items-center justify-between border-b-2 border-asphalt pb-3">
                <span className="meta">Line item</span>
                <span className="meta">Status</span>
              </div>
              <ul>
                {included.map(([t, d, status], i) => {
                  const last = i === included.length - 1;
                  return (
                    <li
                      key={t}
                      className={`flex items-center justify-between gap-6 border-b border-line ${last ? "border-b-2 border-asphalt py-7" : "py-5"}`}
                    >
                      <div>
                        <p className={last ? "h-item text-3xl" : "font-bold"}>{t}</p>
                        <p className="mt-1 text-sm text-steel">{d}</p>
                      </div>
                      {last ? (
                        <span className="display text-6xl">{status}</span>
                      ) : (
                        <span
                          className={`meta flex flex-none items-center gap-2.5 ${status === "Available" ? "text-steel" : ""}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`size-2.5 ${status === "Available" ? "border-2 border-steel" : "bg-asphalt"}`}
                          />
                          {status}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
              <a href="#estimate" className="cta mt-8 w-full sm:w-auto">
                Start with a free audit <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* ───────────── 07 PROCESS ───────────── */}
        <section
          id="process"
          className="on-dark overflow-hidden bg-asphalt py-20 text-concrete md:py-28"
          aria-labelledby="process-h"
        >
          <div className="shell">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="process-h" className="h-sec mt-6 max-w-[14ch]">
              First call to open lot in four steps.
            </h2>

            <div className="relative mt-14 md:mt-20">
              <div
                aria-hidden="true"
                className="centerline paint-x absolute top-0 right-0 left-0 hidden h-1.5 lg:block"
              />
              <div
                aria-hidden="true"
                className="centerline-v absolute top-0 bottom-0 left-0 w-1.5 lg:hidden"
              />
              <ol className="grid gap-y-12 max-lg:pl-8 lg:grid-cols-4 lg:gap-x-8 lg:pt-12">
                {steps.map((s, i) => (
                  <li key={s.name} data-reveal style={delay(i * 90)}>
                    <span className="display block text-[clamp(5rem,9vw,8.5rem)] text-concrete">
                      {i + 1}
                    </span>
                    <h3 className="h-item mt-4 text-3xl">{s.name}</h3>
                    <p className="mt-3 max-w-[36ch] leading-relaxed text-steel-light">{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ───────────── 08 SERVICE AREA ───────────── */}
        <section id="area" className="on-light py-20 md:py-28" aria-labelledby="area-h">
          <div className="shell grid gap-x-10 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>Service area</Eyebrow>
              <h2 id="area-h" className="h-sec mt-6">
                Based in St. Pete. Working all of Florida.
              </h2>
              <p className="mt-6 max-w-[46ch] leading-relaxed text-[#4a4a4a]">
                Headquartered in St. Petersburg (Pinellas County, 727), Razworx travels statewide
                for contractor and portfolio work — Tampa Bay to Orlando, Jacksonville, South
                Florida, and the Panhandle. If the job is in Florida, we can stripe it.
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="flex items-center justify-between gap-4 bg-asphalt px-5 py-5 text-concrete">
                <p className="h-item text-3xl md:text-4xl">St. Petersburg</p>
                <p className="meta flex items-center gap-3">
                  <span aria-hidden="true" className="h-1.5 w-4 bg-traffic" />
                  Home base
                </p>
              </div>
              <p className="border-b border-line bg-secondary px-5 py-4 text-sm leading-relaxed">
                <span className="meta mr-3 text-steel">Tampa Bay</span>
                {tampaBayCities.join(" · ")}
              </p>
              <ul>
                {areas.map((a, i) => (
                  <li
                    key={a}
                    className="flex items-baseline gap-5 border-b border-line px-5 py-4"
                  >
                    <span className="meta w-6 flex-none text-steel">{n2(i)}</span>
                    <span className="h-item text-2xl md:text-3xl">{a}</span>
                  </li>
                ))}
              </ul>
              <p className="meta mt-5 px-5 text-steel">Statewide for GC &amp; portfolio jobs</p>
            </div>
          </div>
        </section>

        {/* ───────────── 09 FAQ ───────────── */}
        <section id="faq" className="on-light pb-20 md:pb-28" aria-labelledby="faq-h">
          <div className="shell grid gap-x-10 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Eyebrow>Straight answers</Eyebrow>
                <h2 id="faq-h" className="h-sec mt-6">
                  Asked before the first bid.
                </h2>
                <p className="mt-6 max-w-[38ch] leading-relaxed text-[#4a4a4a]">
                  Something we didn&apos;t cover? Call Rasam directly at{" "}
                  <a href={site.phoneHref} className="font-bold whitespace-nowrap underline decoration-traffic decoration-[3px] underline-offset-4">
                    {site.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <Faq />
            </div>
          </div>
        </section>

        {/* ───────────── 10 ESTIMATE ───────────── */}
        <section
          id="estimate"
          className="on-dark bg-asphalt text-concrete"
          aria-labelledby="estimate-h"
        >
          <div className="hatch h-4" aria-hidden="true" />
          <div className="shell grid gap-x-10 gap-y-12 py-20 md:py-28 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Eyebrow>Free audit · 24-hour quote · Night &amp; weekend crews</Eyebrow>
                <h2 id="estimate-h" className="h-sec mt-6">
                  Request an estimate. Or send the bid invite.
                </h2>
                <p className="mt-6 max-w-[44ch] leading-relaxed text-steel-light">
                  Tell us about the lot — sixty seconds is enough. You&apos;ll get a written,
                  line-item quote back within one business day, with every ADA and fire-lane issue
                  flagged before paint.
                </p>

                <dl className="mt-10 border-t border-line-inv">
                  <div className="flex items-baseline justify-between gap-6 border-b border-line-inv py-4">
                    <dt className="meta text-steel-light">Call</dt>
                    <dd>
                      <a href={site.phoneHref} className="display text-4xl hover:text-traffic md:text-5xl">
                        {site.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-6 border-b border-line-inv py-4">
                    <dt className="meta text-steel-light">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${site.email}`}
                        className="font-bold break-all underline decoration-traffic decoration-2 underline-offset-4 hover:text-traffic"
                      >
                        {site.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-6 border-b border-line-inv py-4">
                    <dt className="meta text-steel-light">Owner / operator</dt>
                    <dd className="font-bold">{site.owner}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-6 border-b border-line-inv py-4">
                    <dt className="meta text-steel-light">Insurance</dt>
                    <dd className="font-bold">$5M — COI on request</dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <EstimateForm />
            </div>
          </div>
        </section>
      </main>

      {/* ───────────── FOOTER ───────────── */}
      <footer className="on-dark border-t border-line-inv bg-asphalt pb-24 text-concrete lg:pb-0">
        <div className="shell grid gap-x-10 gap-y-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-[48ch] text-sm leading-relaxed text-steel-light">
              Specialist striping &amp; sealcoating subcontractor to licensed general contractors
              and paving contractors. Based in St. Petersburg, serving all of Florida.
            </p>
          </div>
          <div className="lg:col-span-3 lg:col-start-7">
            <p className="meta text-steel-light">Contact</p>
            <address className="mt-4 text-sm font-semibold not-italic">
              {site.name}
              <br />
              <span className="font-normal text-steel-light">St. Petersburg, FL · Tampa Bay</span>
            </address>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              <li>
                <a href={site.phoneHref} className="hover:text-traffic">{site.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="break-all hover:text-traffic">{site.email}</a>
              </li>
              <li className="font-normal text-steel-light">Owner/Operator: {site.owner}</li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <p className="meta text-steel-light">Services</p>
            <p className="mt-4 text-sm leading-relaxed text-steel-light">
              Parking lot striping · New layout · Sealcoating · ADA compliance · Restriping · Fire
              lanes · Crosswalks · Warehouse striping
            </p>
          </div>
        </div>
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-inv py-5">
            <p className="meta text-[0.68rem] text-steel-light">
              © {new Date().getFullYear()} {site.name}
            </p>
            <a href="#top" className="meta flex items-center gap-3 text-[0.68rem] hover:text-traffic">
              Back to top <Arrow className="-rotate-90" />
            </a>
          </div>
        </div>
      </footer>

      <StickyCta />
    </>
  );
}

function WorkCaption({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <figcaption className="mt-4 grid grid-cols-[2.5rem_1fr] gap-x-2 border-t border-asphalt pt-4">
      <span className="font-heading text-xl font-bold text-steel">{n}</span>
      <span>
        <span className="h-item block text-2xl">{title}</span>
        <span className="mt-1.5 block max-w-[48ch] text-sm leading-relaxed text-[#4a4a4a]">{body}</span>
      </span>
    </figcaption>
  );
}
