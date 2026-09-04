import type { ComponentType } from 'react';
import SectionOne from './sections/01-axioms.mdx';
import SectionTwo from './sections/02-Rn.mdx';
import SectionThree from './sections/03-cauchy-schwarz.mdx';
import SectionFour from './sections/04-open-and-closed-set.mdx';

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
  {
    slug: '02-Rn',
    title: 'The n-dimensional Euclidean Space',
    sectionNumber: '2',
    component: SectionTwo,
  },
  {
    slug: '03-cauchy-schwarz',
    title: 'An Alternative Proof of the Cauchy-Schwarz Inequality',
    sectionNumber: '3',
    component: SectionThree,
  },
    {
    slug: '04-open-and-closed-sets',
    title: 'Open and Closed Sets',
    sectionNumber: '4',
    component: SectionFour,
  }
];
