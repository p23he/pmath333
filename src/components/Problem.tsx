import Statement, { Substatement } from './Statement';
import { useStatementNumbering } from './StatementNumbering';
import type { ReactNode } from 'react';

function Problem({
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
      variant="problem"
      number={statementNumber}
      showNumber={showNumber}
    >
      {children}
    </Statement>
  );
}

const ProblemWithSubstatement = Problem as typeof Problem & {
  Substatement: typeof Substatement;
};
ProblemWithSubstatement.Substatement = Substatement;

export default ProblemWithSubstatement;
