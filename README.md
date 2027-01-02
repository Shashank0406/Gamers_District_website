# Gamers District — Pre-launch Website (Phase 1)

Static pre-launch site for **Gamers District**, a premium gaming destination opening in Kokapet, Hyderabad on **2 January 2027**.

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
    tournaments/page.tsx
    tournaments/thanks/page.tsx
  components/
    Navbar.tsx
    Hero.tsx
    Countdown.tsx
    Experience.tsx
    About.tsx
    OpeningSection.tsx
    Location.tsx
    TournamentForm.tsx
    CopyUpiButton.tsx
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

## Production build (static export)

```bash
npm run build
```

Output lands in `out/`. Preview locally with any static server, e.g.:

```bash
npx --yes serve out
```

## Deploy (GitHub Pages)

This repo is set up for **GitHub Pages** via GitHub Actions (`.github/workflows/deploy-pages.yml`).

1. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or re-run the **Deploy to GitHub Pages** workflow).
3. Point your domain DNS at GitHub Pages:
   - **Apex** (`thegamersdistrict.com`): A records to GitHub Pages IPs, or ALIAS/ANAME if your DNS supports it
   - **www**: CNAME to `shashank0406.github.io`
4. Custom domain file: `public/CNAME` → `www.thegamersdistrict.com` (edit if you prefer apex-only)

GitHub Pages URL (until DNS is wired):  
https://shashank0406.github.io/Gamers_District_website/

> Note: project Pages URLs include the repo name unless you use a custom domain. With the custom domain configured, open https://www.thegamersdistrict.com.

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

`BRAND.openingDateIso` is **2 January 2027, 12:00 AM IST** expressed as UTC:

`2027-01-01T18:30:00.000Z`

When the timer reaches zero, the UI shows an opening announcement instead of the clock.

## Tournaments page

`/tournaments/` lists the 9 January 2027 event and a 5-player registration form.

Form submissions (selected game, all player fields, and payment screenshot) post to Forminit form `lwg5quo44n8` (`https://forminit.com/f/lwg5quo44n8`). Forminit emails the Forminit account address, which must be `BRAND.email` (`gamersdistrict27@gmail.com`). GitHub Pages cannot run a custom mail server.

**One-time owner checks** in the Forminit dashboard:

- Forminit account email must be `gamersdistrict27@gmail.com`
- Form authentication must be Public
- Workflow must include Send email notification
- Optional custom redirect: `https://www.thegamersdistrict.com/tournaments/thanks/` (the site also redirects there after a successful browser submit)

## Phase 2 roadmap (not implemented)

- Real Google Maps embed + final street address
- Live Instagram / WhatsApp / phone once confirmed
- Booking / walk-in waitlist
- Events & tournament calendar
- GD OS integration (membership, sessions, wallet)
- Auth, payments, and admin tooling

## License

MIT — see `LICENSE`.
