# Design System Reference

> **Invariant:** Keep all color values, theme tokens, and visual hierarchy in `app/globals.css` and `brand-palette.md` intact. Always consume semantic tokens (`bg-background`, `text-primary`, etc.) rather than raw hex values.

## 1. Brand Identity (`brand-palette.md`)
- **Primary Brand Color:** Emerald (`#26D968` / `142 70% 50%` in Dark; `#10753C` / `146 76% 26%` in Light)
- **Accent Emerald:** (`#10B77F` / `160 84% 39%`)
- **Brand Glow:** `hsla(var(--primary), 0.2)`
- **Font Family:** `Inter` (`next/font/google`, `display: 'swap'`)

## 2. Theme Tokens (`app/globals.css`)
Theme switching is managed by `next-themes` using the `data-theme` attribute on `<html>` (`themes={["light", "dark", "abyss", "paper"]}`).

| Token | `:root` (Light / Pure Paper) | `[data-theme="dark"]` (Emerald Cyber) | `[data-theme="abyss"]` | `[data-theme="paper"]` |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `0 0% 98%` (`#FAFAFA`) | `150 100% 2%` (`#000A05`) | `222 47% 4%` (`#05080F`) | `0 0% 98%` (`#FAFAFA`) |
| `--foreground` | `240 5.9% 10%` (`#18181B`) | `0 0% 98%` (`#FAFAFA`) | `210 40% 98%` | `0 0% 10%` (`#1A1A1A`) |
| `--card` | `0 0% 100%` (`#FFFFFF`) | `150 50% 4%` (`#050F0A`) | `222 47% 6%` (`#080C16`) | `0 0% 100%` (`#FFFFFF`) |
| `--primary` | `146 76% 26%` (`#10753C`) | `142 70% 50%` (`#26D968`) | `199 89% 48%` (`#0DA2E7`) | `0 0% 0%` (`#000000`) |
| `--primary-foreground` | `0 0% 98%` (`#FAFAFA`) | `150 100% 2%` (`#000A05`) | `222 47% 4%` (`#05080F`) | `0 0% 100%` (`#FFFFFF`) |
| `--secondary` | `240 4.8% 94%` (`#EFEFF0`) | `150 50% 10%` | `222 47% 12%` | `0 0% 92%` |
| `--muted-foreground` | `240 5% 38%` (`#5C5C66`) | `0 0% 66%` (`#A8A8A8`) | `217 32% 65%` (`#899FC2`) | `0 0% 38%` (`#616161`) |
| `--accent` | `146 76% 26%` (`#10753C`) | `160 84% 39%` (`#10B77F`) | `199 89% 48%` (`#0DA2E7`) | `0 0% 0%` (`#000000`) |
| `--border` | `240 5.9% 59%` (`#90909D`) | `142 70% 26%` (`#147136`) | `217 32% 41%` (`#47618A`) | `0 0% 57%` (`#919191`) |
| `--border-subtle` | `240 5.9% 86%` (`#D9D9DD`) | — | — | — |
| `--destructive` | `0 72% 44%` (`#C11F1F`) | `0 78% 60%` (`#E94949`) | `0 78% 60%` (`#E94949`) | `0 72% 44%` (`#C11F1F`) |
| `--destructive-foreground` | `0 0% 98%` (`#FAFAFA`) | `150 100% 2%` (`#000A05`) | `222 47% 4%` (`#05080F`) | `0 0% 98%` (`#FAFAFA`) |
| `--info` | `221 83% 48%` (`#1555E0`) | — | — | — |
| `--warning` | `32 95% 32%` (`#9F5704`) | — | — | — |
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
  - `.glass-panel` — `bg-card/70 backdrop-blur-md border border-border-subtle shadow-xl`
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
