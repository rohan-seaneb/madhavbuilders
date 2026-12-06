# Madhav Builders — Website

Static website for **Madhav Builders**, real estate developers in Anand & Vadodara, built with [Astro](https://astro.build) + Tailwind CSS.

## Run locally

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into ./dist
npm run preview    # preview the production build
```

## Where to edit content

| What | File |
| --- | --- |
| Phone, email, address, social links, team, testimonials, home FAQ | `src/data/site.ts` |
| Projects (text, stats, amenities, specs, plans, payment terms, FAQs, RERA) | `src/data/projects.ts` |
| Local SEO landing pages (`/property-in-anand/`, `/property-in-vadodara/`) | `src/data/landings.ts` |
| Images (auto-optimised to WebP + responsive sizes) | `src/assets/images/`, `src/assets/brand/` |

## Pages

`/`, `/projects/`, `/projects/madhav-villa/`, `/projects/madhav-upvan/`, `/projects/madhav-arcade/`, `/projects/muktidham-apartments/`, `/about/`, `/contact/`, `/property-in-anand/`, `/property-in-vadodara/`, `/privacy-policy/`, `404`.

Old URLs (`/our-projects`, `/madhav-villa`, `/about-us`, `/contactus`, `/privacy`) redirect to the new pages.

## SEO

- Unique title, description, canonical, Open Graph & Twitter tags per page
- JSON-LD: `HomeAndConstructionBusiness`/`RealEstateAgent` (LocalBusiness), `WebSite`, `BreadcrumbList`, `FAQPage`, `ItemList`, and per-project `GatedResidenceCommunity` / `ApartmentComplex` / `ShoppingCenter`
- `sitemap-index.xml` (auto), `robots.txt`, web manifest, geo meta tags
- Local keyword landing pages for Anand and Vadodara

## Enquiries

There is no form: `src/components/ContactPanel.astro` offers a pre-filled **WhatsApp** chat and **tap-to-call** numbers (project sales numbers first, then the team from `src/data/site.ts`).

## Deploy to GitHub Pages

Every push to `main` is built and deployed by `.github/workflows/deploy.yml` (Pages source: **GitHub Actions**).

Live preview: **https://rohan-seaneb.github.io/madhavbuilders/** — marked `noindex` so it doesn't compete with the current live site in Google.

### Switching to www.madhavbuilders.com

1. In the domain's DNS, add a `CNAME` record: `www` → `rohan-seaneb.github.io`.
2. In `deploy.yml`, set `SITE: https://www.madhavbuilders.com`, `BASE: /` and delete the `PUBLIC_NOINDEX` line.
3. Add `public/CNAME` containing `www.madhavbuilders.com`, push, then in **Settings → Pages** enter the custom domain and tick **Enforce HTTPS**.

## Brochures

Optimised PDF brochures live in `public/brochures/` (≈2 MB each). To replace one, drop a new PDF in with the same file name and update its `size` in `src/data/projects.ts`.

## Accessibility (WCAG 2.2 AA)

- Colour tokens in `src/styles/global.css` are chosen for ≥ 4.5:1 text contrast; keep using `text-ink`, `text-ink-soft`, `text-stone`, `text-gold-800` on light backgrounds and `text-gold-300` / `text-white/80+` on dark.
- Visible focus ring on every interactive element; the in-page project nav uses `scroll-padding` so focused items are never hidden.
- Touch targets ≥ 44px, labelled form fields with inline error messages, skip link, landmarks, reduced-motion support.
- Audit with axe-core: `node_modules/axe-core` is installed as a dev dependency.
