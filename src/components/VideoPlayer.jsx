import React, { useEffect } from 'react';

/**
 * Props: video { ytId, title }, onClose()
 * Uses youtube-nocookie.com and enables captions by default where available.
 */
export default function VideoPlayer({ video, onClose }) {
  useEffect(() => {
    const onEsc = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [onClose]);

  if (!video) return null;

  const src = `https://www.youtube-nocookie.com/embed/${video.ytId}?rel=0&modestbranding=1&cc_load_policy=1`;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={`Playing ${video.title}`}>
      <div className="modal-content">
        <div className="modal-bar">
          <strong>{video.title}</strong>
          <button className="btn" onClick={onClose} aria-label="Close video">Close ✕</button>
        </div>
        <div className="embed-wrap">
          <iframe
            width="560" height="315" src={src} title={video.title}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <p className="muted small">
          This video is embedded from YouTube. Viewing is subject to YouTube’s Terms of Service.
        </p>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </div>
  );
}
