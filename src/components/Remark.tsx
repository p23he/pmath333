import Statement, { Substatement } from './Statement';
import { useStatementNumbering } from './StatementNumbering';

function Remark({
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
      variant="remark"
      number={statementNumber}
      showNumber={showNumber}
    >
      {children}
    </Statement>
  );
}

const RemarkWithSubstatement = Remark as typeof Remark & {
  Substatement: typeof Substatement;
};
RemarkWithSubstatement.Substatement = Substatement;

export default RemarkWithSubstatement;
