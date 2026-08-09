import { ReactNode } from 'react';

export default function Definition({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="note-block definition" id={id}>
      <div className="note-heading">
        <strong>Definition:</strong> {label}
      </div>
      <div className="note-content">{children}</div>
    </div>
  );
}
