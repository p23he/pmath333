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

  const currentIndex = sections.findIndex((item) => item.slug === slug);
  const previousSection = currentIndex > 0 ? sections[currentIndex - 1] : undefined;
  const nextSection = currentIndex < sections.length - 1 ? sections[currentIndex + 1] : undefined;
  const SectionContent = section.component;

  return (
    <main className="page section-page">
      <header>
        <h1>{section.title}</h1>
        <p>{section.description}</p>
      </header>

      <section className="section-content">
        <StatementNumberingProvider key={section.slug} sectionNumber={section.sectionNumber}>
          <SectionContent />
        </StatementNumberingProvider>
      </section>

      <nav className="section-nav" aria-label="Lecture navigation">
        {previousSection ? (
          <Link className="section-nav-link section-nav-link--prev" to={`/sections/${previousSection.slug}`} aria-label={`Previous lecture: ${previousSection.title}`}>
            ← Previous lecture
          </Link>
        ) : (
          <span className="section-nav-placeholder" aria-hidden="true" />
        )}

        <Link className="section-nav-link section-nav-link--home" to="/">Back to sections</Link>

        {nextSection ? (
          <Link className="section-nav-link section-nav-link--next" to={`/sections/${nextSection.slug}`} aria-label={`Next lecture: ${nextSection.title}`}>
            Next lecture →
          </Link>
        ) : (
          <span className="section-nav-placeholder" aria-hidden="true" />
        )}
      </nav>
    </main>
  );
}
