# PMATH333 content standards

## Content structure

- Author lecture and assignment content in `src/content/sections/*.mdx`.
- Give every statement and substatement exactly one unique `id`.
- Use numeric IDs that match visible numbering for numbered results, such as `28.3` and `28.3.1`.
- Use descriptive labels and titles for display text, not as reference keys.
- Use `<PreviewLink id="...">` for every internal result reference. Do not use hard-coded internal `href` values or label-based lookup.
- For each referenced result, the first reference in the result group must be a preview link. Treat the statement and its proof as one group, so the first occurrence may be in either the statement or the proof.
- Keep proof content inside the result's `<Proof>` component.

## Validation

- Run `npm run validate:content` after content changes.
- Run `npm run build` before completing a content change.
- Do not edit `src/content/preview-registry.ts` directly; it is generated from the MDX files.
