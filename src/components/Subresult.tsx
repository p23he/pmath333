import type { ReactNode } from 'react';
import { StatementNumberingGroup } from './StatementNumbering';

export default function Subresults({
  parentNumber,
  children,
}: {
  parentNumber: string;
  children: ReactNode;
}) {
  return <StatementNumberingGroup parentNumber={parentNumber}>{children}</StatementNumberingGroup>;
}
