import React from 'react';
import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar.jsx';

export default function DisasterCard({ item, percent }) {
  return (
    <article className="card card-hover" style={{ borderTopColor: item.color }}>
      <header className="card-head">
        <div className="emoji" aria-hidden>{item.emoji}</div>
        <h3 className="card-title">{item.name}</h3>
      </header>
      <p className="card-desc">{item.summary}</p>
      <ProgressBar percent={percent} label={`${item.name} progress`} />
      <div className="card-actions">
        <Link to={`/module/${item.id}`} className="btn primary" aria-label={`Open ${item.name} module`}>
          Start / Continue
        </Link>
      </div>
    </article>
  );
}
