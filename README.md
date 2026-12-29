# Tech résumé — single-page portfolio

A dark, motion-rich one-pager built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. All copy lives in one file so you can personalize quickly.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize your content

Edit [`lib/resume.ts`](lib/resume.ts):

- `profile` — name, title, email, summary, domains
- `experiences` — jobs and bullet points
- `skillGroups` — skills by category
- `projects` — featured work and links
- `socialLinks` — GitHub, LinkedIn, etc.

### PDF download

1. Place your PDF at `public/resume-placeholder.pdf` (or change `profile.resumePdf`).
2. Set `profile.resumePdfReady` to `true` in `lib/resume.ts`.

Until then, the download button explains what to add.

## Build & deploy

Static export is enabled (`output: "export"`). Production build:

```bash
npm run build
```

The static site is written to the `out/` folder. Deploy that folder to:

- **Vercel** — import the repo; Vercel detects Next.js (static export works on the default pipeline).
- **Netlify** — publish directory: `out`, build command: `npm run build`.
- **GitHub Pages** — upload `out/` or use an Actions workflow with `out` as the artifact.

No server or database is required.

## Project structure

```
app/              — layout, page, global styles
components/       — header, footer, sections, background
lib/resume.ts     — your résumé data (single source of truth)
public/           — static assets (PDF, favicon)
```

## Stack

- Next.js 16 (App Router)
- Tailwind CSS 4
- Framer Motion
- Lucide icons
