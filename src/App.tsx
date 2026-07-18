import notesHtml from './notes.html?raw';
import 'katex/dist/katex.min.css';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>PMATH 333 Course Notes</h1>
        <p>Rendered from <code>pmath333.tex</code></p>
      </header>
      <main id="notes-root" className="notes-root" dangerouslySetInnerHTML={{ __html: notesHtml }} />
    </div>
  );
}

export default App;
