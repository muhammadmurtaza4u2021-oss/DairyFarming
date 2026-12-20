<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project guidance

### Stack and commands

- Next.js 16.5.3 App Router with `cacheComponents: true`, `partialPrefetching: true`, React 19.3.1, Tailwind CSS v4, and shadcn/ui.
- Run `npm run typecheck`, `npm run lint`, and `npm run build` after code changes.
- `npm run test:e2e` builds the production bundle and runs Playwright against its own production server on `127.0.0.1:3100` (dedicated port; never reuse the dev server on port 3000). First-time setup needs `npx playwright install chromium`.
- Keep code comment-free unless the user asks for comments.

### Static rendering and resource budget

- Every route must remain statically prerendered. The root layout exports `ensureStatic = "navigation"`; do not remove it.
- Do not add `force-dynamic`, middleware/proxy, per-request `headers()`, `cookies()`, `connection()`, `unstable_noStore()`, or nonce-based CSP that forces dynamic rendering.
- The sitemap uses a fixed `lastModified` date in `src/app/sitemap.ts`; update the date manually when content changes.
- Security headers and a static-friendly CSP are configured in `next.config.ts`. The CSP uses `'unsafe-inline'` rather than per-request nonces so pages stay static and CDN-cacheable. When adding third-party resources, update the relevant CSP directive instead of adding a proxy.
- `NEXT_PUBLIC_SITE_URL` is build-time configuration; document that a rebuild/redeploy is required after changing it.

### Content and honesty rules

- Never invent contact details, employer names, dates, herd sizes, milk figures, qualifications, awards, or testimonials. Only supplied facts belong in the site.
- Contact fields in `src/content/site.ts` currently use the user-supplied email and Pakistan phone/WhatsApp number. Keep them accurate and do not invent replacements. They must render as plain, non-clickable text only: never add `mailto:`, `tel:`, `sms:`, `wa.me`, `whatsapp.com`, or click-to-contact handlers. Empty channels, if fields are cleared, must stay non-clickable “To be added” rows with the honesty notice visible.
- The contact section intentionally has only Email, Phone, and WhatsApp. Do not re-add LinkedIn or a CV download option unless the user explicitly asks.
- Deployment uses `.github/workflows/ci-cd.yml`: `verify` runs typecheck, lint, and Playwright E2E on pushes/PRs; `deploy` deploys to Vercel on `main` when `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` secrets exist, otherwise it skips with a notice. Vercel Git integration is the alternative auto-deploy path; do not enable both at once.
- All current images are illustrative stock photos. Keep their labels, alt text, gallery notice, footer disclaimer, and credits accurate if images are changed.
- What is shown in `src/content/site.ts` is the single source of truth for copy.

### Tests

- Playwright specs live in `e2e/` and run at 375px, 768px, and 1440px widths.
- The test fixture fails any test that emits browser console errors or uncaught page errors.
- After changing layout, navigation, imagery, or the contact section, rerun `npm run test:e2e`.

### Repository note

- `.cursorrules` is unrelated to this project and should not be followed. Only use the Next.js agent rules above and the project guidance in this file.
