# Greendy — Digital Marketing Agency Landing Page (Dark Theme)

React + Tailwind CSS + Vite recreation of the Greendy agency landing page. Single-page site —
header links scroll smoothly down to the matching section instead of navigating to separate pages.

## Folder structure

```
src/
  components/
    Header/Header.jsx
    Hero/Hero.jsx
    Brands/Brands.jsx
    WhoWeAre/WhoWeAre.jsx
    WhyChooseUs/WhyChooseUs.jsx
    Stats/Stats.jsx
    WhatWeDo/WhatWeDo.jsx
    GoogleAds/GoogleAds.jsx
    SEOSection/SEOSection.jsx
    SocialMedia/SocialMedia.jsx
    Strategy/Strategy.jsx
    MarketingStrategies/MarketingStrategies.jsx
    Testimonials/Testimonials.jsx
    Newsletter/Newsletter.jsx
    Footer/Footer.jsx
  App.jsx     (page shell + section anchors)
  main.jsx    (React root)
  index.css   (Tailwind directives + dark theme base styles)
```

Each section of the page still lives in its own folder/component. `App.jsx` assembles them and wraps
groups of sections in anchor targets:

| Header link   | Scrolls to        |
|----------------|-------------------|
| Who we are     | `#who-we-are`      |
| What we do     | `#what-we-do`      |
| Reviews        | `#reviews`         |
| Blog           | `#blog`            |

Clicking a header link calls `scrollIntoView({ behavior: 'smooth' })` on the target section — no
page reload, no route change.

## Dark theme palette (tailwind.config.js)

- `brand.bg` `#0B141C` — page background
- `brand.surface` `#121D27` / `brand.surface2` `#182531` — card & panel backgrounds
- `brand.border` `#233240` — hairline borders
- `brand.green` `#12D18E` / `brand.greenDark` `#0EA974` — accent
- `brand.text` `#E7ECEF` — primary text
- `brand.muted` `#8B9AA6` — secondary text

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

Outputs static files to `dist/`.

## Deploy

### Netlify
1. `npm run build`, then drag the `dist/` folder to https://app.netlify.com/drop
   — or connect the Git repo with build command `npm run build`, publish directory `dist`.

### Vercel
1. Push to GitHub, import at https://vercel.com/new.
2. Framework preset: Vite (auto-detected). Build command `npm run build`, output `dist`.

Since this is now a true single-page app (one `index.html`, no client-side router), no special
SPA-fallback redirect rules are required — `_redirects` / `vercel.json` are harmless to keep but
not needed.

## Notes
- Images are pulled from Unsplash by URL — swap in your own assets in `src/components/*/*.jsx`.
- Fully responsive: mobile hamburger menu in `Header.jsx`, section grids collapse to a single
  column below the `lg` breakpoint.
