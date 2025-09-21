import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Props: title, subtitle, to, emoji, accent (css color token)
 * If "to" includes "#", we use a normal <a> so it scrolls to an anchor.
 */
export default function FeatureTile({ title, subtitle, to, emoji = "⭐", accent = "var(--brand)" }) {
  const isHash = typeof to === 'string' && to.includes('#');
  const Inner = (
    <div className="feature-tile" style={{ borderTopColor: accent }}>
      <div className="feature-emoji" aria-hidden>{emoji}</div>
      <div className="feature-content">
        <h3 className="feature-title">{title}</h3>
        <p className="feature-sub">{subtitle}</p>
        <span className="feature-cta">Explore →</span>
      </div>
    </div>
  );
  return isHash ? <a href={to} className="feature-link">{Inner}</a> : <Link to={to} className="feature-link">{Inner}</Link>;
}
