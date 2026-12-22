# PMATH333 Real Analysis Notes

This project is a React + Vite + MDX website for section-by-section real analysis notes.

## Features

- Section pages authored in MDX
- Custom note components for definitions, theorems, lemmas, proofs, and references
- KaTeX math rendering via MDX
- Cross-page preview links using stable content IDs

## Setup

Run these commands in the project folder:

```bash
npm install
npm run dev
```

## Project structure

- `src/main.tsx` — application bootstrap
- `src/App.tsx` — top-level routes
- `src/routes/Home.tsx` — section index page
- `src/routes/SectionPage.tsx` — MDX section layout
- `src/content/sections/*.mdx` — section note files
- `src/content/toc.ts` — section metadata registry
- `src/content/preview-registry.ts` — generated preview metadata
- `scripts/validate-content.mjs` — content ID and link validation
- `src/components/*` — custom note components

## Notes

- The existing `pmath333.tex` file is for reference only and is not imported by the website.
- Add section content to `src/content/sections/` and register it in `src/content/toc.ts`.
- Give every statement and substatement a unique `id` and use `<PreviewLink id="...">` for internal references.
