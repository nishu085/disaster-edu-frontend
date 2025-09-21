import React from 'react';
import disasters from '../data/disasters.json';
import DisasterCard from '../components/DisasterCard.jsx';
import { useProgress } from '../context/ProgressContext.jsx';

export default function Home() {
  const { getModulePercent } = useProgress();

  return (
    <>
      <section className="hero">
        <h1>Learn. Practice. Be Ready.</h1>
        <p className="hero-sub">Interactive disaster modules tailored for Indian contexts—quick, visual, and practical.</p>
      </section>

      <section aria-labelledby="modules">
        <h2 id="modules">Modules</h2>
        <div className="grid">
          {disasters.map(d => (
            <DisasterCard
              key={d.id}
              item={d}
              percent={getModulePercent(d.id, d.steps.length)}
            />
          ))}
        </div>
      </section>
    </>
  );
}
