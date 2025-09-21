import React from 'react';
import resources from '../data/resources.json';
import ResourceCard from '../components/ResourceCard.jsx';

export default function Resources() {
  return (
    <>
      <section className="hero">
        <h1>Official Resources</h1>
        <p className="hero-sub">Trusted government and UN sources for guidelines, forecasts, and training.</p>
      </section>

      <section>
        <div className="resource-grid">
          {resources.map(r => <ResourceCard key={r.id} item={r} />)}
        </div>
      </section>

      <section className="note">
        <p><strong>Tip:</strong> For state‑specific advisories, look for your State Disaster Management Authority (e.g., GSDMA, OSDMA, TNSDMA).</p>
      </section>
    </>
  );
}
