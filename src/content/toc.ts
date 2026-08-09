import type { ComponentType } from 'react';
import SectionOne from './sections/01-topology.mdx';

export interface SectionMetadata {
  slug: string;
  title: string;
  description: string;
  component: ComponentType;
}

export const sections: SectionMetadata[] = [
  {
    slug: '01-topology',
    title: 'Metric spaces and topology',
    description: 'Basic definitions and examples of metric spaces, open sets, and convergence.',
    component: SectionOne,
  },
];
