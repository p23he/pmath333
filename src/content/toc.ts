import type { ComponentType } from 'react';
import SectionOne from './sections/01-axioms.mdx';
import SectionTwo from './sections/02-Rn.mdx';
import SectionThree from './sections/03-cauchy-schwarz.mdx';
import SectionFour from './sections/04-open-and-closed-set.mdx';
import SectionFive from './sections/05-new-open-sets.mdx';
import A1 from './sections/a1.mdx';
import SectionSix from './sections/06-interior-closure-i.mdx';
import SectionSeven from './sections/07-interior-closure-ii.mdx';
import SectionEight from './sections/08-interior-closure-examples-i.mdx';
import SectionNine from './sections/09-interior-closure-examples-ii.mdx';
import SectionTen from './sections/10-relative-openness-and-closedness.mdx';
import SectionEleven from './sections/11-connected-sets.mdx';
import SectionTwelve from './sections/12-new-connected-sets.mdx';
import A2 from './sections/A2.mdx';
import SectionThirteen from './sections/13-convex-sets-i.mdx';
import SectionFourteen from './sections/14-convex-sets-ii.mdx';
import SectionFifteen from './sections/15-least-upper-bounds.mdx';
import SectionSixteen from './sections/16-completeness-axiom.mdx';
import SectionSeventeen from './sections/17-completeness-consequences-i.mdx';
import SectionEighteen from './sections/18-completeness-consequences-ii.mdx';
import SectionNineteen from './sections/19-completeness-consequences-iii.mdx';
import A3 from './sections/A3.mdx';
import A4 from './sections/A4.mdx';
import SectionTwenty from './sections/20-connectedness-intervals.mdx';
import SectionTwentyOne from './sections/21-decimal-expansions.mdx';
import SectionTwentyTwo from './sections/22-greatest-lower-bounds.mdx';
import SectionTwentyThree from './sections/23-sequences-and-limits-i.mdx';
import SectionTwentyFour from './sections/24-sequences-and-limits-ii.mdx';
import SectionTwentyFive from './sections/25-sequences-and-limits-examples.mdx';
import SectionTwentySix from './sections/26-monotone-sequences.mdx'
import SectionTwentySeven from './sections/27-cauchy-sequences-in-rd.mdx'
import A5 from './sections/A5.mdx';
import SectionTwentyEight from './sections/28-nested-sequences-of-closed-sets.mdx';
import SectionTwentyNine from './sections/29-bolzano-weierstrass-i.mdx';
import SectionThirty from './sections/30-bolzano-weierstrass-ii.mdx';
import SectionThirtyOne from './sections/31-applications-of-bolzano-weierstrass.mdx';
import A6 from './sections/A6.mdx';
import Midterm from './sections/midterm.mdx';
import SectionThirtyTwo from './sections/32-countable-and-uncountable-sets.mdx';
import SectionThirtyThree from './sections/33-examples-of-countable-and-uncountable-sets-i.mdx';
import A7 from './sections/A7.mdx';
import SectionThirtyFour from './sections/34-examples-of-countable-and-uncountable-sets-ii.mdx';
import SectionThirtyFive from './sections/35-open-coverings-and-compactness.mdx';
import SectionThirtySix from './sections/36-examples-of-compact-sets-heine-borel-i.mdx';
import SectionThirtySeven from './sections/37-the-heine-borel-theorem-ii.mdx';
import A8 from './sections/A8.mdx';
import SectionThirtyEight from './sections/38-another-proof-heine-borel-continuity.mdx';
import SectionThirtyNine from './sections/39-continuity-and-compactness.mdx';
import SectionForty from './sections/40-examples-of-continuous-functions-i.mdx';
import A9 from './sections/A9.mdx';
import SectionFortyOne from './sections/41-examples-of-continuous-functions-ii.mdx';
import SectionFortyTwo from './sections/42-uniform-continuity-i.mdx';
import A10 from './sections/A10.mdx';
import SectionFortyThree from './sections/43-uniform-continuity-ii-limits-i.mdx';
import SectionFortyFour from './sections/44-limits-ii-uniform-convergence-i.mdx';
import SectionFortyFive from './sections/45-uniform-convergence-ii.mdx';
import A11 from './sections/A11.mdx';
import SectionFortySix from './sections/46-continuous-functions-on-connected-sets.mdx';
import SectionFortySeven from './sections/47-partitions.mdx';
import SectionFortyEight from './sections/48-integrability.mdx';
import SectionFortyNine from './sections/49-continuity-and-integrability.mdx';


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
    title: '1. Axioms on the Real Number Line',
    sectionNumber: '1',
    component: SectionOne,
  },
  {
    slug: '02-Rn',
    title: '2. The n-dimensional Euclidean Space',
    sectionNumber: '2',
    component: SectionTwo,
  },
  {
    slug: '03-cauchy-schwarz',
    title: '3. An Alternative Proof of the Cauchy-Schwarz Inequality',
    sectionNumber: '3',
    component: SectionThree,
  },
  {
    slug: '04-open-and-closed-set',
    title: '4. Open and Closed Sets',
    sectionNumber: '4',
    component: SectionFour,
  },
  {
    slug: '05-new-open-sets',
    title: '5. New Open Sets from Old Ones',
    sectionNumber: '5',
    component: SectionFive,
  },
  {
    slug: 'A1',
    title: 'Assignment 1',
    sectionNumber: 'A1',
    component: A1,
  },
  {
    slug: '06-interior-closure-i',
    title: '6. Interior and Closure (I)',
    sectionNumber: '6',
    component: SectionSix,
  },
  {
    slug: '07-interior-closure-ii',
    title: '7. Interior and Closure (II)',
    sectionNumber: '7',
    component: SectionSeven,
  },
  {
    slug: '08-interior-closure-examples-i',
    title: '8. Examples of Interior, Closure, and Boundary (I)',
    sectionNumber: '8',
    component: SectionEight,
  },
  {
    slug: '09-interior-closure-examples-ii',
    title: '9. Examples of Interior, Closure, and Boundary (II)',
    sectionNumber: '9',
    component: SectionNine,
  },
  {
    slug: '10-relative-openness-and-closedness',
    title: '10. Relative Openness and Closedness',
    sectionNumber: '10',
    component: SectionTen,
  },
  {
    slug: '11-connected-sets',
    title: '11. Connected Sets',
    sectionNumber: '11',
    component: SectionEleven,
  },
  {
    slug: '12-new-connected-sets',
    title: '12. New Connected Sets From Old Ones',
    sectionNumber: '12',
    component: SectionTwelve,
  },
  {
    slug: 'A2',
    title: 'Assignment 2',
    sectionNumber: 'A2',
    component: A2,
  },
  {
    slug: '13-convex-sets-i',
    title: '13. Convex Sets (I)',
    sectionNumber: '13',
    component: SectionThirteen,
  },
  {
    slug: '14-convex-sets-ii',
    title: '14. Convex Sets (II)',
    sectionNumber: '14',
    component: SectionFourteen,
  },
  {
    slug: '15-least-upper-bounds',
    title: '15. Least Upper Bounds',
    sectionNumber: '15',
    component: SectionFifteen,
  },
  {
    slug: '16-completeness-axiom',
    title: '16. The Completeness Axiom',
    sectionNumber: '16',
    component: SectionSixteen,
  },
  {
    slug: '17-completeness-consequences-i',
    title: '17. Some Consequences of Completeness (I)',
    sectionNumber: '17',
    component: SectionSeventeen,
  },
  {
    slug: '18-completeness-consequences-ii',
    title: '18. Some Consequences of Completeness (II)',
    sectionNumber: '18',
    component: SectionEighteen,
  },
  {
    slug: '19-completeness-consequences-iii',
    title: '19. Some Consequences of Completeness (III)',
    sectionNumber: '19',
    component: SectionNineteen,
  },
  {
    slug: 'A3',
    title: 'Assignment 3',
    sectionNumber: 'A3',
    component: A3,
  },
  {
    slug: '20-connectedness-intervals',
    title: '20. Connectedness of Intervals',
    sectionNumber: '20',
    component: SectionTwenty,
  },
  {
    slug: '21-decimal-expansions',
    title: '21. Decimal Expansions',
    sectionNumber: '21',
    component: SectionTwentyOne,
  },
  {
    slug: '22-greatest-lower-bounds',
    title: '22. Greatest Lower Bounds',
    sectionNumber: '22',
    component: SectionTwentyTwo,
  },
  {
    slug: '23-sequences-and-limits-i',
    title: '23. Sequences and Limits (I)',
    sectionNumber: '23',
    component: SectionTwentyThree,
  },
  {
    slug: '24-sequences-and-limits-ii',
    title: '24. Sequences and Limits (II)',
    sectionNumber: '24',
    component: SectionTwentyFour,
  },
  {
    slug: '25-sequences-and-limits-examples',
    title: '25. Some Examples of Sequences and Limits',
    sectionNumber: '25',
    component: SectionTwentyFive,
  },
  {
    slug: 'A4',
    title: 'Assignment 4',
    sectionNumber: 'A4',
    component: A4,
  },
  {
    slug: '26-monotone-sequences',
    title: '26. Monotone Sequences',
    sectionNumber: '26',
    component: SectionTwentySix,
  },
  {
    slug: '27-cauchy-sequences-in-rd',
    title: '27. Cauchy Sequences in Euclidean Space',
    sectionNumber: '27',
    component: SectionTwentySeven,
  },
  {
    slug: 'A5',
    title: 'Assignment 5',
    sectionNumber: 'A5',
    component: A5,
  },
  {
    slug: '28-nested-sequences-of-closed-sets',
    title: '28. Nested Sequences of Closed Sets in Euclidean Space',
    sectionNumber: '28',
    component: SectionTwentyEight,
  },
  {
    slug: '29-bolzano-weierstrass-i',
    title: '29. The Bolzano-Weierstrass Theorem (I)',
    sectionNumber: '29',
    component: SectionTwentyNine,
  },
  {
    slug: '30-bolzano-weierstrass-ii',
    title: '30. The Bolzano-Weierstrass Theorem (II)',
    sectionNumber: '30',
    component: SectionThirty,
  },
  {
    slug: '31-applications-of-bolzano-weierstrass',
    title: '31. Applications of the Bolzano-Weierstrass Theorem',
    sectionNumber: '31',
    component: SectionThirtyOne,
  },
  {
    slug: 'A6',
    title: 'Assignment 6',
    sectionNumber: 'A6',
    component: A6,
  },
  {
    slug: 'midterm',
    title: 'Midterm',
    sectionNumber: 'Midterm',
    component: Midterm,
  },
  {
    slug: '32-countable-and-uncountable-sets',
    title: '32. Countable and Uncountable Sets',
    sectionNumber: '32',
    component: SectionThirtyTwo,
  },
  {
    slug: '33-examples-of-countable-and-uncountable-sets-i',
    title: '33. Some Examples of Countable and Uncountable Sets (I)',
    sectionNumber: '33',
    component: SectionThirtyThree,
  },
  {
    slug: 'A7',
    title: 'Assignment 7',
    sectionNumber: 'A7',
    component: A7,
  },
  {
    slug: '34-examples-of-countable-and-uncountable-sets-ii',
    title: '34. Some Examples of Countable and Uncountable Sets (II)',
    sectionNumber: '34',
    component: SectionThirtyFour,
  },
  {
    slug: '35-open-coverings-and-compactness',
    title: '35. Open Coverings and Compactness',
    sectionNumber: '35',
    component: SectionThirtyFive,
  },
  {
    slug: '36-examples-of-compact-sets-heine-borel-i',
    title: '36. Examples of Compact Sets; Heine-Borel Theorem (I)',
    sectionNumber: '36',
    component: SectionThirtySix,
  },
  {
    slug: '37-the-heine-borel-theorem-ii',
    title: '37. The Heine-Borel Theorem (II)',
    sectionNumber: '37',
    component: SectionThirtySeven,
  },
  {
    slug: 'A8',
    title: 'Assignment 8',
    sectionNumber: 'A8',
    component: A8,
  },
  {
    slug: '38-another-proof-heine-borel-continuity',
    title: '38. Another Proof of Heine-Borel; Continuity',
    sectionNumber: '38',
    component: SectionThirtyEight,
  },
  {
    slug: '39-continuity-and-compactness',
    title: '39. Continuity and Compactness; Equivalent Definitions of Continuity',
    sectionNumber: '39',
    component: SectionThirtyNine,
  },
  {
    slug: '40-examples-of-continuous-functions-i',
    title: '40. Examples of Continuous Functions (I)',
    sectionNumber: '40',
    component: SectionForty,
  },
  {
    slug: 'A9',
    title: 'Assignment 9',
    sectionNumber: 'A9',
    component: A9,
  },
  {
    slug: '41-examples-of-continuous-functions-ii',
    title: '41. Examples of Continuous Functions (II)',
    sectionNumber: '41',
    component: SectionFortyOne,
  },
  {
    slug: '42-uniform-continuity-i',
    title: '42. Uniform Continuity (I)',
    sectionNumber: '42',
    component: SectionFortyTwo,
  },
  {
    slug: 'A10',
    title: 'Assignment 10',
    sectionNumber: 'A10',
    component: A10,
  },
  {
    slug: '43-uniform-continuity-ii-limits-i',
    title: '43. Uniform Continuity (II); Limits of Functions (I)',
    sectionNumber: '43',
    component: SectionFortyThree,
  },
  {
    slug: '44-limits-ii-uniform-convergence-i',
    title: '44. Limits of Functions (II); Uniform Convergence (I)',
    sectionNumber: '44',
    component: SectionFortyFour,
  },
  {
    slug: '45-uniform-convergence-ii',
    title: '45. Uniform Convergence (II)',
    sectionNumber: '45',
    component: SectionFortyFive,
  },
  {
    slug: 'A11',
    title: 'Assignment 11',
    sectionNumber: 'A11',
    component: A11,
  },
  {
    slug: '46-continuous-functions-on-connected-sets',
    title: '46. Continuous Functions on Connected Sets',
    sectionNumber: '46',
    component: SectionFortySix,
  },
  {
    slug: '47-partitions',
    title: '47. Partitions',
    sectionNumber: '47',
    component: SectionFortySeven,
  },
  {
    slug: '48-integrability',
    title: '48. Integrability',
    sectionNumber: '48',
    component: SectionFortyEight,
  },
  {
    slug: '49-continuity-and-integrability',
    title: '49. Continuity and Integrability',
    sectionNumber: '49',
    component: SectionFortyNine,
  },
];
