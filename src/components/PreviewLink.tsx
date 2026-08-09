import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import katex from 'katex';
import type { ReactNode } from 'react';
import { previewRegistry } from '../content/preview-registry';

type PreviewLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export default function PreviewLink({ href, children, className = '' }: PreviewLinkProps) {
  const [hovered, setHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const location = useLocation();
  const [preview, setPreview] = useState<{ title: string; bodyHtml: string } | null>(null);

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

    try {
      url = new URL(href, window.location.href);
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
        const headingElement = targetElement.querySelector('.note-heading');
        const contentElement = targetElement.querySelector('.note-content');

        const title = headingElement?.textContent?.trim() ?? '';
        let bodyHtml = '';

        if (contentElement) {
          const clonedContent = contentElement.cloneNode(true) as HTMLElement;
          const proofBlock = clonedContent.querySelector('.proof');
          if (proofBlock) proofBlock.remove();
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
        setPreview({ title: entry.title, bodyHtml: renderMathHtml(entry.previewText) });
        return;
      }
    }

    setPreview(null);
  }, [hovered, href, location.pathname]);

  return (
    <>
      <a
        href={href}
        className={`preview-link ${className}`.trim()}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={(event) => setMousePosition({ x: event.clientX, y: event.clientY })}
      >
        {children}
      </a>
      {hovered && preview && (
        <div
          className="preview-link-tooltip"
          style={{ top: mousePosition.y + 16, left: mousePosition.x + 16 }}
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
