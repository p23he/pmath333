export interface PreviewEntry {
  slug: string;
  id: string;
  title: string;
  body: string;
}

export const previewMap: Record<string, PreviewEntry> = {
  '01-axioms#1.1': {
    slug: '01-axioms',
    id: '1.1',
    title: 'Example 1.1',
    body: '$x\\cdot 0 = 0$ for all $x\\in\\R$.',
  },
};
