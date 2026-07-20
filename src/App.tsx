import { useEffect, useMemo, useState } from 'react';
import notesHtml from './notes.html?raw';
import 'katex/dist/katex.min.css';

type Section = {
  id: number;
  title: string;
  slug: string;
  html: string;
};

function parseSections(html: string): Section[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const nodes = Array.from(doc.body.childNodes);
  const sections: Section[] = [];
  let current: Section | null = null;

  for (const node of nodes) {
    if (
      node.nodeType === Node.ELEMENT_NODE &&
      (node as HTMLElement).tagName === 'H2' &&
      (node as HTMLElement).dataset.numbered === 'true'
    ) {
      const title = (node as HTMLElement).textContent?.trim() || 'Section';
      const id = sections.length + 1;
      const slug = `section-${id}`;
      current = { id, title, slug, html: (node as HTMLElement).outerHTML };
      sections.push(current);
      continue;
    }

    if (current) {
      if ('outerHTML' in node) {
        current.html += (node as HTMLElement).outerHTML;
      } else {
        current.html += node.textContent ?? '';
      }
    }
  }

  return sections;
}

function App() {
  const sections = useMemo(() => parseSections(notesHtml), []);
  const [selectedId, setSelectedId] = useState(1);

  useEffect(() => {
    const setFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash.startsWith('section-')) {
        const id = Number(hash.replace('section-', ''));
        if (!Number.isNaN(id) && id >= 1 && id <= sections.length) {
          setSelectedId(id);
          return;
        }
      }
      setSelectedId(1);
    };

    setFromHash();
    window.addEventListener('hashchange', setFromHash);
    return () => window.removeEventListener('hashchange', setFromHash);
  }, [sections.length]);

  const selectedSection = sections.find((section) => section.id === selectedId) ?? sections[0];

  return (
    <div className="app-shell section-shell">
      <header className="app-header">
        <h1>PMATH 333 Course Notes</h1>
        <p>Rendered from <code>pmath333.tex</code></p>
      </header>

      <div className="section-layout">
        <aside className="section-nav">
          <div className="section-nav-heading">Sections</div>
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.slug}`}
                  className={section.id === selectedSection.id ? 'active' : ''}
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <main id="notes-root" className="notes-root section-content">
          <div dangerouslySetInnerHTML={{ __html: selectedSection.html }} />
        </main>
      </div>
    </div>
  );
}

export default App;
