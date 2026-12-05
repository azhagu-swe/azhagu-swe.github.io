---
name: static-build-and-qa-gate
description: >-
  End-to-end verification runbook for azhagu-swe.github.io: full check pipeline,
  static export artifact audit, Playwright E2E against out/, Lighthouse budgets,
  and live browser runtime/console verification.
---

# Static Build & QA Verification Gate

Use this skill during `qa-verifier` sign-off before marking any feature, bugfix, or refactor complete.

## 1. Full Static Check Pipeline
Run the full verification loop from the repository root:
```powershell
npm run check
```
This executes in order:
1. `npm run typecheck` (`velite && tsc --noEmit`)
2. `npm run lint` (`eslint`)
3. `npm run build` (`velite` -> `scripts/generate-rss.js` -> `scripts/generate-llms.mjs` -> `next build` -> `scripts/stamp-sw.mjs`)

Never weaken `tsconfig.json`, `eslint.config.mjs`, or `lighthouserc.json` to force a pass.

## 2. Static Export Artifact Audit
Verify all required static outputs were generated and populated:
- `out/index.html` and `out/404.html`
- `out/sitemap.xml` and `out/robots.txt`
- `out/rss.xml` (copied from `public/rss.xml`)
- `out/llms.txt` and `out/llms-full.txt` (copied from `public/llms*.txt`)
- `out/search-index.json` (valid JSON with `projects` array)
- `out/sw.js` (verify `CACHE_VERSION` is stamped by `scripts/stamp-sw.mjs`)

## 3. Playwright E2E Verification Against `out/`
Run Playwright against the built static export (not dev mode) so SSG output, Service Worker paths, and `404.html` match GitHub Pages:
```powershell
$env:PLAYWRIGHT_USE_OUT="1"; npm run test:e2e
```
Ensure `tests/e2e.spec.ts` passes:
- Home SEO metadata, JSON-LD, and blocked `**/api.github.com/**` resilience
- 4-theme cycling (`light`, `dark`, `abyss`, `paper`) + reload persistence
- `Cmd+K` / `Ctrl+K` palette loading `/search-index.json`
- `/projects` filtering and `/projects/farm-connect` `SoftwareSourceCode` JSON-LD
- `/resume` print class and Copy as Markdown
- `/llms.txt`, `/llms-full.txt`, `/offline.html`, and 404 fallback

If `lighthouserc.json` budgets are impacted (JS bundle, images, LCP/CLS/TBT), run `npx @lhci/cli autorun` and confirm >=0.90 across all 4 categories, LCP <=2500ms, CLS <=0.1, TBT <=300ms.

## 4. Live Browser Inspection
Start the static server (`node scripts/serve-out.mjs 3001`), open affected routes in the browser subagent, and verify:
- Zero `console.error` and zero uncaught `pageerror` events.
- Zero 404s on local JS/CSS/font/image assets.
- Clean desktop + mobile layout without horizontal overflow across themes.
- Terminate the temporary `serve-out.mjs` process when finished.
