import Statement, { Substatement } from './Statement';
import { useStatementNumbering } from './StatementNumbering';
import type { ReactNode } from 'react';

function Proposition({
  id,
  label,
  title,
  number,
  numbered = true,
  showNumber = true,
  children,
}: {
  id: string;
  label?: string;
  title?: string;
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
      title={title ?? label}
      variant="proposition"
      number={statementNumber}
      showNumber={showNumber}
    >
      {children}
    </Statement>
  );
}

const PropositionWithSubstatement = Proposition as typeof Proposition & {
  Substatement: typeof Substatement;
};
PropositionWithSubstatement.Substatement = Substatement;

export default PropositionWithSubstatement;
