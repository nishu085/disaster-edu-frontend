import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Module from './pages/Module.jsx';
import { ProgressProvider } from './context/ProgressContext.jsx';

export default function App() {
  return (
    <ProgressProvider>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="app-header">
        <Link to="/" className="brand">
          <span className="brand-emoji" aria-hidden>⚠️</span>
          <span className="brand-text">DisasterReady</span>
        </Link>
        <nav aria-label="Primary">
          <a
            className="nav-link"
            href="https://ndma.gov.in/"
            target="_blank"
            rel="noreferrer"
          >
            Official Resources
          </a>
        </nav>
      </header>
      <main id="main" className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/module/:id" element={<Module />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <p>Educational content only. Verify with local authorities and official guidelines.</p>
      </footer>
    </ProgressProvider>
  );
}
