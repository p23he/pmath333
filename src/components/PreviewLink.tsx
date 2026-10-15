import { useEffect, useState, useRef, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import katex from 'katex';
import type { CSSProperties, ReactNode } from 'react';
import { previewRegistry } from '../content/preview-registry';

type PreviewLinkProps = {
  children: ReactNode;
  className?: string;
  color?: CSSProperties['color'];
  style?: CSSProperties;
} & (
  | { number: string; id?: never; label?: never; reference?: never; href?: never }
  | { id: string; number?: never; label?: never; reference?: never; href?: never }
  | { label: string; reference?: never; number?: never; id?: never; href?: never }
  | { reference: string; label?: never; number?: never; id?: never; href?: never }
  | { href: string; number?: never; id?: never; label?: never; reference?: never }
);

function resolveNumberHref(number: string, pathname: string) {
  const currentSection = pathname.match(/^\/sections\/([^/]+)$/)?.[1];
  if (currentSection && previewRegistry[`${currentSection}#${number}`]) {
    return `#${number}`;
  }

  const entry = Object.values(previewRegistry).find((preview) => preview.id === number);
  return entry ? `/sections/${entry.slug}#${number}` : `#${number}`;
}

function resolveLabelHref(label: string, pathname: string) {
  const entries = Object.values(previewRegistry).filter((preview) => preview.label === label);
  const currentSection = pathname.match(/^\/sections\/([^/]+)$/)?.[1];
  const entry = entries.find((preview) => preview.slug === currentSection) || entries[0];
  return entry ? `/sections/${entry.slug}#${entry.id}` : `#${label}`;
}

export default function PreviewLink({ number, id, label, reference, href, children, className = '', color, style }: PreviewLinkProps) {
  const [hovered, setHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 });
  const location = useLocation();
  const targetNumber = number ?? id;
  const resolvedReference = label ?? reference;
  const targetHref = targetNumber
    ? resolveNumberHref(targetNumber, location.pathname)
    : resolvedReference
    ? resolveLabelHref(resolvedReference, location.pathname)
    : href;
  const [preview, setPreview] = useState<{ title: string; bodyHtml: string } | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  function escapeHtml(value: string) {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMathHtml(value: string) {
    const pieces: string[] = [];
    const regex = /(\$\$[\s\S]+?\$\$|\$[^$]+\$)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(value)) !== null) {
      const [token] = match;
      const index = match.index;
      if (index > lastIndex) {
        pieces.push(escapeHtml(value.slice(lastIndex, index)));
      }

      const content = token.slice(token.startsWith('$$') ? 2 : 1, token.endsWith('$$') ? -2 : -1);
      const displayMode = token.startsWith('$$');
      try {
        pieces.push(katex.renderToString(content, {
          displayMode,
          macros: {
            '\\R': '\\mathbb{R}',
            '\\N': '\\mathbb{N}',
            '\\Z': '\\mathbb{Z}',
            '\\Q': '\\mathbb{Q}',
            '\\diam': '\\text{diam }',
            '\\defeq': '\\stackrel{\\text{def}}{=}',
            '\\triangleineq': '\\overset{\\Delta}\\leq',
            '\\emptyset': '\\varnothing',
          },
          throwOnError: false,
        }));
      } catch {
        pieces.push(escapeHtml(token));
      }
      lastIndex = index + token.length;
    }

    if (lastIndex < value.length) {
      pieces.push(escapeHtml(value.slice(lastIndex))); 
    }

    return pieces.join('');
  }

  useEffect(() => {
    if (!hovered) {
      setPreview(null);
      return;
    }

    let url: URL;

    if (!targetHref) {
      setPreview(null);
      return;
    }

    try {
      url = new URL(String(targetHref), window.location.href);
    } catch {
      setPreview(null);
      return;
    }

    const targetId = url.hash.slice(1);
    if (!targetId) {
      setPreview(null);
      return;
    }

    const samePage = url.pathname === location.pathname || url.pathname === '';
    if (samePage) {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const directHeading = targetElement.firstElementChild;
        const headingElement = directHeading?.classList.contains('note-heading') || directHeading?.classList.contains('substatement-heading')
          ? directHeading
          : targetElement.querySelector(':scope > .note-heading, :scope > .substatement-heading');
        const directContent = targetElement.children[1];
        const contentElement = directContent?.classList.contains('note-content') || directContent?.classList.contains('substatement-content')
          ? directContent
          : targetElement.querySelector(':scope > .note-content, :scope > .substatement-content');

        let title = headingElement?.textContent?.trim() ?? '';
        if (targetElement.classList.contains('substatement-item')) {
          const parentNote = targetElement.closest('.note-block');
          const parentHeading = parentNote?.firstElementChild?.classList.contains('note-heading')
            ? parentNote.firstElementChild.textContent?.trim()
            : undefined;
          const statementType = parentHeading?.match(/^(Definition|Example|Lemma|Proposition|Theorem|Remark|Axiom)\b/)?.[1];
          title = `${statementType || 'Statement'} ${targetId}`;
        } else {
          title = title.replace(/\s+(?:Definition|Example|Lemma|Proposition|Theorem|Remark|Axiom)\s+\d+(?:\.\d+)+:?$/, '');
        }
        let bodyHtml = '';

        if (contentElement) {
          const clonedContent = contentElement.cloneNode(true) as HTMLElement;
          const proofBlock = clonedContent.querySelector('.proof');
          if (proofBlock) proofBlock.remove();
          clonedContent.querySelectorAll('.substatement-heading').forEach((heading) => heading.remove());
          bodyHtml = clonedContent.innerHTML.trim();
        }

        setPreview({ title, bodyHtml });
        return;
      }
    }

    const sectionMatch = url.pathname.match(/^\/sections\/(?<slug>[^/]+)$/);
    if (sectionMatch && sectionMatch.groups) {
      const key = `${sectionMatch.groups.slug}#${targetId}`;
      const entry = previewRegistry[key];
      if (entry) {
        setPreview({ title: entry.title, bodyHtml: `<p>${renderMathHtml(entry.previewText)}</p>` });
        return;
      }
    }

    setPreview(null);
  }, [hovered, targetHref, location.pathname]);

  // Compute tooltip position and clamp to viewport
  useLayoutEffect(() => {
    if (!hovered || !preview) return;
    const gap = 12;
    let left = mousePosition.x + 16;
    let top = mousePosition.y + 16;

    const tooltipEl = tooltipRef.current;
    if (tooltipEl) {
      const rect = tooltipEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (left + rect.width + gap > vw) {
        // try placing to the left of the cursor
        const altLeft = mousePosition.x - rect.width - 16;
        left = Math.max(8, altLeft >= 0 ? altLeft : vw - rect.width - 8);
      }

      if (top + rect.height + gap > vh) {
        // place above cursor if it would overflow below
        const altTop = mousePosition.y - rect.height - 16;
        top = Math.max(8, altTop >= 0 ? altTop : vh - rect.height - 8);
      }

      left = Math.max(8, Math.min(left, vw - rect.width - 8));
      top = Math.max(8, Math.min(top, vh - rect.height - 8));
    }

    setTooltipPos({ top, left });
  }, [mousePosition, hovered, preview]);

  return (
    <>
      <a
        href={targetHref}
        className={`preview-link ${className}`.trim()}
        style={{ ...style, ...(color ? { color } : {}) }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={(event) => setMousePosition({ x: event.clientX, y: event.clientY })}
      >
        {children}
      </a>
      {hovered && preview && (
        <div
          ref={tooltipRef}
          className="preview-link-tooltip"
          style={{ top: tooltipPos.top, left: tooltipPos.left }}
        >
          <div className="preview-link-tooltip-title">{preview.title}</div>
          <div
            className="preview-link-tooltip-body"
            dangerouslySetInnerHTML={{ __html: preview.bodyHtml }}
          />
        </div>
      )}
    </>
  );
}
