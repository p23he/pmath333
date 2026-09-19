import Statement, { Substatement } from './Statement';
import { useStatementNumbering } from './StatementNumbering';

function Definition({
  id,
  label,
  title,
  number,
  numbered = true,
  unnumbered = false,
  showNumber = true,
  children,
}: {
  id: string;
  label?: string;
  title?: string;
  number?: string;
  numbered?: boolean;
  unnumbered?: boolean;
  showNumber?: boolean;
  children: React.ReactNode;
}) {
  const numbering = useStatementNumbering();
  const shouldNumber = numbered && !unnumbered && showNumber !== false;
  const statementNumber = numbering?.getNumber({ id, explicit: number, numbered: shouldNumber });

  return (
    <Statement
      id={id}
      label={label}
      title={title ?? label}
      variant="definition"
      number={statementNumber}
      showNumber={showNumber}
    >
      {children}
    </Statement>
  );
}

const DefinitionWithSubstatement = Definition as typeof Definition & {
  Substatement: typeof Substatement;
};
DefinitionWithSubstatement.Substatement = Substatement;

export default DefinitionWithSubstatement;
