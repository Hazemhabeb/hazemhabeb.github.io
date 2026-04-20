# hazemhabeb.github.io

Personal portfolio — Hazem Habeb, Senior iOS Engineer.

Built with Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · GSAP · Lenis · Embla Carousel.

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Build

```bash
npm run build
# Static export → /out
```

## Deploy (GitHub Pages)

Push to `main`. The Actions workflow builds and deploys automatically.

**One-time setup:**
1. GitHub → Settings → Pages
2. Source: **GitHub Actions**
3. Save — next push to `main` deploys live.

## Custom domain

Uncomment `public/CNAME`, add your domain, and update `metadataBase` in `app/layout.tsx`.

## Add real app icons

Drop 512×512px PNGs into `/public/images/projects/` named `crunchr.png`, `manwalk.png`, etc., then update `Projects.tsx` to use `<Image>` instead of the letter placeholder.

## Add real OG image

Replace `/public/og.png` with a 1200×630 PNG. A simple dark card with "Hazem Habeb · iOS Engineer" works well.
