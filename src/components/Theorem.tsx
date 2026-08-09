import { ReactNode } from 'react';

export default function Theorem({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="note-block theorem" id={id}>
      <div className="note-heading">
        <strong>Theorem:</strong> {label}
      </div>
      <div className="note-content">{children}</div>
    </div>
  );
}
