"use client";

import { useEffect, useRef, useState } from "react";

const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function RadioPlayer({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);

  // Metadata often loads before React hydrates, so onLoadedMetadata never fires: read it on mount.
  useEffect(() => {
    const v = ref.current;
    if (v && v.readyState >= 1) setDur(v.duration);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = ref.current;
    if (!v || !v.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    v.currentTime = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1) * v.duration;
  };

  const pct = dur ? (time / dur) * 100 : 0;

  return (
    <div className={`radio ${playing ? "is-playing" : ""}`}>
      <button className="record" onClick={toggle} aria-label={playing ? "Pause radio ad" : "Play radio ad"}>
        <span className="record-grooves" />
        <span className="record-label">
          <video
            ref={ref}
            src={src}
            poster="/images/radio-poster.jpg"
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onSeeked={(e) => setTime(e.currentTarget.currentTime)}
            onDurationChange={(e) => setDur(e.currentTarget.duration)}
          />
        </span>
        <span className="record-hole" />
      </button>

      <div className="radio-panel">
        <div className="radio-row">
          <button className="play-btn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            {playing ? (
              <svg viewBox="0 0 24 24" width="22" height="22"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            )}
          </button>
          <div className="eq" aria-hidden>
            {Array.from({ length: 28 }, (_, i) => (
              <i key={i} style={{ animationDelay: `${(i * 137) % 900}ms`, height: `${30 + ((i * 53) % 70)}%` }} />
            ))}
          </div>
          <span className="radio-time">
            {fmt(time)} / {fmt(dur)}
          </span>
        </div>
        <div className="progress" onClick={seek} role="presentation">
          <span style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
