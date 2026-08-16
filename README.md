# Ada Tuana Dönmez — Portfolio

A finance-focused data science portfolio built with Next.js (App Router).
Deep-navy "ledger-ink" design with an animated credit-readiness hero,
five project case studies, and a career timeline.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel (≈5 minutes)

Vercel auto-detects Next.js — no configuration needed.

**Option A — through GitHub (recommended)**

1. Create a new repository on GitHub and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. Go to https://vercel.com and sign in with GitHub.
3. Click **Add New… → Project**, pick this repository, and click **Deploy**.
4. That's it — you'll get a live `*.vercel.app` URL. Every future `git push`
   redeploys automatically.

**Option B — Vercel CLI (no GitHub needed)**

```bash
npm i -g vercel
vercel          # follow the prompts; accept the detected settings
vercel --prod   # promote to production
```

## Custom domain

In the Vercel dashboard: **Project → Settings → Domains → Add**, then
point your domain's DNS at Vercel (they show you the exact records).

## Editing your content

**Everything you'd normally change lives in one file:** `app/content.ts`.
Name, tagline, projects, highlights, skills, timeline, and contact links
are all there — edit that file and the whole site updates. No need to touch
the components unless you want to change the design.

- Colors and fonts: `app/globals.css` (the `:root` tokens at the top).
- Section order / which sections appear: `app/page.tsx`.

## Project structure

```
app/
  content.ts      ← all your text & data (edit this)
  page.tsx        ← assembles the sections
  layout.tsx      ← fonts, metadata, favicon
  globals.css     ← design tokens + base styles
  icon.svg        ← favicon
components/
  Nav.tsx  Hero.tsx  Focus.tsx  Work.tsx  About.tsx  Footer.tsx  Reveal.tsx
```

## Notes

- Fonts (Fraunces, Inter, JetBrains Mono) load from Google Fonts via a
  `<link>` in `layout.tsx`, so they render on any host with internet access.
- Built and tested against Next.js 14.2.35.
