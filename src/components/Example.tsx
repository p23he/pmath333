import Statement, { Substatement } from './Statement';
import { useStatementNumbering } from './StatementNumbering';

type ExampleProps = {
  id: string;
  label?: string;
  title?: string;
  number?: string;
  numbered?: boolean;
  showNumber?: boolean;
  children: React.ReactNode;
};

function Example({
  id,
  label,
  title,
  number,
  numbered = true,
  showNumber = true,
  children,
}: ExampleProps) {
  const numbering = useStatementNumbering();
  const shouldNumber = numbered && showNumber !== false;
  const statementNumber = numbering?.getNumber({ id, explicit: number, numbered: shouldNumber });

  return (
    <Statement
      id={id}
      label={label}
      title={title ?? label}
      variant="example"
      number={statementNumber}
      showNumber={showNumber}
    >
      {children}
    </Statement>
  );
}

const ExampleWithSubstatement = Example as typeof Example & {
  Substatement: typeof Substatement;
};
ExampleWithSubstatement.Substatement = Substatement;

export default ExampleWithSubstatement;
