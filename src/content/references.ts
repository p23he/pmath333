export interface ReferenceEntry {
  id: string;
  title: string;
  type: 'definition' | 'theorem' | 'lemma' | 'section';
  slug: string;
}

export const referenceMap: Record<string, ReferenceEntry> = {
  'def-complete-metric-space': {
    id: 'def-complete-metric-space',
    title: 'Complete metric space',
    type: 'definition',
    slug: '01-topology',
  },
  'thm-banach-fixed-point': {
    id: 'thm-banach-fixed-point',
    title: 'Banach fixed-point theorem',
    type: 'theorem',
    slug: '02-contraction-mappings',
  },
};
