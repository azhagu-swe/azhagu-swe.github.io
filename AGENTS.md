# AGENTS.md — AI Coding Agent Instructions

Personal portfolio, technical blog, and interactive resume of **Alagappan P** (`azhagu-swe`), statically exported (`output: 'export'`) to GitHub Pages.

## 1. Tech Stack
- **Runtime:** Node.js `>=20.9.0` (CI & `.nvmrc` pinned to Node `20` LTS)
- **Framework:** Next.js `16.5.0` (App Router, `output: 'export'`) + React `19.2.4`
- **Language:** TypeScript `^5` (`strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`)
- **Styling:** Tailwind CSS v4 (`^4.3.5`, `@tailwindcss/postcss`, CSS-first `@theme` in `app/globals.css`)
- **Content Engine:** Velite `^0.3.1` (`velite.config.ts`) compiling `content/{blog,projects,tutorials}/*.mdx`
- **UI & Extras:** Radix UI (`components/ui/*`), `framer-motion`, `cmdk`, `@giscus/react`, `@iconify/react`, `lucide-react`, Service Worker (`public/sw.js`)
- **Quality Gates:** ESLint `^9.21.0` (`eslint.config.mjs`), Playwright `^1.65.2` (`tests/e2e.spec.ts`), Lighthouse CI (`lighthouserc.json`)

## 2. Commands
- `npm run dev` — Run `velite --watch` and `next dev` concurrently
- `npm run check` — Run `npm run typecheck && npm run lint && npm run build` (full verification loop)
- `npm run typecheck` — Generate Velite types and run `tsc --noEmit`
- `npm run lint` — Run ESLint
- `npm run build` — Full static pipeline: `velite` → `scripts/generate-rss.js` → `scripts/generate-llms.mjs` → `next build` (`out/`) → `scripts/stamp-sw.mjs`
- `npm run test:e2e` — Run Playwright E2E tests (set `PLAYWRIGHT_USE_OUT=1` to test `out/`)
- `npx @lhci/cli autorun` — Run Lighthouse CI against `out/`

## 3. Folder Map
- **Source & Config:**
  - `app/` — App Router pages, `sitemap.ts`, `robots.ts`, `manifest.ts`, `globals.css`
  - `components/` — Domain, layout, MDX, and `components/ui/*` primitives
  - `config/` — Navigation & site config (`site.ts`)
  - `content/` — Velite MDX collections (`blog/`, `projects/`, `tutorials/`) and `resume.json`
  - `hooks/` — Custom React hooks (`use-matrix-sound.ts`, `use-sidebar.ts`)
  - `lex/` — LaTeX printable resume (`lex/resume.tex`); keep metrics aligned with `lib/data.ts`, `content/resume.json`, and `public/resume.json`
  - `lib/` — `data.ts`, `mdx.ts`, `github.ts`, `seo.ts`, `motion.ts`, `safe-highlight.tsx`, `utils.ts`
  - `public/` — Static assets (`image/`, `favicon/`, `sw.js`, `offline.html`, `resume.json`)
  - `scripts/` — Build generators (`generate-rss.js`, `generate-llms.mjs`, `stamp-sw.mjs`, `serve-out.mjs`, `optimize-images.mjs`)
  - `tests/` & `docs/` — Playwright E2E specs (`e2e.spec.ts`) and architecture docs
- **Read-Only / Auto-Generated (NEVER edit manually):**
  - `out/` — Next.js static export output (`npm run build`)
  - `.next/` — Next.js build cache
  - `.velite/` — Velite compiled JSON, MDX modules (`mdx-map.mjs`), and `.d.ts`
  - `public/static/` — Velite-copied static assets
  - `public/rss.xml`, `public/llms.txt`, `public/llms-full.txt`, `public/search-index.json` — Overwritten by `scripts/generate-rss.js` and `scripts/generate-llms.mjs` during `npm run build`
  - `playwright-report/`, `test-results/`, `next-env.d.ts`

## 4. Static Export Constraints (`output: 'export'`)
- No runtime Node.js server: every `[slug]` route (`blog`, `projects`, `tutorials`) MUST export `generateStaticParams()`.
- `app/sitemap.ts`, `app/robots.ts`, and `app/manifest.ts` MUST export `export const dynamic = "force-static"`.
- `images: { unoptimized: true }` is set in `next.config.mjs`; prefer `.webp` assets in `public/image/`.
- External APIs (`lib/github.ts`): fetch at build time with timeouts/fallbacks; client reads must use `localStorage` + TTL caching.
- `next/dynamic`: never pass `{ ssr: false }` in Server Components; wrap inside `'use client'` components instead.

## 5. Never Do
- **Never** downgrade Tailwind CSS v4 to v3 or add a legacy `tailwind.config.*` file; configure tokens in `app/globals.css`.
- **Never** modify color tokens or visual aesthetics in `app/globals.css` or `brand-palette.md` unless explicitly asked; never hardcode hex colors in components (use semantic tokens like `bg-background`, `text-foreground`, `bg-card`, `text-primary`, `border-border`, `text-muted-foreground`).
- **Never** add Next.js API routes (`app/api/*`), `cookies()`, `headers()`, or SSR-only server logic to this static export.
- **Never** edit auto-generated directories/files (`out/`, `.next/`, `.velite/`, `public/static/`, `public/llms*.txt`, `public/rss.xml`, `public/search-index.json`) directly.
- **Never** commit secrets or `.env*` files (document new variables with dummy values in `.env.example`).
- **Never** weaken `lighthouserc.json` budgets, `eslint.config.mjs`, or `tsconfig.json` strict compiler flags to make checks pass.
- **Never** install duplicate Markdown parsers, icon libraries, or CSS frameworks.
- **Always** run `npm run check` after changes and verify `out/` and `public/llms.txt`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
