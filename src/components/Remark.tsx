import Statement from './Statement';

export default function Remark({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Statement id={id} label={label} variant="remark">
      {children}
    </Statement>
  );
}
