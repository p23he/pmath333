import { createContext, useContext } from 'react';
import { StatementNumberingGroup, useStatementNumbering } from './StatementNumbering';
import type { ReactNode } from 'react';

export const ParentStatementNumberContext = createContext<string | undefined>(undefined);

export type StatementVariant = 'definition' | 'theorem' | 'lemma' | 'axiom' | 'remark' | 'example' | 'substatement' | 'proposition'
| 'corollary' | 'problem';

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
  example: {
    label: 'Example',
    className: 'example',
  },
  substatement: {
    label: '',
    className: 'substatement',
  },
  proposition: {
    label: 'Proposition',
    className: 'proposition',
  },
  corollary: {
    label: 'Corollary',
    className: 'corollary'
  },
  problem: {
    label: 'Problem',
    className: 'problem'
  }
};

export interface StatementProps {
  id: string;
  label?: string;
  title?: string;
  variant: StatementVariant;
  number?: string;
  showNumber?: boolean;
  showLabel?: boolean;
  children: ReactNode;
}

export default function Statement({
  id,
  label,
  title,
  variant,
  number,
  showNumber = true,
  showLabel = true,
  children,
}: StatementProps) {
  const { className, label: headingLabel } = statementVariants[variant];
  const headingText = number && showNumber
    ? showLabel
      ? `${headingLabel} ${number}`
      : number
    : showLabel
    ? headingLabel
    : undefined;
  const displayTitle = title ?? label;

  return (
    <ParentStatementNumberContext.Provider value={number}>
      <div className={`note-block ${className}`} id={id}>
        <div className="note-heading">
          {headingText ? (
            <>
              <strong>{headingText}:</strong>
              {displayTitle ? <> {displayTitle}</> : null}
            </>
          ) : (
            displayTitle ?? null
          )}
        </div>
        <div className="note-content">{children}</div>
      </div>
    </ParentStatementNumberContext.Provider>
  );
}

function SubstatementItem({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <li className="substatement-item" id={id}>
      <div className="substatement-heading">{title ?? label}</div>
      <div className="substatement-content">{children}</div>
    </li>
  );
}

function SubstatementComponent({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <StatementNumberingGroup>
      <ol className="substatement-list">{children}</ol>
    </StatementNumberingGroup>
  );
}

type SubstatementType = typeof SubstatementComponent & {
  Item: typeof SubstatementItem;
};

const Substatement = SubstatementComponent as SubstatementType;
Substatement.Item = SubstatementItem;

export { Substatement };
