import type { ComponentType } from 'react';
import SectionOne from './sections/01-axioms.mdx';

export interface SectionMetadata {
  slug: string;
  title: string;
  description?: string;
  sectionNumber?: string;
  component: ComponentType;
}

export const sections: SectionMetadata[] = [
  {
    slug: '01-axioms',
    title: 'Axioms on the Real Number Line',
    sectionNumber: '1',
    component: SectionOne,
  },
];
