---
name: static-export-ui-and-csp
description: >-
  Standards for building Next.js 16 static-export UI components, Tailwind CSS v4
  semantic styling across 4 themes, React 19 hydration safety, and XSS/CSP
  compliance in app/** and components/**.
---

# Static Export UI, Theme Tokens & CSP

Use this skill when creating or modifying App Router routes (`app/**`), UI components (`components/**`), or hooks (`hooks/**`).

## 1. Static Export Boundaries (`next.config.mjs`: `output: 'export'`)
- **Dynamic Routes:** Every `[slug]` page (`app/projects/[slug]/page.tsx`) MUST export `generateStaticParams()`.
- **Metadata Routes:** `app/sitemap.ts`, `app/robots.ts`, and `app/manifest.ts` MUST export `export const dynamic = "force-static"`.
- **Forbidden APIs:** Zero `app/api/*` routes, `cookies()`, `headers()`, or SSR-only server actions.
- **Dynamic Client Imports:** Never pass `{ ssr: false }` to `next/dynamic` inside Server Components. Wrap heavy client widgets (`cmdk`, `@giscus/react`, overlays) inside a `"use client"` wrapper (see `components/guestbook.tsx`, `components/command-menu-loader.tsx`).
- **GitHub Data Boundary:** Never import `lib/github.ts` in client components (`assertServerOnly()` throws). Use `lib/github-cache.ts` (`readClientCache` / `writeClientCache` with 1h TTL) for browser reads.

## 2. Tailwind v4 & 4-Theme System (`light`, `dark`, `abyss`, `paper`)
- **Tokens Only:** Use semantic classes (`bg-background`, `text-foreground`, `bg-card`, `text-primary`, `border-border`, `text-muted-foreground`) and `cn()` from `lib/utils.ts`. Never hardcode hex colors in components.
- **No Config Drift:** Keep Tailwind v4 CSS-first configuration in `app/globals.css`; never add `tailwind.config.*` or alter `brand-palette.md` / `app/globals.css` palette tokens unless explicitly requested.
- **Motion Budget:** Prefer CSS utilities (`.luxury-transition`, `.ghost-hover`, `.cta-lean-in`) over `framer-motion` for simple hover/fade effects, and respect `prefers-reduced-motion`.

## 3. React 19 Compiler & Hydration Safety
- Default to Server Components; add `"use client"` only when using hooks, event handlers, or browser APIs.
- `babel-plugin-react-compiler` is active: keep render pure, avoid `Math.random()` or `Date.now()` in initial render, and use `useSyncExternalStore` for client-mount/viewport detection (see `hooks/use-sidebar.ts`, `components/guestbook.tsx`).

## 4. XSS & CSP Hygiene (`app/layout.tsx`)
- Render highlighted inline strings via `<SafeHighlight text={...} />` (`lib/safe-highlight.tsx`) and structured data via `<JsonLd data={...} />` (`components/json-ld.tsx`). Never use raw `dangerouslySetInnerHTML`.
- Verify any new external image/script/connect/frame domain against the CSP meta tag in `app/layout.tsx` (`script-src`, `style-src`, `img-src`, `connect-src`, `frame-src`, `form-action`) and `images: { unoptimized: true }`.
