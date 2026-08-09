import Statement, { Subresult } from './Statement';
import { useStatementNumbering } from './StatementNumbering';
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
  children: React.ReactNode;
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

const TheoremWithSubresult = Theorem as typeof Theorem & {
  Subresult: typeof Subresult;
};
TheoremWithSubresult.Subresult = Subresult;

export default TheoremWithSubresult;
