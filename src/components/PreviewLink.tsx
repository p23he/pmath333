import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

type PreviewLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export default function PreviewLink({ href, children, className = '' }: PreviewLinkProps) {
  const [hovered, setHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [preview, setPreview] = useState<{ title: string; bodyHtml: string } | null>(null);

  useEffect(() => {
    if (!hovered || !href.startsWith('#')) {
      setPreview(null);
      return;
    }

    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);

    if (!targetElement) {
      setPreview(null);
      return;
    }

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
  }, [hovered, href]);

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
