# Samana Real Estate Hub

Independent local SEO guide, lead-generation site and featured-partner directory for **Samaná province, Dominican Republic**. It is built around location and service authority (localidades + categorías de Google + mapas), practical guides, and a bilingual English / Spanish funnel that captures property enquiries for local agencies.

**261 static pages (English + Spanish):** 70 location × category money pages per language, 7 location guides per language, 10 category guides per language, 12 long-form articles per language, 6 property-type buyer guides per language plus hub, 8 Las Terrenas neighbourhood guides per language plus hub, 2 rental guides per language plus hub, home/guides/lead/hub pages, 1 featured partner profile (FF Real Estate) per language, legal pages and a 404. Non-paying business profiles are hidden from the public build.

## Stack

- **Astro 7.4.7** — static site generation
- **TypeScript 5.9** — typed data and components
- **Tailwind CSS 4.3** — styling
- **Leaflet 1.9 + OpenStreetMap** — free maps, no Google Maps API key
- **Sharp** — logo, favicon and Open Graph image generation
- **Pexels API** — optional hero-image download script

## Design system

The visual language lives in `src/styles/global.css`:

- **Palette:** warm sand paper (`#F3EEE4`), ivory surfaces, deep coastal teal (`#0E4B52`), slate ink (`#15262E`) and brass accent (`#B0884B`).
- **Typography:** `Fraunces` for editorial display headings and `Manrope` for interface and body copy.
- **Utilities:** `container-x`, `section-y`, `btn-*`, `eyebrow`, `field`, `chip`, `card`, `faq-list` and `prose-content`.
- **Shared components:** `HeroImage`, `SectionHeading`, `StatLedger`, `FaqSection`, `CtaBanner`, `LocationCard`, `ListingCard`, `LeadForm`, `PeninsulaMap` and `CategoryIcon` in `src/components/shared/`.
- **Page templates:** `src/components/pages/` contains the localized page views reused by English and `/es/` route files (thin wrappers).

All page templates consume these tokens and components so hub pages, money pages, profiles and legal pages stay visually consistent.

## Requirements

- **Node.js >= 22.23.4** (required by Astro 7)
- npm 10+

The exact version is pinned in `.nvmrc` and `.node-version`:

```bash
nvm install 22.23.4
nvm use
```

If you see `Node.js v22.22.2 is not supported by Astro`, your shell is using an older Node install. Run `nvm use` inside the project folder, or `nvm install 22.23.4 && nvm use 22.23.4`.

As a safety net, `dev`, `build`, `preview` and `check` run `scripts/ensure-node.mjs` first. If the current shell is on an older nvm-managed Node, the guard automatically re-runs the command with the newest compatible nvm version. If no compatible version is installed, it prints the exact `nvm` commands to run.

## Quick start

```bash
nvm use
npm install
cp .env.example .env     # optional: set SITE_URL and PEXEL_API
npm run dev              # http://localhost:4321
```

Production build:

```bash
npm run check            # astro check (TypeScript + Astro diagnostics)
npm run build            # static output in dist/
npm run preview          # preview the production build locally
```

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `SITE_URL` | No | Canonical production URL used for canonical tags, Open Graph, `robots.txt` and sitemaps. Defaults to `https://samanarealestatehub.com`. No trailing slash. |
| `PEXEL_API` | No | Pexels API key, only needed for `npm run images`. |
| `PUBLIC_LEAD_ENDPOINT` | No | Optional CRM / webhook URL. Lead forms POST JSON here. If empty, forms fall back to opening the visitor's mail client addressed to `PUBLIC_LEAD_EMAIL`. |
| `PUBLIC_LEAD_EMAIL` | No | Project inbox for lead fallback and contact links. Defaults to `hello@samanarealestatehub.com`. |

`SITE_URL` is read by `astro.config.mjs` (with `dotenv`) and exposed to the app as `import.meta.env.SITE`.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Astro dev server. |
| `npm run build` | Generate the static site in `dist/`. |
| `npm run preview` | Preview the built site locally. |
| `npm run check` | Run `astro check` (TypeScript and Astro diagnostics). |
| `npm run listings` | Regenerate `src/data/listings.ts` from `listings-listings.csv`. |
| `npm run images` | Download hero images from Pexels into `public/images/`. |
| `npm run og` | Regenerate `logo.png`, `apple-touch-icon.png` and `public/og/default.jpg` with Sharp. |

