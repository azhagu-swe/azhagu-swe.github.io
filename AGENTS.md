# AGENTS.md — AI Coding Agent Instructions

This repository (`azhagu-swe.github.io`) is the personal portfolio, technical blog, and interactive resume of **Alagappan P** (`azhagu-swe`), statically exported to GitHub Pages.

## 1. Tech Stack
- **Framework:** Next.js 16 (App Router) with `output: 'export'` and React 19
- **Language:** TypeScript 5 (`strict: true`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`, CSS-first `@theme` in `app/globals.css`)
- **Content Engine:** Velite (`velite.config.ts`) compiling `content/{blog,projects,tutorials}/*.mdx` with `rehype-slug`, `rehype-pretty-code` (Shiki `github-dark`), and `rehype-autolink-headings`
- **Structured Data / Resume:** `lib/data.ts`, `content/resume.json`, and `lex/resume.tex`
- **UI & Animation:** Radix UI primitives (`components/ui/*`), `framer-motion`, `cmdk`, `@giscus/react`, `@iconify/react`, `lucide-react`
- **PWA:** Self-contained Service Worker (`public/sw.js` + `components/pwa-register.tsx`) and `app/manifest.ts`
- **Testing & Quality:** ESLint (`eslint.config.mjs`), TypeScript (`tsc --noEmit`), Playwright (`playwright.config.ts`), Lighthouse CI (`lighthouserc.json`)

## 2. Commands
- `npm run dev` — Run `velite --watch` and `next dev` concurrently
- `npm run lint` — Run ESLint
- `npx tsc --noEmit` — Run TypeScript type check
- `npm run build` — Full static pipeline:
  1. `velite` (compile MDX collections into `.velite/`)
  2. `node scripts/generate-rss.js` (generate `public/rss.xml`)
  3. `node scripts/generate-llms.mjs` (generate `public/llms.txt`)
  4. `next build` (static export into `out/`)
  5. `node scripts/stamp-sw.mjs` (stamp unique `CACHE_VERSION` in `out/sw.js`)
- `npx playwright test` — Run E2E tests (`tests/e2e.spec.ts`)
- `npx @lhci/cli autorun` — Run Lighthouse CI against `out/` (`lighthouserc.json`)

## 3. Static Export Constraints (`output: 'export'`)
- **No runtime Node.js server:** Never add Next.js API routes (`app/api/*`), SSR-only `cookies()`/`headers()`, or `next/headers` server logic.
- **Images:** `images: { unoptimized: true }` is set in `next.config.mjs`. Prefer `.webp` assets in `public/image/`.
- **Dynamic Routes:** Every `[slug]` route (`blog`, `projects`, `tutorials`) MUST export `generateStaticParams()`.
- **External APIs:** Fetch external data (e.g., `lib/github.ts`) at **build time** with timeouts and fallbacks. Client-side reads must use `localStorage` + TTL caching rather than uncached live calls.
- **Dynamic Client Imports:** In Server Components (`app/layout.tsx`, page files), use `next/dynamic` without `{ ssr: false }`. Only use `{ ssr: false }` inside `'use client'` wrapper components.
- **Metadata / Feeds:** `app/sitemap.ts`, `app/robots.ts`, and `app/manifest.ts` must export `export const dynamic = "force-static"`.

## 4. Directory Map
- `app/` — App Router pages (`page.tsx`, `about/`, `blog/`, `projects/`, `tutorials/`, `resume/`, `contact/`, `guestbook/`, `privacy/`)
- `components/` — Domain & UI components (`components/ui/*` primitives, `components/mdx/*`, `components/layout/*`)
- `content/` — Velite MDX sources (`blog/`, `projects/`, `tutorials/`) and `resume.json`
- `lex/` — LaTeX source of truth for the printable PDF resume (`lex/resume.tex`, styled with Emerald Cyber colors). Keep resume metrics in `lib/data.ts`, `content/resume.json`, and `lex/resume.tex` aligned.
- `lib/` — `data.ts` (portfolio copy & profile data), `mdx.ts` (Velite queries), `github.ts` (build-time fetch + client TTL cache), `motion.ts`, `safe-highlight.tsx`, `utils.ts`
- `scripts/` — Build-time generators (`generate-rss.js`, `generate-llms.mjs`, `stamp-sw.mjs`, `optimize-images.mjs`)
- `docs/` — Architecture specs, `DESIGN_SYSTEM.md`, `SKILLS.md`

## 5. Strict Rules for AI Agents
1. **Preserve Visual Design & Palette:** Never modify the color tokens, theme variables, or visual aesthetics in `app/globals.css` or `brand-palette.md` unless explicitly requested.
2. **Reuse Semantic Tokens:** Always use Tailwind semantic classes mapped in `app/globals.css` (`bg-background`, `text-foreground`, `bg-card`, `text-primary`, `border-border`, `text-muted-foreground`, etc.) — never hardcode hex colors in components.
3. **No Duplicate Packages:** Do not install redundant Markdown parsers, icon libraries, or CSS frameworks. Velite handles MDX; `@iconify/react` / `lucide-react` are already installed; Tailwind v4 is configured via `app/globals.css`.
4. **Verify Before Finishing:** Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` after changes, and verify `out/` and `public/llms.txt`.
