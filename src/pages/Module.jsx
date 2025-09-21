import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import disasters from '../data/disasters.json';
import videos from '../data/videos.json'; // NEW: videos
import { useProgress } from '../context/ProgressContext.jsx';
import ProgressRing from '../components/ProgressRing.jsx';
import Quiz from '../components/Quiz.jsx';
import VideoCard from '../components/VideoCard.jsx'; // NEW
import VideoPlayer from '../components/VideoPlayer.jsx'; // NEW

export default function Module() {
  const { id } = useParams();
  const data = useMemo(() => disasters.find(d => d.id === id), [id]);
  const { initModule, toggleStep, setQuizResult, resetModule, getModulePercent, progress, toggleVideo } = useProgress();
  const [regionIdx, setRegionIdx] = useState(0);
  const [playing, setPlaying] = useState(null); // NEW

  useEffect(() => { if (data) initModule(data.id); }, [data, initModule]);
  if (!data) return (<section className="container"><p>Module not found.</p><Link to="/" className="btn">Back to Home</Link></section>);

  // NEW: videos filtered by hazard == module id
  const related = useMemo(() => videos.filter(v => (v.hazards||[]).includes(id)), [id]);

  // Include videos in the module percent
  const percent = getModulePercent(data.id, data.steps.length, related.length);
  const moduleState = progress[data.id] || { stepsCompleted: {}, quiz: { completed: false, score: 0, total: 0 }, videos: {} };

  return (
    <article>
      <header className="module-head" style={{ borderColor: data.color }}>
        <div className="module-title">
          <span className="emoji xl" aria-hidden>{data.emoji}</span>
          <div>
            <h1>{data.name}</h1>
            <p className="muted">{data.summary}</p>
          </div>
        </div>
        <ProgressRing percent={percent} />
      </header>

      <section className="card">
        <h2>Basics</h2>
        {data.basics.map((b, i) => (
          <details key={i} className="accordion" open={i === 0}>
            <summary><strong>{b.title}</strong></summary>
            <p>{b.content}</p>
          </details>
        ))}
      </section>

      <section className="card">
        <h2>Step-by-Step Safety</h2>
        <ol className="steps">
          {data.steps.map((s, i) => {
            const done = !!moduleState.stepsCompleted?.[i];
            return (
              <li key={i} className={"step" + (done ? " done" : "")}>
                <div className="step-header">
                  <input id={`step-${i}`} type="checkbox" checked={done}
                         onChange={e => toggleStep(data.id, i, e.target.checked)} aria-describedby={`step-desc-${i}`} />
                  <label htmlFor={`step-${i}`}><strong>{s.title}</strong></label>
                </div>
                <p id={`step-desc-${i}`} className="step-desc">{s.content}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {data.regionTips?.length > 0 && (
        <section className="card">
          <h2>Region-Specific Tips</h2>
          <div className="region-row">
            <label htmlFor="region">Choose your context:</label>
            <select id="region" value={regionIdx} onChange={e => setRegionIdx(parseInt(e.target.value, 10))}>
              {data.regionTips.map((r, i) => <option key={r.region} value={i}>{r.region}</option>)}
            </select>
          </div>
          <ul className="tips">{data.regionTips[regionIdx].tips.map((t, idx) => <li key={idx}>• {t}</li>)}</ul>
        </section>
      )}

      {/* NEW: Related videos */}
      {related.length > 0 && (
        <section className="card">
          <h2>Related Videos</h2>
          <div className="video-grid">
            {related.map(v => {
              const watched = !!moduleState.videos?.[v.id];
              return (
                <VideoCard
                  key={v.id}
                  video={v}
                  watched={watched}
                  onPlay={() => setPlaying(v)}
                  onToggleWatched={(checked) => toggleVideo(data.id, v.id, checked)}
                />
              );
            })}
          </div>
          <VideoPlayer video={playing} onClose={() => setPlaying(null)} />
        </section>
      )}

      <Quiz questions={data.quiz} onComplete={(score, total) => setQuizResult(data.id, score, total)} />

      <section className="card">
        <div className="flex-between">
          <Link to="/" className="btn">← Back to Home</Link>
          <button className="btn danger" onClick={() => resetModule(data.id)}>Reset Progress</button>
        </div>
        {moduleState.quiz?.completed && (
          <p className="success mt-2" role="status">
            🎉 Quiz completed. Score: {moduleState.quiz.score}/{moduleState.quiz.total}. Keep practicing!
          </p>
        )}
      </section>

      <section className="note">
        <p><strong>Disclaimer:</strong> This is a learning tool. Always follow official instructions from authorities and your institution’s safety officer.</p>
      </section>
    </article>
  );
}
