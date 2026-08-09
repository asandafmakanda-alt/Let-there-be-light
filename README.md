# Let There Be Light — Website

Official website for Let There Be Light (LTBL), a South African non-profit
focused on community economic development, land reclamation, and
community-owned retail.

Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Static-
friendly with no database dependency, so it isn't exposed to the kind of
server/database failure that took the previous site offline.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

To build for production:

```bash
npm run build
npm start
```

This is a standard Next.js app and deploys cleanly to Vercel, Netlify, or
any Node-compatible host. For a fully static export, add
`output: "export"` to `next.config.js` — every interactive piece (FAQ
accordion, mobile menu, image carousels, forms) is a client component and
works fine with static export; nothing here requires a server at runtime.

## Pages

| Route            | Description                                                        |
| ----------------- | ------------------------------------------------------------------- |
| `/`                | Homepage — hero carousel, mission summary, programmes, gallery preview, team preview, contact strip |
| `/about`           | Full mission/vision, workflow, and team bios                       |
| `/contact`         | Contact form, contact details, embedded map                        |
| `/gallery`         | Full photo gallery                                                  |
| `/faq`             | Frequently asked questions (accordion)                             |
| `/apply-land`      | Agricultural Programme Readiness Application                       |
| `/apply-retail`    | Vuka Retail programme signup                                       |
| `/donate`          | Donor / partner signup                                             |

## Project structure

```
app/
  layout.tsx            Root layout — fonts, header, footer
  page.tsx               Homepage
  globals.css            Tailwind base styles
  about/page.tsx           About page
  contact/page.tsx         Contact page
  gallery/page.tsx         Full gallery page
  faq/page.tsx              FAQ page
  apply-land/page.tsx        Land programme application form
  apply-retail/page.tsx      Retail programme application form
  donate/page.tsx            Donor signup form

components/
  Header.tsx             Site header — logo, nav, Donate CTA
  Footer.tsx              Footer — logos, tagline, nav, contact links
  Hero.tsx                Homepage hero image carousel
  About.tsx               Homepage mission summary
  Programmes.tsx          Programme cards grid
  Gallery.tsx              Homepage gallery preview (scrollable strip)
  Team.tsx                 Full team bios (About page)
  TeamPreview.tsx          Compact team preview (homepage)
  ContactStrip.tsx         Facebook / directions / email quick-contact cards
  MapEmbed.tsx             Google Maps embed with directions link
  FaqAccordion.tsx         FAQ accordion
  form/FormFields.tsx      Shared form input components

lib/
  site-data.ts           Single source of truth for contact details, nav
                          links, FAQ content, map config, and every image
                          used across the site

public/images/
  logo/                   Organisation logos
  team/                    Team headshots
  gallery/                 Programme and community photos
```

## Managing content

### Contact details, tagline, and copy

All organisation-level content — contact details, social links, bank
details, the footer tagline, and FAQ copy — lives in `lib/site-data.ts` in
a single `ORG` object and a few related exports. Update a value once there
and it propagates everywhere it's used across the site.

### Images

Every image on the site is defined in `lib/site-data.ts`, in the `IMAGES`
object (hero, about, programme thumbnails, team avatars) and the
`GALLERY_IMAGES` array (the gallery grid, currently 22 photos). Each entry
looks like this:

```ts
heroHome: {
  alt: "Description of the photo, for accessibility",
  src: "/images/gallery/your-file.jpg",
},
```

To change or add a photo:

1. Add the image file under `public/images/` (any subfolder is fine — the
   existing `gallery/`, `team/`, and `logo/` folders are just organisation).
2. Update the `src` path on the relevant entry in `lib/site-data.ts`, or
   add a new entry to `GALLERY_IMAGES` to grow the gallery grid.

No other file needs to change.

## Design system

**Colors** — a strict 3-color palette, each used as a single flat value
(variation happens through opacity only, e.g. `bg-forest/60`, never a
different shade):

- `forest` — `#1E5940` (green — backgrounds, headings, body text)
- `gold` — `#D4A72C` (gold — CTAs, accents, highlights)
- `sand` — `#FAF7F0` (off-white — light backgrounds, text on dark sections)

Defined in `tailwind.config.ts`.

**Type** — Inter Tight (`font-display`, large headlines) + Inter
(`font-sans`, body/nav/secondary text), loaded via `next/font/google`.

## Outstanding items

- Two of the three team testimonial quotes are placeholder text pending
  final copy — see `components/Team.tsx` and `components/TeamPreview.tsx`
- Confirmed map coordinates for pixel-perfect pin placement (`MAP` in
  `lib/site-data.ts` currently geocodes the street address)
- A backend for the three application forms and the contact form (they
  currently submit via `mailto:` / client-side confirmation only) — wire
  to an API route, form service, or database once submission handling is
  decided
- Payment integration for the Donate page's "Proceed to secure payment"
  step

## Contact details on file

- Public email: info@ltbl.org
- Address: 138 Gordon Road, Durban, KZN 4000
- Facebook: https://www.facebook.com/share/1849kM9g2W/

All defined in the `ORG` object in `lib/site-data.ts`.
