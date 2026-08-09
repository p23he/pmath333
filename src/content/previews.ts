export interface PreviewEntry {
  slug: string;
  id: string;
  title: string;
  previewText: string;
}

// Minimal cross-page preview metadata. Store only titles and short preview text,
// not full HTML or full statement bodies.
export const previewMap: Record<string, PreviewEntry> = {
  '01-axioms#1.1': {
    slug: '01-axioms',
    id: '1.1',
    title: 'Example 1.1',
    previewText: '$x\\cdot 0 = 0$ for all $x\\in\\R$.',
  },
};
