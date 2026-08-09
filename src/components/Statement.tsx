import { createContext, useContext } from 'react';
import { StatementNumberingGroup } from './StatementNumbering';
import type { ReactNode } from 'react';

export const ParentStatementNumberContext = createContext<string | undefined>(undefined);

export type StatementVariant = 'definition' | 'theorem' | 'lemma' | 'axiom' | 'remark';

interface StatementVariantMeta {
  label: string;
  className: string;
}

const statementVariants: Record<StatementVariant, StatementVariantMeta> = {
  definition: {
    label: 'Definition',
    className: 'definition',
  },
  theorem: {
    label: 'Theorem',
    className: 'theorem',
  },
  lemma: {
    label: 'Lemma',
    className: 'lemma',
  },
  axiom: {
    label: 'Axiom',
    className: 'axiom',
  },
  remark: {
    label: 'Remark',
    className: 'remark',
  },
};

export interface StatementProps {
  id: string;
  label: string;
  variant: StatementVariant;
  number?: string;
  showNumber?: boolean;
  children: ReactNode;
}

export default function Statement({
  id,
  label,
  variant,
  number,
  showNumber = true,
  children,
}: StatementProps) {
  const { className, label: headingLabel } = statementVariants[variant];
  const headingText = number && showNumber ? `${headingLabel} ${number}` : headingLabel;

  return (
    <ParentStatementNumberContext.Provider value={number}>
      <div className={`note-block ${className}`} id={id}>
        <div className="note-heading">
          <strong>{headingText}:</strong> {label}
        </div>
        <div className="note-content">{children}</div>
      </div>
    </ParentStatementNumberContext.Provider>
  );
}

export function Subresult({
  parentNumber,
  children,
}: {
  parentNumber?: string;
  children: ReactNode;
}) {
  const contextParentNumber = useContext(ParentStatementNumberContext);
  const effectiveParentNumber = parentNumber ?? contextParentNumber;

  if (!effectiveParentNumber) {
    return <>{children}</>;
  }

  return <StatementNumberingGroup parentNumber={effectiveParentNumber}>{children}</StatementNumberingGroup>;
}
