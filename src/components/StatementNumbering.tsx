import { createContext, useContext, useMemo, useRef } from 'react';
import type { ReactNode } from 'react';

interface StatementNumberingContextValue {
  getNumber: (options: { id: string; explicit?: string; numbered?: boolean }) => string | undefined;
}

const StatementNumberingContext = createContext<StatementNumberingContextValue | null>(null);

function StatementNumberingScope({
  prefix,
  children,
}: {
  prefix?: string;
  children: ReactNode;
}) {
  const counterRef = useRef(0);
  const assignedNumbersRef = useRef(new Map<string, string | null>());
  const values = useMemo(
    () => ({
      getNumber({ id, explicit, numbered = true }: { id: string; explicit?: string; numbered?: boolean }) {
        if (assignedNumbersRef.current.has(id)) {
          return assignedNumbersRef.current.get(id) ?? undefined;
        }

        if (numbered === false) {
          assignedNumbersRef.current.set(id, null);
          return undefined;
        }

        const nextIndex = ++counterRef.current;
        const result = explicit
          ? explicit
          : prefix
          ? `${prefix}.${nextIndex}`
          : String(nextIndex);

        assignedNumbersRef.current.set(id, result);
        return result;
      },
    }),
    [prefix]
  );

  return (
    <StatementNumberingContext.Provider value={values}>
      {children}
    </StatementNumberingContext.Provider>
  );
}

export function StatementNumberingProvider({
  sectionNumber,
  children,
}: {
  sectionNumber?: string;
  children: ReactNode;
}) {
  return (
    <StatementNumberingScope prefix={sectionNumber}>
      {children}
    </StatementNumberingScope>
  );
}

export function StatementNumberingGroup({
  parentNumber,
  children,
}: {
  parentNumber?: string;
  children: ReactNode;
}) {
  return (
    <StatementNumberingScope prefix={parentNumber}>
      {children}
    </StatementNumberingScope>
  );
}

export function useStatementNumbering() {
  return useContext(StatementNumberingContext);
}
