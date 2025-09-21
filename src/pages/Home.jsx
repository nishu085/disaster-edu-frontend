import React, { useMemo } from 'react';
import disasters from '../data/disasters.json';
import videos from '../data/videos.json';
import resources from '../data/resources.json';
import DisasterCard from '../components/DisasterCard.jsx';
import FeatureTile from '../components/FeatureTile.jsx';
import ResourceCard from '../components/ResourceCard.jsx';
import VideoMiniCard from '../components/VideoMiniCard.jsx';
import { useProgress } from '../context/ProgressContext.jsx';

export default function Home() {
  const { getModulePercent } = useProgress();

  // Curate quick picks for the landing (first 4 from your JSON)
  const topVideos = useMemo(() => videos.slice(0, 4), []);
  const topResources = useMemo(() => resources.slice(0, 4), []);

  return (
    <>
      {/* HERO */}
      <section className="hero hero-xl">
        <div className="hero-badge">DisasterReady</div>
        <h1>Learn. Practice. Be Ready.</h1>
        <p className="hero-sub">
          Interactive modules, short official videos, and trustworthy resources tailored for Indian students.
        </p>

        {/* Feature tiles */}
        <div className="features-grid">
          <FeatureTile
            title="Videos to Learn"
            subtitle="Quick official clips in Hindi, English & regional languages."
            to="/#videos"
            emoji="🎬"
            accent="var(--brand)"
          />
          <FeatureTile
            title="Hands‑on Practice"
            subtitle="Step‑by‑step safety drills and quick checks."
            to="/#practice"
            emoji="🧭"
            accent="var(--accent)"
          />
          <FeatureTile
            title="Official Resources"
            subtitle="NDMA, IMD, INCOIS, NIDM and more — all in one place."
            to="/#resources"
            emoji="🏛️"
            accent="var(--warn)"
          />
        </div>
      </section>

      {/* VIDEOS */}
      <section id="videos" aria-labelledby="videos-title" className="section-pad">
        <div className="section-head">
          <h2 id="videos-title">Videos to Learn</h2>
          <a className="btn primary" href="/videos">View all videos</a>
        </div>
        <div className="video-grid">
          {topVideos.map(v => <VideoMiniCard key={v.id} video={v} />)}
        </div>
      </section>

      {/* PRACTICE */}
      <section id="practice" aria-labelledby="practice-title" className="section-pad">
        <div className="section-head">
          <h2 id="practice-title">Hands‑on Practice</h2>
          <p className="muted">Trackable modules with steps, region tips, and a quick quiz.</p>
        </div>
        <div className="grid">
          {disasters.map(d => {
            // If you extended percent with videos, you can count related videos here; for now use steps only:
            return (
              <DisasterCard
                key={d.id}
                item={d}
                percent={getModulePercent(d.id, d.steps.length)}
              />
            );
          })}
        </div>
      </section>

      {/* RESOURCES */}
      <section id="resources" aria-labelledby="resources-title" className="section-pad">
        <div className="section-head">
          <h2 id="resources-title">Official Resources</h2>
          <a className="btn" href="/resources">Browse all</a>
        </div>
        <div className="resource-grid">
          {topResources.map(r => <ResourceCard key={r.id} item={r} />)}
        </div>
      </section>

      <section className="note">
        <p><strong>Disclaimer:</strong> Educational content only. Always follow instructions from authorities and your institution’s safety officer.</p>
      </section>
    </>
  );
}
