import React from 'react';

/** Simple, accessible progress bar */
export default function ProgressBar({ percent, label }) {
  return (
    <div className="progress-wrap" aria-label={label}>
      <div className="progress-bar" role="progressbar"
        aria-valuemin="0" aria-valuemax="100" aria-valuenow={percent}
        title={`${percent}%`}>
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <span className="progress-text">{percent}%</span>
    </div>
  );
}
