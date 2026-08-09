import Statement, { Substatement } from './Statement';
import { useStatementNumbering } from './StatementNumbering';

function Axiom({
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
      variant="axiom"
      number={statementNumber}
      showNumber={showNumber}
    >
      {children}
    </Statement>
  );
}

const AxiomWithSubstatement = Axiom as typeof Axiom & {
  Substatement: typeof Substatement;
};
AxiomWithSubstatement.Substatement = Substatement;

export default AxiomWithSubstatement;
