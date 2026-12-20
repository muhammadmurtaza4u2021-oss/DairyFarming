# Muhammad Zulfiqar — Dairy Farm Assistant Portfolio

A fast, fully static portfolio website for Muhammad Zulfiqar, a Dairy Farm Assistant with five years of hands-on experience in cattle care, milking, feeding, calf management, hygiene, and daily farm operations. The site is aimed at international dairy farm employers and is built with Next.js, React, Tailwind CSS, and shadcn/ui.

## Before Publishing

The site is complete and functional, but several items are intentionally marked as placeholders so nothing is invented:

- **Confirm availability wording** in `src/content/site.ts` (`availability` and `availabilityShort`). The current copy says “Available for International Opportunities”; adjust it if the real availability is different.
- **Review the contact details** in `src/content/site.ts`. The supplied email, phone, and WhatsApp details are configured and shown as plain text, with no deep links. Confirm they should be public before launching.
- **Replace stock imagery** with real, permission-cleared farm photos if available. Every image currently in use is an illustrative stock image, labeled as such on the page. Update `CREDITS.md`, `public/credits.txt`, image alt text, and caption notes when images change.
- **Set the production URL** with `NEXT_PUBLIC_SITE_URL` (see Environment Variables).
- **Review the experience copy** in `src/content/site.ts`. Only supplied facts were used; employer names, farm locations, dates, herd sizes, and performance figures were deliberately not invented.

The site intentionally does not include LinkedIn, a CV download option, or `mailto:`, `tel:`, or WhatsApp deep links.

## Tech Stack

- Next.js 16.5 (App Router, Turbopack, Cache Components, Partial Prefetching)
- React 19 and TypeScript
- Tailwind CSS v4 with custom forest, cream, sand, and clay palette
- shadcn/ui components (Button, Card, Badge, Sheet)
- Self-hosted Google Fonts via `next/font` (Manrope and Playfair Display)
- Playwright end-to-end tests
- No database, CMS, analytics, tracking scripts, or third-party runtime resources

## Getting Started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck
npm run lint
npm run build
npm run start
npm run test:e2e
```

The first time you run Playwright, install its Chromium browser:

```bash
npx playwright install chromium
```

## Editing Content

Almost all copy, images, navigation, contact details, and section settings live in one file:

- `src/content/site.ts`

### Contact details

The configured contact fields are:

```ts
contact: {
  email: "muhammadzulfiqar4u2020@gmail.com",
  phone: "+92 314 4779181",
  whatsapp: "+92 314 4779181",
},
```

- All three values are displayed as plain, non-clickable text so visitors can copy them or type them into their email, phone, or WhatsApp app.
- The site does not generate `mailto:`, `tel:`, `sms:`, or `wa.me` links anywhere, including the footer.
- The contact section shows Email, Phone, and WhatsApp only. There is no LinkedIn channel.
- If any field is cleared, its card becomes a non-clickable “To be added” placeholder and the honesty notice returns automatically.

### Photos and credits

- Hero: `public/media/hero-sunset-cows.jpg`
- About: `public/media/about-feeding.jpg`
- Gallery: `gallery-housing.jpg`, `gallery-milking.jpg`, `gallery-feeding.jpg`, `gallery-calf-care.jpg`, `gallery-equipment.jpg`, `gallery-herd-observation.jpg`

To swap an image, replace the file in `public/media/` and update its alt text and caption in `src/content/site.ts`. Keep the illustrative disclosure accurate: if real photos are supplied, update the gallery notice, gallery badges, gallery heading/eyebrow, hero credit line, and footer disclaimer so they no longer describe stock imagery.

Attribution details are in `CREDITS.md` and `public/credits.txt`. The site links to `/credits.txt` as a plain-text credit list.

### Optional farm video

`siteConfig.video` is disabled while `src` is empty, so no video section renders. To enable it, place a file in `public/media/` (for example `/media/farm-video.mp4`), optionally add a poster image, and set:

```ts
video: {
  src: "/media/farm-video.mp4",
  poster: "/media/farm-video-poster.jpg",
  caption: "Illustrative clip of daily dairy farm routines.",
},
```

The built-in Content Security Policy only allows media from the same origin (`media-src 'self'`). Keep videos local or update the policy in `next.config.ts` if you intentionally load one from another host.

### Sitemap date

`src/app/sitemap.ts` uses a fixed `lastModified` date so the sitemap is prerendered at build time. Update that date when the page content changes; do not replace it with `new Date()`.

## Static Rendering and Resource Efficiency

The site is designed to use no per-request server compute on hosting providers:

- Every route builds as static content: `/`, `/_not-found`, `/icon.svg`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`, and `/twitter-image`.
- `export const ensureStatic = "navigation"` in `src/app/layout.tsx` makes Next.js fail the build if the page can no longer be prerendered.
- No route uses `force-dynamic`, `headers()`, `cookies()`, `connection()`, `noStore()`, middleware, or a per-request nonce.
- The sitemap uses a fixed date, and all images and fonts are served locally.
- Security headers and the Content Security Policy are sent from static configuration in `next.config.ts`; there is no dynamic rendering trade-off for CSP.
- The CSP uses `'unsafe-inline'` for scripts and styles because Next.js hydration and inline styles need it without nonces. This is the documented static-friendly approach; avoid adding a nonce-based proxy unless you deliberately accept dynamic rendering.
- `poweredByHeader` is disabled, and responses include `nosniff`, frame denial, referrer, permissions, and opener policies.

