# THE GAMERS DISTRICT — Pre-launch Website (Phase 1)

Static pre-launch site for **THE GAMERS DISTRICT**, a premium gaming destination opening in Kokapet, Hyderabad on **20 December 2026**.

Live domain (planned): [https://www.thegamersdistrict.com](https://www.thegamersdistrict.com)

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Project structure

```
src/
  app/
    layout.tsx      # Root layout, fonts, SEO metadata
    page.tsx        # Homepage composition
    globals.css     # Brand tokens + global styles
  components/
    Navbar.tsx
    Hero.tsx
    Countdown.tsx
    Experience.tsx
    About.tsx
    OpeningSection.tsx
    Location.tsx
    Footer.tsx
  lib/
    constants.ts    # Brand copy, dates, links, section content
public/
  images/           # Hero + experience imagery
```

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy

Deploy as a standard Next.js app (Vercel recommended):

1. Connect this repository to Vercel (or your host of choice).
2. Use the default Next.js build settings (`npm run build`).
3. Point `www.thegamersdistrict.com` DNS to the deployment.

Static export is optional; this Phase 1 site does not require a backend.

## Customizing content

All Phase 1 copy, opening date, contact, and social links live in one place:

**`src/lib/constants.ts`**

| What to change | Field |
| --- | --- |
| Opening date / countdown | `BRAND.openingDateIso`, `BRAND.openingDisplay`, `BRAND.openingShort` |
| Location text | `BRAND.location` |
| Hero copy / CTAs | `HERO` |
| Experience cards | `EXPERIENCE.cards` |
| About copy | `ABOUT` |
| Instagram / email | `BRAND.instagram`, `BRAND.email` |
| SEO title / description | `SEO` |

### Images

Replace files under `public/images/`:

- `hero.jpg` — full-bleed hero
- `pc-gaming.jpg`, `playstation.jpg`, `racing.jpg` — experience cards
- `about.jpg` — about section

Keep filenames the same, or update the paths in `constants.ts`.

### Countdown target

`BRAND.openingDateIso` is **20 December 2026, 12:00 AM IST** expressed as UTC:

`2026-12-19T18:30:00.000Z`

When the timer reaches zero, the UI shows an opening announcement instead of the clock.

## Phase 2 roadmap (not implemented)

- Real Google Maps embed + final street address
- Live Instagram / WhatsApp / phone once confirmed
- Booking / walk-in waitlist
- Events & tournament calendar
- GD OS integration (membership, sessions, wallet)
- Auth, payments, and admin tooling

## License

MIT — see `LICENSE`.
