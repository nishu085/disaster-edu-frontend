import React, { useMemo, useState } from 'react';
import data from '../data/videos.json';
import VideoCard from '../components/VideoCard.jsx';
import VideoPlayer from '../components/VideoPlayer.jsx';
import { useProgress } from '../context/ProgressContext.jsx';

/** unique list helpers */
const uniq = (arr) => [...new Set(arr.flat())];

export default function VideoLibrary() {
  const [q, setQ] = useState('');
  const [haz, setHaz] = useState('all');   // earthquake/flood/fire/cyclone/tsunami/all
  const [lang, setLang] = useState('any'); // hi/en/gu/any
  const [src, setSrc] = useState('any');
  const [playing, setPlaying] = useState(null);

  const { progress, toggleVideo, initModule } = useProgress();

  // Collect filters from data
  const hazards = useMemo(() => ['all', ...uniq(data.map(v => v.hazards || [])).filter(Boolean)], []);
  const langs = useMemo(() => ['any', ...uniq(data.map(v => v.lang || [])).filter(Boolean)], []);
  const sources = useMemo(() => ['any', ...uniq(data.map(v => v.source || [])).filter(Boolean)], []);

  const list = useMemo(() => {
    return data.filter(v => {
      const text = (v.title + ' ' + v.source + ' ' + (v.hazards||[]).join(' ') + ' ' + (v.lang||[]).join(' ')).toLowerCase();
      const okQ = !q || text.includes(q.toLowerCase());
      const okH = haz === 'all' || (v.hazards || []).includes(haz);
      const okL = lang === 'any' || (v.lang || []).includes(lang);
      const okS = src === 'any' || v.source === src;
      return okQ && okH && okL && okS;
    });
  }, [q, haz, lang, src]);

  // Map each video to a module for progress (choose first matching hazard if we have a module for it)
  const guessModuleId = (video) => {
    const known = ['earthquake', 'flood', 'fire', 'cyclone'];
    const match = (video.hazards || []).find(h => known.includes(h));
    return match || 'misc';
  };

  const isWatched = (video) => {
    const modId = guessModuleId(video);
    const mod = progress[modId];
    return !!mod?.videos?.[video.id];
  };

  const markWatched = (video, checked) => {
    const modId = guessModuleId(video);
    initModule(modId);
    toggleVideo(modId, video.id, checked);
  };

  return (
    <>
      <section className="hero">
        <h1>Video Library</h1>
        <p className="hero-sub">Short official videos for quick learning and revision. Filter by hazard, language, or source.</p>
      </section>

      <section className="card">
        <div className="filters">
          <input
            className="input"
            placeholder="Search title, source, hazard…"
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          <select value={haz} onChange={e => setHaz(e.target.value)}>
            {hazards.map(h => <option key={h} value={h}>{h}</option>)}
          </select>
          <select value={lang} onChange={e => setLang(e.target.value)}>
            {langs.map(l => <option key={l} value={l}>{l.toUpperCase?.() || l}</option>)}
          </select>
          <select value={src} onChange={e => setSrc(e.target.value)}>
            {sources.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </section>

      <section>
        <div className="video-grid">
          {list.map(v => (
            <VideoCard
              key={v.id}
              video={v}
              watched={isWatched(v)}
              onPlay={() => setPlaying(v)}
              onToggleWatched={(checked) => markWatched(v, checked)}
            />
          ))}
          {list.length === 0 && <p className="muted">No videos match your filters.</p>}
        </div>
      </section>

      <VideoPlayer video={playing} onClose={() => setPlaying(null)} />
    </>
  );
}
