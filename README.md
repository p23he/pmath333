# PMATH333 Real Analysis Notes

This project is a React + Vite + MDX website for section-by-section real analysis notes.

## Features

- Section pages authored in MDX
- Custom note components for definitions, theorems, lemmas, proofs, and references
- KaTeX math rendering via MDX
- Cross-page reference links using a stable reference map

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
- `src/content/references.ts` — cross-page reference map
- `src/components/*` — custom note components

## Notes

- The existing `pmath333.tex` file is for reference only and is not imported by the website.
- Add section content to `src/content/sections/` and register it in `src/content/toc.ts`.
- Add stable reference entries to `src/content/references.ts` for any items you want to link across pages.