## Site structure

All routes exist in English at the root and in Spanish under `/es/` with **native paths and translated slugs** for SEO: e.g. `/es/ubicaciones/`, `/es/ubicaciones/las-terrenas/agencia-inmobiliaria/`, `/es/propiedades/villas-en-venta-las-terrenas/`, `/es/barrios/playa-coson/`, `/es/alquileres/alquileres-largo-plazo-las-terrenas/`, `/es/categorias/agencia-inmobiliaria/`, `/es/guias/guia-comprar-propiedad-en-samana/`, `/es/agencias/`, `/es/contacto/`, `/es/sobre-nosotros/`, `/es/privacidad/`, `/es/terminos/` and `/es/mapa-del-sitio/`. Slug mappings live in `src/i18n/config.ts`; `hreflang` (`en`, `es`, `x-default`) and canonical URLs are generated automatically.

| Route | Description |
|---|---|
| `/` | Lead-generation home: conversion hero with intent picker that preselects the lead form, stats, area cards, interactive peninsula map, categories, featured partners, lead form, guides and FAQs. |
| `/locations/` and `/locations/[location]/` | Area hub and 7 location guides with map, GeoJSON boundaries, partner map pins, price guidance, buyer tips and FAQs. |
| `/locations/[location]/[category]/` | 70 money pages per language targeting `[category] in [location]` searches, with compact lead form, partner listings and local content. |
| `/properties/` and `/properties/[slug]/` | Buyer hub (`/es/propiedades/`) and 6 property-type guides per language: villas, apartments/condos, houses, beachfront, land and commercial property. Each includes indicative 2026 price bands, buying checklist, FAQs, featured agency, lead form, related guides and internal links. |
| `/neighborhoods/` and `/neighborhoods/[slug]/` | Neighbourhood hub (`/es/barrios/`) and 8 area guides per language for Las Terrenas and the airport corridor: Playa Bonita, Punta Popy, Cosón, Las Ballenas, El Portillo, La Ceiba, Los Puentes and El Catey. |
| `/rentals/` and `/rentals/[slug]/` | Rental hub (`/es/alquileres/`) and 2 guides per language: long-term rentals in Las Terrenas and rental management, with indicative monthly rents/fees and intent-specific lead forms (`rent` / `manage`). |
| `/categories/` and `/categories/[category]/` | Service hub and 10 category guides mapped to Google Business Profile categories. |
| `/listings/` and `/listings/[listing]/` | Featured partner directory and profiles — **only active paying partners** are generated and linked. Includes direct contact CTAs, partner enquiry form, real Google reviews, gallery lightbox and “who it suits / what to confirm” blocks. |
| `/guides/` and `/guides/[slug]/` | Content hub and 12 long-form articles per language (buying, areas, foreign ownership, costs, management, selling, living, safety, cost of living, moving & retiring, Samaná vs Punta Cana, Confotur & property taxes) with Article + FAQ JSON-LD and lead forms. |
| `/list-your-business/` | Paid featured-partner listing page (`/es/publica-tu-negocio/`): full business listing form (business details, area, service, address, website, Google Business/Maps, languages, services, media links) with explicit paid-only notice and no free listings. |
| `/get-matched/` | Dedicated lead-capture landing page and full enquiry form. |
| `/about/`, `/privacy/`, `/terms/`, `/sitemap/` | Trust, methodology, legal and HTML sitemap pages, also localized in Spanish. |
| `/404.html` | Branded 404 page with `noindex`. |

Generated automatically:

- `/robots.txt` — from `src/pages/robots.txt.ts`
- `/sitemap-index.xml` and `/sitemap-0.xml` — from `@astrojs/sitemap`

## Lead capture and CRM routing

Every form (`LeadForm.astro`) is CRM-ready and submits a JSON payload containing `intent`, `name`, `email`, `phone`, `location`, `category`, `partner`, `timeline`, `message`, `locale`, `source`, `routing` (`partner` or `marketplace`), `source_page`, `referrer` and UTM fields.

