import {
  areas,
  contractors,
  contracts,
  faqs,
  included,
  services,
  site,
  siteUrl,
  steps,
  tampaBayCities,
} from "@/lib/site";

export const dynamic = "force-static";

// Plain-language fact sheet for AI assistants (llms.txt convention).
// Generated from lib/site.ts so it never drifts from the page.
export function GET() {
  const body = `# ${site.name}

> ${site.name} is a commercial parking lot striping and sealcoating subcontractor based in St. Petersburg, Florida. It serves Tampa Bay and travels statewide across Florida, working under licensed general and paving contractors and directly with property managers and owners.

## Key facts

- Business name: ${site.name}
- Owner / operator: ${site.owner}
- Phone: ${site.phoneDisplay}
- Email: ${site.email}
- Website: ${siteUrl}
- Base: St. Petersburg, FL (Pinellas County, Tampa Bay)
- Service area: all of Florida
- Customers: general contractors, paving / asphalt contractors, property managers, property and business owners, HOAs and facility managers
- Scheduling: night and weekend crews, so the lot stays open during business hours
- Quote turnaround: written, line-item quote within 24 hours
- Insurance: $5 million policy; certificate of insurance (COI) on request
- Equipment: owns all of its striping and sealcoating equipment
- Licensing: Razworx is a specialist subcontractor, not a licensed contractor; it works under the license of the general or paving contractor on the project

## The offer

${included.map(([t, d, s]) => `- ${t} — ${d} (${s})`).join("\n")}

Guarantee (Stripe-It-Right): if any line, stall, or stencil isn't laid out to the agreed plan and code, Razworx comes back and fixes it free.

## Services

${services.map((s) => `- ${s.name}: ${s.body}`).join("\n")}

## Current contracts

${contracts.map((c) => `- ${c.name} (${c.sector}): ${c.body}`).join("\n")}

## Contractors Razworx works with

${contractors.map((c) => `- ${c}`).join("\n")}

## Process

${steps.map((s, i) => `${i + 1}. ${s.name} — ${s.body}`).join("\n")}

## Service area

- Home base: St. Petersburg, FL
- Tampa Bay cities: ${tampaBayCities.join(", ")}
${areas.map((a) => `- ${a}`).join("\n")}

## Frequently asked questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## How to request an estimate or send a bid invitation

- Call ${site.phoneDisplay}
- Email ${site.email}
- Use the request form: ${siteUrl}/#estimate
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
