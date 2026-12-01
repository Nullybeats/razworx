// Single source of truth for company facts. Everything here comes from the
// company's existing site — do not add claims that aren't verified.

// Production origin. Override per-deploy with NEXT_PUBLIC_SITE_URL.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tampabaystriping.com"
).replace(/\/$/, "");

// PostHog project token. Public by design (it ships in the browser bundle).
export const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "phc_u68mGy52zJkQKE7hFP9yik9aHK5W7ahc3wSZbzkzqvYd";

// Web3Forms access key: delivers estimate requests to the owner's inbox.
// Public by design. While empty, the form falls back to "email it yourself".
export const formAccessKey = process.env.NEXT_PUBLIC_FORM_KEY ?? "";

export const site = {
  name: "Razworx Striping",
  short: "Razworx",
  owner: "Rasam Mohammadian",
  phoneDisplay: "727-403-0968",
  phoneHref: "tel:+17274030968",
  phoneE164: "+1-727-403-0968",
  email: "Rasam.moh@gmail.com",
  city: "St. Petersburg",
  region: "FL",
  tagline: "Parking lot striping & sealcoating subcontractor",
} as const;

// St. Petersburg city centre — the business publishes a city, not a street address.
export const geo = { lat: 27.7676, lng: -82.6403 } as const;

// Cities inside the Tampa Bay / Pinellas and Sarasota / Bradenton service regions.
export const tampaBayCities = [
  "St. Petersburg",
  "Tampa",
  "Clearwater",
  "Largo",
  "Pinellas Park",
  "Brandon",
  "Bradenton",
  "Sarasota",
] as const;

export const nav = [
  { href: "#services", label: "Services" },
  { href: "#contractors", label: "For Contractors" },
  { href: "#process", label: "Process" },
  { href: "#area", label: "Service Area" },
  { href: "#faq", label: "FAQ" },
] as const;

export const facts = [
  { big: "24 HR", label: "Written quote turnaround" },
  { big: "Nights", label: "& weekends — your lot stays open" },
  { big: "ADA + Fire", label: "Layout checked before paint" },
  { big: "$5M", label: "Insured — COI on request" },
] as const;

export const contracts = [
  {
    name: "Aldi Conversion Stores",
    sector: "Retail · Conversions",
    body: "New layouts, stalls, ADA spaces, and traffic markings for converted retail locations.",
  },
  {
    name: "Winn-Dixie Stores",
    sector: "Grocery · Retail",
    body: "High-traffic grocery lots striped off-hours so the stores never close.",
  },
  {
    name: "Public Schools",
    sector: "Education · Public",
    body: "School lots, bus loops, crosswalks, and ADA compliance work — done to inspection standard.",
  },
  {
    name: "Public Roadways",
    sector: "Municipal · Roadways",
    body: "Roadway and public-sector markings with the precision, durability, and compliance public jobs demand.",
  },
] as const;

// General and paving contractors Razworx works with, as supplied by the owner.
export const contractors = [
  "Yellow Dawg",
  "QGS Development",
  "Doganiero Construction",
  "Diggin Deep Construction",
  "All County",
  "Ajax Paving",
  "Cohen Construction",
  "Ed Taylor Construction",
] as const;

export const services = [
  {
    name: "New Layout Striping",
    body: "Ground-up layout for new paving and sealcoated lots. Stall counts maximized to code, traffic flow designed in — not guessed.",
  },
  {
    name: "Restriping & Refresh",
    body: "Crisp lines over faded ones, matched to your existing layout or re-designed where the old plan wasted space or created conflicts.",
  },
  {
    name: "ADA Compliance",
    body: "Accessible stalls, van-accessible spaces, access aisles, and signage placement laid out to federal and Florida requirements.",
  },
  {
    name: "Fire Lanes & No-Parking",
    body: "Red curb, yellow hatching, and FIRE LANE stencils that keep emergency access clear and inspectors satisfied.",
  },
  {
    name: "Crosswalks & Stop Bars",
    body: "Pedestrian routes, stop bars, directional arrows, and speed-bump marking that move people and cars safely through the lot.",
  },
  {
    name: "Stencils & Numbering",
    body: "Reserved, numbered, tenant, visitor, loading, EV, and curbside-pickup stencils — the details tenants actually notice.",
  },
  {
    name: "Sealcoating",
    body: "Full-lot sealcoating that protects asphalt from Florida sun, rain, and oil. Bundle sealcoat and stripe in one mobilization and save a second shutdown.",
  },
  {
    name: "Warehouse & Garage",
    body: "Interior safety lines, pedestrian walkways, dock numbering, and parking-garage striping built for heavy daily traffic.",
  },
] as const;