After content edits, run `npm run build` and confirm the route report still shows `○ (Static)` for every route.

## Environment Variables

Copy `.env.example` to `.env.local` for local work, or set the variable in your hosting dashboard:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

- `NEXT_PUBLIC_SITE_URL` controls canonical URLs, Open Graph URLs, `robots.txt`, the sitemap, and JSON-LD. Set it to the final HTTPS production domain without a trailing slash.
- It is read at build time, so rebuild or redeploy after changing it.
- If unset on Vercel, the code falls back to `VERCEL_PROJECT_PRODUCTION_URL` or `VERCEL_URL`; locally it falls back to `http://localhost:3000`.

## Testing

`npm run test:e2e` runs a production build and then the Playwright suite against its own production server on `127.0.0.1:3100`. It uses a dedicated port and never reuses a running dev server on port 3000. Override with `PLAYWRIGHT_PORT` if needed, or set `PLAYWRIGHT_BASE_URL` to test an already-running deployment.

The suite runs at **375px**, **768px**, and **1440px** widths and checks:

- Metadata, canonical URL, Open Graph/Twitter tags, JSON-LD schema, and security headers
- Browser console and page errors on every test
- Full image loading, illustrative alt text, and absence of horizontal overflow
- In-page navigation, sticky/solid header state, and mobile Sheet focus/Escape behavior
- Plain-text contact channels with no `mailto:`, `tel:`, `sms:`, or WhatsApp deep links, no placeholders, and no LinkedIn/CV links
- Gallery disclosure, stock-photo labels, credits link, and `target="_blank"` protection
- Keyboard skip link and reduced-motion behavior
- Static routes: sitemap, robots, Open Graph/Twitter images, icon, credits, and 404

One mobile-navigation test is intentionally skipped on the desktop project because the Sheet is hidden at that breakpoint.

## Deploying

The project is preconfigured for Vercel and GitHub Actions. No live Vercel project or deployment is created by this repository alone; connect the repo or add the secrets below to enable automatic deployment.

### Option 1: Vercel Git integration (recommended)

1. Import `https://github.com/muhammadmurtaza4u2021-oss/DairyFarming` at https://vercel.com/new.
2. Keep the Next.js framework preset and root directory `./`.
3. Optionally add `NEXT_PUBLIC_SITE_URL` in Vercel → Project Settings → Environment Variables.
4. Every push to `main` auto-deploys to production, and pull requests receive preview deployments.

This is the simplest CI/CD setup because Vercel builds and deploys directly from GitHub with no repository secrets.

### Option 2: GitHub Actions deployment

`.github/workflows/ci-cd.yml` runs on every push and pull request:

- `verify`: installs dependencies, runs `npm run typecheck` and `npm run lint`, installs Chromium, then runs `npm run test:e2e` (production build plus Playwright).
- `deploy`: only on pushes to `main`, after `verify` passes; pulls the Vercel production environment, builds locally in the runner, and deploys the prebuilt output to production.

To enable the `deploy` job, add these repository secrets under Settings → Secrets and variables → Actions:

- `VERCEL_TOKEN`: create one at https://vercel.com/account/tokens
- `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`: run `vercel login` and `vercel link` in the project once; both values are written to `.vercel/project.json`

If the three secrets are absent, the workflow keeps CI green and skips the deploy job with a notice. Use either the Vercel Git integration or the GitHub Actions `deploy` job, not both, to avoid duplicate deployments.

## Project Structure

```text
src/app/                  Routes, layout, metadata, sitemap, robots, icons, OG images
src/components/           Header, footer, sections, UI primitives
src/content/site.ts       All editable content and config
src/lib/                  Site URL and plain-text contact channel helpers
public/media/             Local photography
public/credits.txt        Public image credits
CREDITS.md                Image credits with sources and licenses
e2e/                      Playwright tests
.github/workflows/        GitHub Actions CI/CD pipeline
```
