import Statement from './Statement';

export default function Theorem({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Statement id={id} label={label} variant="theorem">
      {children}
    </Statement>
  );
}
