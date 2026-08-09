import { ReactNode } from 'react';

export default function Lemma({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="note-block lemma" id={id}>
      <div className="note-heading">
        <strong>Lemma:</strong> {label}
      </div>
      <div className="note-content">{children}</div>
    </div>
  );
}