- Set `PUBLIC_LEAD_ENDPOINT` to your CRM/webhook URL to receive leads server-side.
- With no endpoint set, the form opens a prefilled email to `PUBLIC_LEAD_EMAIL` as a static fallback.
- Partner profiles also expose direct phone / WhatsApp / website links so a visitor can contract directly; the form still records the partner slug for attribution.
- Direct contact clicks and partner form submissions are separated in the payload (`routing`) so a future CRM/bot can auction only marketplace leads.

## Partner visibility and monetization

`src/data/partners.ts` contains `partnerSlugs`. Only those slugs are rendered in the public directory, location/category partner blocks, map pins, related partners and static build. There are **no free listings**: every published profile is a paid featured partner labelled as such. Businesses apply through the listing form on `/list-your-business/` (`PartnerLeadForm.astro`), which submits a structured `partner-acquisition` / `featured_paid` payload (to `PUBLIC_LEAD_ENDPOINT` when configured, or `mailto:` fallback otherwise). To add or remove a paying partner, edit that list and rebuild; no other page changes are needed. The CSV/dataset currently contains only FF Real Estate (`ff-real-estate`), enabled in `partnerSlugs`. To feature another partner, add its row to the CSV, regenerate listings, add the slug to `partnerSlugs` and a curated entry in `partner-profiles.ts`.

Each partner page is a dedicated conversion landing page: immersive hero with the partner's real office photo and logo (the landscape `cover` is used for cards and `og:image`), Google rating and review proof, quick facts bar, curated story, real gallery with lightbox, “who it suits / what to confirm first” blocks, specialties, services, 3-step process, 3 public Google reviews with `Review` schema, direct Call / official WhatsApp (prefilled message citing Samana Real Estate Hub) / Website CTAs, private enquiry form, opening hours, map and address, FAQ, transparency disclosure and a mobile sticky contact bar. The agency card on `/listings/` uses a 3:2 landscape crop so the image is shown in full. FF Real Estate assets (logo, office and team photos) live in `public/images/partners/`; curated copy in `partner-profiles.ts`. Clicks on tel:/wa.me links and lead submissions push privacy-friendly events to `window.dataLayer` for the future CRM/analytics endpoint.

## Data and content

| File | Purpose |
|---|---|
| `src/data/business.ts` | Site name, NAP, lead email/endpoint, service areas, content date, default OG image and canonical URL. |
| `src/data/locations.ts` + `locations-es.ts` | The 7 locations (EN base data + Spanish localization) with intros, neighbourhoods, property types, price guidance, buyer tips, FAQs and coordinates. |
| `src/data/categories.ts` + `categories-es.ts` | The 10 service categories (EN + ES) with descriptions, typical services, checklists and FAQs. |
| `src/data/money-page-content.ts` + `src/i18n/data.ts` | Unique English content per location × category combination and generated Spanish equivalents. |
| `src/data/property-types.ts` | Localized buyer-guide data for 6 property types (villas, apartments, houses, beachfront, land, commercial) with price bands, checklists, FAQs and related slugs. |
| `src/data/neighborhoods.ts` | Localized data for 8 Las Terrenas/Samaná neighbourhood guides and the neighbourhoods hub. |
| `src/data/rental-pages.ts` | Localized data for long-term rental and rental-management guides, plus the rentals hub. |
| `src/data/guides.ts` + `guides-en-a/b/c.ts` / `guides-es-a/b/c.ts` | Bilingual long-form research articles (12 per language): key takeaways, data tables, callouts, multiple perspectives, FAQs, internal linking and cited sources. |
| `src/data/sources.ts` | Research library (DGII, MITUR, Port Authority, Tribunal Constitucional, environment and market analyses) rendered as source lists on guides and location pages. |
| `src/data/location-insights.ts` | Per-location research panels: how to get there, market pulse, risks to verify and sources — rendered on every location page. |
| `src/data/partners.ts` | Active paying partner slugs and public partner helpers (filters all listings across the site). The demo dataset now contains 3 partner examples. |
| `src/data/partner-profiles.ts` | Bilingual curated landing-page content for each partner: cover image, hero image, gallery, positioning, about, specialties, services, reviews, fitFor/confirm checks, highlights and FAQs. |
| `src/data/listings.ts` | **Auto-generated** business dataset (FF Real Estate only — the sole featured partner). Do not edit by hand; regenerate from `listings-listings.csv`. |
| `listings-listings.csv` | Source data for business profiles. |
| `src/i18n/` | Locale config, bilingual UI dictionary and localized data helpers; `googleCategoriesBySlug` maps silos to Google Business Profile categories. |
| `public/data/samana.geojson` | Samaná province and municipality boundaries for the interactive peninsula map. |
| `src/lib/seo.ts` | URL, phone, opening-hours, schema and truncation helpers. |

