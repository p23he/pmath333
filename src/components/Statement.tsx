import type { ReactNode } from 'react';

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
  children: ReactNode;
}

export default function Statement({ id, label, variant, children }: StatementProps) {
  const { className, label: headingLabel } = statementVariants[variant];

  return (
    <div className={`note-block ${className}`} id={id}>
      <div className="note-heading">
        <strong>{headingLabel}:</strong> {label}
      </div>
      <div className="note-content">{children}</div>
    </div>
  );
}
