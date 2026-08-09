import Statement, { Subresult } from './Statement';
import { useStatementNumbering } from './StatementNumbering';

function Definition({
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
      variant="definition"
      number={statementNumber}
      showNumber={showNumber}
    >
      {children}
    </Statement>
  );
}

const DefinitionWithSubresult = Definition as typeof Definition & {
  Subresult: typeof Subresult;
};
DefinitionWithSubresult.Subresult = Subresult;

export default DefinitionWithSubresult;
