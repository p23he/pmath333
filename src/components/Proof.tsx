import { ReactNode, useState } from 'react';

export default function Proof({
  children,
  initiallyOpen = false,
}: {
  children: ReactNode;
  initiallyOpen?: boolean;
}) {
  const [open, setOpen] = useState(initiallyOpen);

  return (
    <div className="note-block proof">
      <button type="button" className="proof-toggle" onClick={() => setOpen((value) => !value)}>
        {open ? 'Hide proof' : 'Show proof'}
      </button>
      {open && <div className="note-content">{children}</div>}
    </div>
  );
}
