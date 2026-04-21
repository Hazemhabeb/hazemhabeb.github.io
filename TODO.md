# TODO

Internal notes — not README content.

## Hero image

Replace `public/images/hero.svg` with a real Crunchr screenshot composed inside an iPhone frame:

1. Export a 1242×2688px screenshot from the Crunchr app (iPhone 14/15 Pro Max resolution)
2. Drop it into `public/images/` (e.g. `crunchr-screenshot.png`)
3. In `components/sections/Hero.tsx`, replace the `<Image src="/images/hero.svg">` with your framed screenshot — or use the existing SVG frame and position the PNG over the screen area using the `screen_clip` clipPath

Once ffmpeg is available, also generate the video versions of the Crunchr GIF for the project card:
```bash
ffmpeg -i public/images/projects/crunchrApp.gif -movflags faststart -pix_fmt yuv420p \
  -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" public/images/projects/crunchrApp.mp4

ffmpeg -i public/images/projects/crunchrApp.gif -c:v libvpx-vp9 -b:v 0 -crf 35 \
  public/images/projects/crunchrApp.webm

ffmpeg -i public/images/projects/crunchrApp.gif -vframes 1 \
  public/images/projects/crunchrApp-poster.jpg
```
Then update `components/sections/Projects.tsx`: replace the `<img>` GIF with a `<video>` tag using both sources, the poster, `autoPlay muted loop playsInline`.

## App icons

Drop 512×512px PNGs into `public/images/projects/` if you want square app icons separate from the screenshot images:
- `crunchr-icon.png`
- `manwalk-icon.png`
- etc.

## OG image

Replace `public/og.png` with a 1200×630 PNG. A dark card with "Hazem Habeb · iOS Engineer" works well.

## drugGPS App Store ID

The current drugGPS link uses `id6467857173` which belongs to Link/Earthlink. Provide the correct App Store ID and update `components/sections/Projects.tsx` line with the `// TODO: verify correct App Store ID for drugGPS` comment.
