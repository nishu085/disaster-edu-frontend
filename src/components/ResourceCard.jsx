import React from 'react';

export default function ResourceCard({ item }) {
  return (
    <a className="resource-card card card-hover" href={item.url} target="_blank" rel="noreferrer">
      <div className="resource-top">
        <span className="resource-emoji" aria-hidden>{item.emoji}</span>
        <span className="chip">{item.badge}</span>
      </div>
      <h3 className="resource-title">{item.name}</h3>
      <p className="resource-summary">{item.summary}</p>
      <span className="resource-visit">Visit site ↗</span>
    </a>
  );
}
