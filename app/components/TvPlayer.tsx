"use client";

import { useEffect, useRef, useState } from "react";

type Chapter = { t: number; title: string; img: string };

const fmt = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function TvPlayer({ src, poster, chapters }: { src: string; poster: string; chapters: Chapter[] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);

  // Metadata often loads before React hydrates, so onLoadedMetadata never fires: read it on mount.
  useEffect(() => {
    const v = ref.current;
    if (v && v.readyState >= 1) setDur(v.duration);
  }, []);

  const active = chapters.reduce((a, c, i) => (time >= c.t ? i : a), -1);
  const pct = dur ? (time / dur) * 100 : 0;

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };
  const jump = (t: number) => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = t;
    v.play();
  };
  const nextScene = () => jump(chapters[(active + 1) % chapters.length].t);
  const toggleMute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };
  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = ref.current;
    if (!v || !v.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    v.currentTime = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1) * v.duration;
  };

  return (
    <div className={`tv ${playing ? "is-playing" : ""}`}>
      <div className="tv-body">
        <div className="tv-screen">
          <video
            ref={ref}
            src={src}
            poster={poster}
            playsInline
            preload="metadata"
            onClick={toggle}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onSeeked={(e) => setTime(e.currentTarget.currentTime)}
            onDurationChange={(e) => setDur(e.currentTarget.duration)}
          />
          <span className="tv-scan" aria-hidden />
          <span className="tv-osd" aria-hidden>
            CH {String(Math.max(active, 0) + 1).padStart(2, "0")} · {active >= 0 ? chapters[active].title : "Banana Blawsome"}
          </span>
          {!playing && (
            <button className="tv-big-play" onClick={toggle}>
              <span>
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
                  <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                </svg>
              </span>
              {time > 0 ? "Resume" : "Play the commercial"}
            </button>
          )}
        </div>

        <div className="tv-side">
          <button className="knob" onClick={nextScene} aria-label="Next scene" style={{ "--r": `${pct * 2.7 - 135}deg` } as React.CSSProperties}>
            <i />
          </button>
          <small>Scene</small>
          <button className={`knob knob-sm ${muted ? "off" : ""}`} onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
            <i />
          </button>
          <small>{muted ? "Muted" : "Sound"}</small>
          <span className="grille" aria-hidden />
          <span className="tv-led" aria-hidden />
        </div>

        <div className="tv-controls">
          <button onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            {playing ? (
              <svg viewBox="0 0 24 24" width="18" height="18"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            )}
          </button>
          <div className="progress" onClick={seek} role="presentation">
            <span style={{ width: `${pct}%` }} />
            {dur > 0 && chapters.map((c) => <i key={c.t} style={{ left: `${(c.t / dur) * 100}%` }} />)}
          </div>
          <span className="tv-time">
            {fmt(time)} / {fmt(dur)}
          </span>
          <button onClick={() => ref.current?.requestFullscreen()} aria-label="Full screen">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </div>
      <div className="tv-legs" aria-hidden>
        <i />
        <i />
      </div>

      <div className="filmstrip">
        <div className="filmstrip-track">
          {chapters.map((c, i) => (
            <button key={c.t} className={`frame ${i === active ? "on" : ""}`} onClick={() => jump(c.t)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt="" loading="lazy" />
              <span>
                <b>{fmt(c.t)}</b> {c.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
