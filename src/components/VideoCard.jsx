import React from 'react';

/** YouTube thumbnail helper */
const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/**
 * Props:
 * - video { id, title, ytId, source, lang[], hazards[], regions[] }
 * - watched boolean
 * - onPlay(): open modal / play
 * - onToggleWatched(checked:boolean)
 */
export default function VideoCard({ video, watched, onPlay, onToggleWatched }) {
  return (
    <article className="video-card card card-hover">
      <div className="video-thumb-wrap" onClick={onPlay} role="button" tabIndex={0}
           onKeyDown={(e)=> (e.key === 'Enter' || e.key === ' ') && onPlay()}>
        <img className="video-thumb" src={ytThumb(video.ytId)} alt={`Thumbnail: ${video.title}`} loading="lazy" />
        <div className="play-badge" aria-hidden>▶</div>
      </div>

      <header className="video-head">
        <h3 className="video-title">{video.title}</h3>
        <div className="video-meta">
          <span className="chip">{video.source}</span>
          {video.lang?.map(l => <span key={l} className="chip muted">{l.toUpperCase()}</span>)}
          {video.hazards?.slice(0,2).map(h => <span key={h} className="chip soft">{h}</span>)}
        </div>
      </header>

      <div className="video-actions">
        <button className="btn" onClick={onPlay} aria-label={`Play ${video.title}`}>Play</button>
        <label className="watch-toggle">
          <input type="checkbox" checked={watched || false} onChange={e => onToggleWatched(e.target.checked)} />
          <span>Mark as watched</span>
        </label>
      </div>
    </article>
  );
}