export const lanes = {
  gc: {
    tab: "GCs & Paving Contractors",
    title: "Your striping sub. On your schedule, off your worry list.",
    lede: "You won the paving or site job. Striping is the last 5% that decides whether the owner signs off happy. We make it the easiest line item on your punch list.",
    cta: "Send a set of plans",
    points: [
      ["Bid support in 24 hours", "Send the site plan or address and get a number you can plug into your bid."],
      ["A true subcontractor", "Razworx is a specialist striping and sealcoating crew, not a licensed contractor. We work under your license, so you keep control and credit."],
      ["Night & weekend crews", "We stripe after your paving cures and before your deadline."],
      ["$5M insured, COI on request", "The paperwork your risk team needs, sent fast, no chasing."],
      ["Equipment owned in-house", "Striping machines and sealcoating rigs are ours — no rental delays, no waiting on someone else to mobilize."],
      ["Photo proof of completion", "Send it straight to the owner with your invoice."],
      ["Work comes back your way", "When property owners call us for full-lot work, we bring in contractor partners."],
    ],
  },
  pm: {
    tab: "Property Managers & Owners",
    title: "One call. Your whole portfolio, handled.",
    lede: "Retail centers, office parks, apartments, churches, schools, HOAs, warehouses — if people park there, we stripe it, and we work around your tenants' hours.",
    cta: "Book a free lot audit",
    points: [
      ["Free lot audit", "We walk the property and flag ADA, fire-lane, and safety issues before you spend a dollar."],
      ["Zero business interruption", "Nights, Sundays, and phased sections for 24/7 properties."],
      ["One vendor for every property", "Consistent pricing and scheduling across your portfolio."],
      ["Before / after photos", "Proof you can forward to ownership in your next report."],
      ["Restripe reminders", "We tell you when Florida sun is about to make your lines a liability again."],
      ["Beyond striping", "When a job grows into paving, we bring in trusted local contractor partners and coordinate the sequence."],
    ],
  },
} as const;

export const included = [
  ["On-site lot audit & layout plan", "Stall count, traffic flow, problem spots mapped", "Included"],
  ["ADA & fire-lane compliance check", "Issues flagged in writing before paint", "Included"],
  ["Written quote within 24 hours", "Line-item pricing — no allowances, no surprises", "Included"],
  ["Night / weekend scheduling", "Tenants and customers never see a closed lot", "Included"],
  ["Premium traffic paint, to spec", "Applied at proper thickness for Florida sun and rain", "Included"],
  ["Before / after photo proof", "Ready to forward to owners, GCs, and asset managers", "Included"],
  ["Sealcoat + stripe bundling", "One crew, one shutdown, one invoice line for your bid", "Available"],
  ["Your cost to start", "The audit and the quote", "$0"],
] as const;

export const steps = [
  {
    name: "Send the lot",
    body: "Address, site plan, or photos — whatever you have. Sixty seconds with the request form is enough to start.",
  },
  {
    name: "Quote in 24 hours",
    body: "A line-item written quote with the layout plan and every compliance issue flagged. No allowances, no surprises later.",
  },
  {
    name: "We stripe off-hours",
    body: "Night, weekend, or phased — the crew works when your lot is empty, and barriers come down before you open.",
  },
  {
    name: "Walk it & prove it",
    body: "Final walkthrough plus before/after photos for your files, your owner, or your GC's closeout package.",
  },
] as const;