Regenerate business data after editing the CSV:

```bash
npm run listings
```

## SEO and local SEO

- Unique title, meta description and canonical URL on every page, with `hreflang` (`en`, `es`, `x-default`).
- Geo meta tags, Open Graph and Twitter cards on every page.
- JSON-LD: `WebSite`, `Organization`, `WebPage`/`AboutPage`/`CollectionPage`, `BreadcrumbList`, `FAQPage`, `ItemList`, `Place` and `LocalBusiness` subtypes.
- Location pages with neighbourhoods, property types, indicative price bands, buyer checklists and local FAQs.
- Money pages with unique copy, category services, selection checklists, listing profiles, price guidance and related internal links.
- Business profiles with opening-hours widget, open/closed status, phone/WhatsApp/website links, Google review links, map, claim/report links and FAQs.
- Dynamic `robots.txt` that points to the correct `sitemap-index.xml`.
- XML sitemap with `lastmod`, `changefreq` and per-route priority; the 404 page is excluded.
- HTML sitemap at `/sitemap/` with every location × category page and business profile.
- Client-side directory search and filters using `?q=`, `?location=` and `?category=`.
- Branded 1200×630 Open Graph image, SVG/ICO favicons, Apple touch icon and web manifest.

## Images and branding

```bash
npm run images    # optional: download hero images from Pexels
npm run og        # regenerate logo PNG, apple-touch-icon and og/default.jpg
```

Existing assets:

- `public/logo.svg`, `public/logo.png`
- `public/favicon.svg`, `public/favicon.ico`
- `public/apple-touch-icon.png`
- `public/og/default.jpg` (1200×630)
- `public/images/home/`, `public/images/locations/`, `public/images/categories/`, `public/images/partners/`

Content images are served as **WebP** (resized to a max width of 1600px, or 1200px for partners) while the original **JPG** files remain alongside as fallbacks. `BaseLayout.astro` automatically swaps `.webp` → `.jpg` for `og:image` / `twitter:image` so social previews stay reliable. If you add a new image, create both a `.webp` and its `.jpg` sibling.

## Verification

Before deploying:

```bash
npm run check
npm run build
```

Then spot-check:

- `/robots.txt` points to the production sitemap.
- `/sitemap-index.xml` contains all routes except `/404`.
- Canonical URLs use the production domain.
- Business profiles render valid JSON-LD and working contact links.
- Money pages with no local listings do not show an empty `ItemList` schema.

## Deployment

The site is fully static. Publish the `dist/` directory to Vercel, Netlify, Cloudflare Pages or any static host.

Recommended production settings:

1. Set `SITE_URL` to the primary domain (for example `https://samanarealestateguide.com`; the default in `astro.config.mjs` is still `https://samanarealestatehub.com` pending final domain confirmation).
2. Use Node.js **22.23.4 or newer** in the build environment.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Redirect the `www` variant to the canonical domain and serve HTTPS.
6. Submit `/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.

## Content maintenance

- Update `business.contentUpdated` **and** `CONTENT_UPDATED` in `astro.config.mjs` whenever meaningful content changes, so page dates and sitemap `<lastmod>` stay accurate.
- Re-run `npm run listings` after editing `listings-listings.csv`.
- Re-check price ranges and fee guidance at least twice a year.
- Keep the NAP (name, address, phone) identical across the site, social profiles and Google Business Profile.
- Correct or remove profiles that cannot be verified after a reasonable request.

## Important limitations

- The directory does **not** list properties for sale, represent buyers or sellers, or handle transactions.
- Ratings and review counts are attributed to Google and are not written or edited by the site.
- Market ranges are indicative guidance, not appraisals, offers or investment advice.
- Business inclusion is not an endorsement. Users must verify credentials, fees and legal title independently.
