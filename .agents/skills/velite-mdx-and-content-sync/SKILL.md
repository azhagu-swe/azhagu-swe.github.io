---
name: velite-mdx-and-content-sync
description: >-
  Workflow for authoring Velite MDX case studies, optimizing media assets,
  keeping resume/portfolio metrics synchronized across all sources, and
  verifying generated RSS, LLM context, search index, and sitemap outputs.
---

# Velite MDX & Content Sync

Use this skill when adding or editing case studies (`content/projects/*.mdx`), modifying `velite.config.ts`, updating metrics/experience in `lib/data.ts` or `content/resume.json`, or editing `scripts/generate-*.{js,mjs}`.

## 1. Authoring Project Case Studies (`content/projects/*.mdx`)
1. **Optimize images first:** Place source images in `public/image/` and run:
   `node scripts/optimize-images.mjs`
   Produces `.webp` assets (`maxWidth=960`, or `256` inside `public/image/logo/`).
2. **Match `velite.config.ts` schema (`projects` collection):**
   - `title`: string (max 99 chars)
   - `description`: string (max 999 chars — also used in JSON-LD and RSS)
   - `date`: ISO date (`YYYY-MM-DD`)
   - `tags`: string array (programming languages are extracted by `lib/seo.ts` for `SoftwareSourceCode` JSON-LD)
   - `image`: optional `/image/<name>.webp`
   - `demo` or `demoUrl` / `repo` or `repoUrl`: optional valid URLs
3. **MDX & Safe Component Rules:**
   - Registered MDX components live in `components/mdx-components.tsx` (`<TLDR>`, `<Note>`, `<BentoHeader>`, `<Pre>`, `<MDXImage>`).
   - `velite.config.ts` compiles MDX (`outputFormat: 'program'`) and generates `.velite/mdx-map.mjs` + `.velite/mdx-map.d.ts` in `complete()` so `components/custom-mdx.tsx` requires zero runtime `eval`/`new Function`.
   - Note: `velite.config.ts` currently defines only the `projects` collection. Adding new collections (e.g., `blog`) requires updating `velite.config.ts`, `lib/mdx.ts`, `scripts/generate-rss.js`, `scripts/generate-llms.mjs`, and `app/sitemap.ts`.

## 2. Portfolio & Resume Parity
Whenever metrics, roles, certifications, or contact details change, update **all four** synchronized sources:
- `lib/data.ts` (consumed by React pages and `scripts/generate-llms.mjs`)
- `content/resume.json` (consumed by `scripts/generate-llms.mjs`)
- `public/resume.json` (served statically at `/resume.json`)
- `lex/resume.tex` (printable LaTeX resume)

## 3. Verification
Run `npm run build` and verify:
- `.velite/projects.json` and `.velite/mdx-map.mjs` regenerated cleanly.
- `public/rss.xml`, `public/llms.txt`, `public/llms-full.txt`, and `public/search-index.json` reflect the updated content.
- `out/projects/<slug>/index.html` and `out/sitemap.xml` include the new/updated case study.
