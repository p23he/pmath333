import Statement from './Statement';

export default function Axiom({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Statement id={id} label={label} variant="axiom">
      {children}
    </Statement>
  );
}
