import React from 'react';
import { Link } from 'react-router-dom';

const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export default function VideoMiniCard({ video }) {
  return (
    <Link to="/videos" className="vmini card card-hover" title={`Open video library: ${video.title}`}>
      <div className="vmini-thumb">
        <img src={ytThumb(video.ytId)} alt={`Thumbnail: ${video.title}`} loading="lazy" />
        <span className="vmini-play" aria-hidden>▶</span>
      </div>
      <div className="vmini-meta">
        <h4 className="vmini-title">{video.title}</h4>
        <div className="vmini-src">{video.source}</div>
      </div>
    </Link>
  );
}
