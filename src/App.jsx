import React from 'react';
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Module from './pages/Module.jsx';
import VideoLibrary from './pages/VideoLibrary.jsx';
import Resources from './pages/Resources.jsx';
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
        <nav aria-label="Primary" className="nav-cluster">
          {/* anchor to the Practice section on the home page */}
          <a className="nav-pill" data-color="accent" href="/#practice">Practice</a>
          {/* use NavLink so active page is highlighted */}
          <NavLink
            to="/videos"
            className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}
            data-color="brand"
          >
            Videos
          </NavLink>
          <NavLink
            to="/resources"
            className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}
            data-color="warn"
          >
            Resources
          </NavLink>
        </nav>
      </header>

      <main id="main" className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/module/:id" element={<Module />} />
          <Route path="/videos" element={<VideoLibrary />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>Educational content only. Verify with local authorities and official guidelines.</p>
      </footer>
    </ProgressProvider>
  );
}
