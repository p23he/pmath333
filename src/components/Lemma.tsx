import Statement, { Substatement } from './Statement';
import { useStatementNumbering } from './StatementNumbering';

function Lemma({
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
  const statementNumber = shouldNumber
    ? numbering?.getNumber({ id, explicit: number })
    : undefined;

  return (
    <Statement
      id={id}
      label={label}
      title={title ?? label}
      variant="lemma"
      number={statementNumber}
      showNumber={showNumber}
    >
      {children}
    </Statement>
  );
}

const LemmaWithSubstatement = Lemma as typeof Lemma & {
  Substatement: typeof Substatement;
};
LemmaWithSubstatement.Substatement = Substatement;

export default LemmaWithSubstatement;
