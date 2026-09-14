import { useContext } from 'react';
import Statement from './Statement';
import { ParentStatementNumberContext } from './Statement';
import { StatementNumberingGroup, useStatementNumbering } from './StatementNumbering';
import type { ReactNode } from 'react';

function Theorem({
  id,
  label,
  number,
  numbered = true,
  showNumber = true,
  children,
}: {
  id: string;
  label: string;
  number?: string;
  numbered?: boolean;
  showNumber?: boolean;
  children: ReactNode;
}) {
  const numbering = useStatementNumbering();
  const shouldNumber = numbered && showNumber !== false;
  const statementNumber = numbering?.getNumber({ id, explicit: number, numbered: shouldNumber });

  return (
    <Statement
      id={id}
      label={label}
      variant="theorem"
      number={statementNumber}
      showNumber={showNumber}
    >
      {children}
    </Statement>
  );
}

function Subresults({
  children,
}: {
  children: ReactNode;
}) {
  const parentNumber = useContext(ParentStatementNumberContext);

  if (!parentNumber) {
    throw new Error('Subresults must be rendered inside a numbered parent statement.');
  }

  return <StatementNumberingGroup parentNumber={parentNumber}>{children}</StatementNumberingGroup>;
}

Theorem.Subresults = Subresults;

export default Theorem;