export const areas = [
  "Tampa Bay / Pinellas",
  "Sarasota / Bradenton",
  "Orlando / Central FL",
  "Fort Myers / Naples",
  "Miami / Fort Lauderdale / West Palm",
  "Daytona / Space Coast",
  "Gainesville / Ocala",
  "Jacksonville / North FL",
  "Panhandle",
] as const;

export const faqs = [
  {
    q: "Are you a licensed contractor?",
    a: "No — and we won't pretend otherwise. Razworx Striping is a specialist striping and sealcoating subcontractor. Owner/operator Rasam Mohammadian and his crew work under licensed general and paving contractors on their projects. GCs hire us for exactly that reason: deep specialization, fast turnaround, and night/weekend reliability without adding a generalist crew to payroll. Razworx carries a $5 million insurance policy (COI available on request) and owns all of its striping and sealcoating equipment.",
  },
  {
    q: "I'm a GC — how fast can you turn around a bid number?",
    a: "Send the site plan or the address and you'll have a plug-in number within 24 hours. Razworx works strictly as your subcontractor — under your license — carries a $5M insurance policy (COI on request), owns all its striping and sealcoating equipment, and works nights and weekends to hit paving and turnover schedules.",
  },
  {
    q: "Who does commercial parking lot striping in Tampa Bay?",
    a: "Razworx Striping is a parking lot striping and sealcoating subcontractor based in St. Petersburg. It serves Tampa Bay — St. Petersburg, Tampa, Clearwater, Largo, Pinellas Park, Brandon, Bradenton, and Sarasota — and travels statewide across Florida for contractor and portfolio work. Call 727-403-0968 or send the address for a written, line-item quote within 24 hours.",
  },
  {
    q: "What does it cost to get started?",
    a: "$0. The on-site lot audit, the ADA and fire-lane compliance check, and the written line-item quote are all free. You only pay for the work you approve.",
  },
  {
    q: "Can you stripe my lot without closing it?",
    a: "Yes. Razworx crews stripe at night and on weekends so the lot is open during business hours. Larger and 24/7 properties are phased by section so part of the lot is always available.",
  },
  {
    q: "What is the Stripe-It-Right Guarantee?",
    a: "If any line, stall, or stencil isn't laid out to the agreed plan and code, Razworx comes back and fixes it free. You don't pay for our mistakes.",
  },
  {
    q: "Are you insured?",
    a: "Yes. Razworx Striping carries a $5 million insurance policy, and a certificate of insurance (COI) is available on request.",
  },
  {
    q: "How much does parking lot striping cost in Florida?",
    a: "It depends on stall count, whether it's a restripe or a brand-new layout, and how much ADA, fire-lane, and stencil work is involved. That's why our quotes are line-item: you see the price per element, approve only what you need, and never pay for an “allowance.” Send the address and you'll have real numbers within 24 hours — free.",
  },
  {
    q: "How long does a striping job take?",
    a: "Most commercial lots are striped in a single night or weekend shift. Larger properties are phased by section so part of the lot is always open. Paint is typically ready for traffic within about 30–60 minutes of application, depending on conditions.",
  },
  {
    q: "How long will the paint last in Florida?",
    a: "Florida sun, rain, and traffic are hard on paint. On a busy commercial lot, plan on restriping roughly every 18–24 months to stay bright and compliant; lower-traffic properties go longer. We note your last stripe date and remind you before fading becomes a liability.",
  },
  {
    q: "What are the ADA requirements for my lot?",
    a: "The number of required accessible stalls scales with your total stall count, and at least one in every six accessible spaces must be van-accessible, with a marked access aisle. Fire lanes and accessible routes have their own rules. Every audit we do includes a compliance check, flagged in writing, at no charge.",
  },
  {
    q: "Do you work directly with property owners?",
    a: "Yes — and when a job grows beyond striping into paving or sealcoating, we bring in trusted local contractor partners and coordinate the whole sequence, so you make one call instead of five.",
  },
] as const;
