# Abdulaziz Abu Dhair — Portfolio

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com) v4. Static output, no client framework.

```
src/
  layouts/Layout.astro        <head> (SEO, Open Graph, JSON-LD), header, footer
  components/                 Header, Footer (with contact links), Testimonials, LogoMarquee, ProjectCard, NextProject
  data/projects.ts            Case-study cards (order = display order; the home page shows the first four)
  data/clients.ts             Client logos, one array per marquee row
  i18n/ui.ts                  Shared interface text (header, footer, cards) in English and Arabic
  pages/index.astro           Home
  pages/ar/index.astro        Arabic home (/ar)
  pages/work.astro            Selected Work, every project (/work; Arabic at /ar/work)
  pages/work/*.astro          Case studies (/work/<slug>)
  pages/404.astro
  styles/global.css           Tailwind (theme + utilities) and the site's design tokens
  styles/site.css             Site styles (design tokens at the top)
public/
  assets/img/                 WebP/SVG images, client logos, share (OG) images
  assets/fonts/               Self-hosted Inter, Noto Serif, IBM Plex Mono (latin); IBM Plex Sans Arabic, Noto Naskh Arabic (arabic)
  assets/files/               Résumé PDF
  assets/js/main.js           Mobile menu, header state, footer year, logo marquee, scroll reveal
  favicon.svg  robots.txt     (sitemap-index.xml is generated at build time by @astrojs/sitemap)
vercel.json                   Build settings, clean URLs, security headers, caching, redirects
```

## Develop

Requires Node 22.12+.

```
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs dist/
npm run preview   # serve the build
```

## Styling

- `site.css` holds the existing component styles; it is loaded in Tailwind's `components` layer,
  so Tailwind utilities can override it.
- Tailwind's Preflight reset is **not** loaded — `site.css` has its own reset.
- Design tokens are available as utilities: `bg-bg-alt`, `text-ink-brown`, `text-gold`, `border-line`, …
- `.container` comes from `site.css`; Tailwind's own `container` utility is disabled in `global.css`.

## Common edits

- **Reorder / edit case-study cards:** `src/data/projects.ts`.
- **Add a case study:** add `src/pages/work/<name>.astro` (copy an existing one), an entry in
  `src/data/projects.ts`, and an OG image in `public/assets/img/`. The sitemap picks up new pages automatically.
- **Client logos:** add the file to `public/assets/img/clients/` and an entry in `src/data/clients.ts`.
- **Replacing any image:** give the new file a new name (e.g. `logo.v3.webp`) instead of overwriting it.
  `vercel.json` lets browsers cache `/assets/img/*` for 30 days, so an overwritten file keeps showing the old version.
- **Resume:** replace `public/assets/files/abdulaziz-abudhair-resume.pdf` with a file of the same name.
- **Arabic pages:** English lives at the root, Arabic under `/ar` (`src/pages/ar/`). Pass `lang="ar"` to
  `Layout` and to the shared components, and `alternate` with the other language's path on both pages of a
  pair: that adds the hreflang links and points the language switch at it (otherwise it goes to the other
  home). Card text in Arabic is the `ar` field in `src/data/projects.ts`; interface text is in `src/i18n/ui.ts`.
  Styles use logical properties (`padding-inline-start`, `inset-inline-start`) so they mirror under `dir="rtl"`.
- **Removed pages** should get a redirect in `vercel.json` (see the Qetaf example) so old links don't 404.

## Deploy (Vercel)

`vercel.json` sets the framework (Astro), build command and output directory, so pushing to `main`
deploys without dashboard changes. It also enables clean URLs (`/work/alard`), security headers and caching.

The site assumes the domain `https://abdulazizabudhair.com` (`site` in `astro.config.mjs`,
plus the `Sitemap:` line in `public/robots.txt`). Update those if the domain changes.

## Maintenance notes

- **Content-Security-Policy** (in `vercel.json`) allows the two inline scripts in `src/layouts/Layout.astro`
  by their SHA-256 hash. If you edit either one, regenerate its hash or the script will be blocked.
  `public/assets/js/main.js` is an external file and can be edited freely.
- `compressHTML` is set to `true` in `astro.config.mjs`: Astro 7's default (`"jsx"`) strips whitespace
  between inline elements and would change how text renders.
