import Statement from './Statement';

export default function Lemma({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Statement id={id} label={label} variant="lemma">
      {children}
    </Statement>
  );
}
