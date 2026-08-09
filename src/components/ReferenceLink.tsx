import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { referenceMap } from '../content/references';

export default function ReferenceLink({
  target,
  children,
}: {
  target: string;
  children: ReactNode;
}) {
  const reference = referenceMap[target];

  if (!reference) {
    return <span className="reference-missing">{children}</span>;
  }

  return (
    <Link to={`/sections/${reference.slug}#${reference.id}`} className="reference-link">
      {children}
    </Link>
  );
}
