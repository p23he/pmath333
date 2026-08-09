import Statement from './Statement';

export default function Definition({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Statement id={id} label={label} variant="definition">
      {children}
    </Statement>
  );
}
