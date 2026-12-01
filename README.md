# Razworx Striping — landing page

Marketing site for Razworx Striping, a parking lot striping and sealcoating
subcontractor based in St. Petersburg, FL.

Next.js (App Router, static export) · Tailwind CSS v4 · shadcn/ui.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to ./out
```

`./out` is plain HTML/CSS/JS and can be hosted on any static host.
Canonical, Open Graph and sitemap URLs use `https://tampabaystriping.com`
(`siteUrl` in `lib/site.ts`); override with `NEXT_PUBLIC_SITE_URL` if needed.

## Where things live

- `lib/site.ts` — all company facts and copy (phone, email, services, FAQ…).
  Edit here; do not add claims that are not verified.
- `app/page.tsx` — page sections, in order.
- `components/site/` — header, lanes (tabs), FAQ, estimate form, sticky CTA.
- `app/globals.css` — brand tokens and pavement-marking motifs.
- `public/images/` — responsive WebP photo set.

## Notes

- The estimate form has no backend. It builds the request in the browser and
  hands it to the visitor's email client (plus copy / download).
- Photos are illustrative and labelled as such on the page. Replace with real
  project photos in `public/images/` and update `PHOTOS` in
  `components/site/primitives.tsx`.
