import { useParams, Link } from 'react-router-dom';
import { sections } from '../content/toc';
import type { SectionMetadata } from '../content/toc';
import { StatementNumberingProvider } from '../components/StatementNumbering';

export default function SectionPage() {
  const { slug } = useParams();
  const section = sections.find((item) => item.slug === slug);

  if (!section) {
    return (
      <main className="page section-page">
        <header>
          <h1>Section not found</h1>
          <p>The requested section does not exist.</p>
          <Link to="/">Back to home</Link>
        </header>
      </main>
    );
  }

  const SectionContent = section.component;

  return (
    <main className="page section-page">
      <header>
        <h1>{section.title}</h1>
        <p>{section.description}</p>
      </header>

      <section className="section-content">
        <StatementNumberingProvider sectionNumber={section.sectionNumber}>
          <SectionContent />
        </StatementNumberingProvider>
      </section>

      <nav className="section-nav">
        <Link to="/">Back to sections</Link>
      </nav>
    </main>
  );
}
