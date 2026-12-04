# Design System Reference

> **Invariant:** Keep all color values, theme tokens, and visual hierarchy in `app/globals.css` and `brand-palette.md` intact. Always consume semantic tokens (`bg-background`, `text-primary`, etc.) rather than raw hex values.

## 1. Brand Identity (`brand-palette.md`)
- **Primary Brand Color:** Emerald (`#2ECC71` / `142 70% 50%`)
- **Accent Emerald:** (`#10B981` / `160 84% 39%`)
- **Brand Glow:** `hsla(var(--primary), 0.2)`
- **Font Family:** `Inter` (`next/font/google`, `display: 'swap'`)

## 2. Theme Tokens (`app/globals.css`)
Theme switching is managed by `next-themes` using the `data-theme` attribute on `<html>` (`themes={["light", "dark", "abyss", "paper"]}`).

| Token | `:root` (Light / Pure Paper) | `[data-theme="dark"]` (Emerald Cyber) | `[data-theme="abyss"]` | `[data-theme="paper"]` |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `0 0% 98%` (`#FAFAFA`) | `150 100% 2%` (`#000A05`) | `222 47% 4%` | `0 0% 98%` |
| `--foreground` | `240 5.9% 10%` (`#18181B`) | `0 0% 98%` (`#FAFAFA`) | `210 40% 98%` | `0 0% 10%` |
| `--card` | `0 0% 100%` (`#FFFFFF`) | `150 50% 4%` (`#05140A`) | `222 47% 6%` | `0 0% 100%` |
| `--primary` | `142 70% 50%` (`#2ECC71`) | `142 70% 50%` (`#2ECC71`) | `199 89% 48%` | `0 0% 0%` |
| `--primary-foreground` | `0 0% 98%` | `150 100% 2%` | `222 47% 4%` | `0 0% 100%` |
| `--secondary` | `240 4.8% 95.9%` (`#F4F4F5`) | `150 50% 10%` | `222 47% 12%` | `0 0% 92%` |
| `--muted-foreground` | `240 3.8% 46.1%` (`#71717A`) | `0 0% 63.9%` (`#A1A1AA`) | `217 32% 61%` | `0 0% 40%` |
| `--accent` | `142 70% 50%` | `160 84% 39%` (`#10B981`) | `199 89% 48%` | `0 0% 0%` |
| `--border` / `--input` | `240 5.9% 90%` | `142 70% 20%` (`#064E3B`) | `217 32% 17%` | `0 0% 80%` |
| `--destructive` | `0 84.2% 60.2%` | `0 62.8% 30.6%` | `0 62.8% 30.6%` | `0 84.2% 60.2%` |
| `--radius` | `0.75rem` | inherited | inherited | inherited |

Tailwind v4 `@theme` maps these variables to utility classes (`--color-background`, `--color-card`, `--color-primary`, `--color-border`, `--radius-lg`, `--radius-md`, `--radius-sm`, etc.).

## 3. Typography Scale (`app/globals.css`)
- **H1:** `text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight`
- **H2:** `text-3xl md:text-4xl font-bold tracking-tight`
- **H3:** `text-xl md:text-2xl font-semibold`
- **Prose (`.prose`):**
  - `h2`: `text-2xl md:text-3xl font-bold mt-12 mb-6 pb-3 border-b border-border/30`
  - `h3`: `text-xl md:text-2xl font-semibold mt-8 mb-4`
  - `p`: `text-lg leading-relaxed mb-6`
  - `code`: `bg-secondary/80 px-1.5 py-0.5 rounded-md text-sm font-mono text-primary`
  - `pre`: `bg-secondary border border-border/30 rounded-xl p-6 overflow-x-auto my-8 relative shadow-2xl` (with Mac-style `● ● ●` header)
  - `blockquote`: `my-8 p-6 rounded-xl border-l-4 border-primary bg-primary/5 not-italic`
  - `table`: `w-full my-8 rounded-xl overflow-hidden border border-border/30`

## 4. Custom Utility Classes (`app/globals.css`)
- **Surfaces & Effects:**
  - `.antigravity-glow` — `box-shadow: 0 0 20px hsla(var(--primary), 0.2)`
  - `.glass-panel` — `bg-white/40 backdrop-blur-md border-t border-l border-white/10 shadow-xl`
  - `.matrix-scanlines` — 4px repeating scanline overlay
  - `.testimonial-glow` — hover gradient aura via `::after`
- **Status & Conversion:**
  - `.glow-pulse` — 2s pulsing primary glow
  - `.proof-highlight` — golden shimmer highlight banner
  - `.power-stat` — `text-4xl md:text-5xl font-black` gradient number
  - `.availability-dot` — pulsing availability indicator
  - `.f-pattern-anchor` — `border-l-4 border-primary pl-4`
  - `.trust-badge` — amber achievement pill
- **Luxury Motion Utilities (CSS-only, zero JS hydration cost):**
  - `.luxury-transition` (`0.35s cubic-bezier(0.22, 1, 0.36, 1)`)
  - `.ghost-hover`, `.cta-lean-in`, `.glow-hover`
  - `.skeleton-shimmer`, `.processing-pulse`, `.speed-line`
  - `.stagger-reveal` (staggers first 6 direct children via CSS keyframe `stagger-in`)
  - `.progressive-load` (`.loading` / `.loaded`)

## 5. Print Stylesheet (`@media print`)
`@media print` hides `header`, `nav`, `aside`, `button:not(.print\:flex)`, `.fixed`, `.sticky`, `[role="dialog"]`, `footer`, forces white background / black text, and resets `.container` / `main` overflow for clean PDF export on `/resume`.
