import { Link } from 'react-router-dom';
import { sections } from '../content/toc';

export default function Home() {
  return (
    <main className="page home-page">
      <header>
        <h1>Real Analysis Notes</h1>
        <p>Section-by-section notes with math rendering and cross-page references.</p>
      </header>

      <section className="section-list">
        <h2>Sections</h2>
        <ul>
          {sections.map((section) => (
            <li key={section.slug}>
              <Link to={`/sections/${section.slug}`}>{section.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
