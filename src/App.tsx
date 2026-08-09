import { Routes, Route, Navigate } from 'react-router-dom';
import SectionPage from './routes/SectionPage';
import Home from './routes/Home';
import './styles.css';

function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sections/:slug" element={<SectionPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
