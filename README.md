# Red Ridge Entertainment

Production-ready marketing site for Red Ridge Entertainment. Built with **Next.js 14** (App Router), **TypeScript**, and **Tailwind CSS**.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project structure

| Area | Location |
|------|----------|
| **App routes** | `src/app/` (layout, page, about, expertise, production, inquiries) |
| **Reusable components** | `src/components/` (SiteHeader, SiteFooter, Hero, Section, ExpertiseGrid) |
| **Expertise data** | `src/lib/expertise.ts` (single source for all 8 expertise pages) |
| **Styles** | `src/app/globals.css`, `tailwind.config.ts` |

## Routes

- `/` — Home (hero, intro, 8 expertise tiles)
- `/about` — About + CTA to inquiries
- `/expertise` — Expertise landing + grid of 8
- `/expertise/[slug]` — Dynamic expertise pages (8 slugs)
- `/production` — Production + CTA to inquiries
- `/inquiries` — Contact form (Name, Email, Organization, Project Type, Budget Range, Timeline, Message)

## Expertise slugs (exactly 8)

1. `music`
2. `motion-picture`
3. `content-delivery-networks`
4. `publications`
5. `live-events`
6. `talent`
7. `creative-technology`
8. `history`

To add or edit expertise content, update `src/lib/expertise.ts` only; the grid and dynamic pages stay in sync.

## Design

- Dark cinematic theme with copper/gold accents (`ridge-*`, `copper-*` in Tailwind).
- Responsive: 4 columns (desktop), 2 (tablet), 1 (mobile) for expertise grids.
- Accessibility: semantic HTML, focus states, ARIA on form and nav.
