"use client";

import { useEffect, useRef, useState } from "react";

type Quad = { key: string; title: string; items: string[] };

// Pinned while you scroll through it; each card slides up over the previous one.
// JS only publishes scroll progress as --p; the motion itself lives in CSS.
export default function SwotStack({ quads }: { quads: Quad[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const t = span > 0 ? Math.min(Math.max(-r.top / span, 0), 1) : 0;
      const p = t * (quads.length - 1);
      el.style.setProperty("--p", p.toFixed(3));
      setActive(Math.round(p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [quads.length]);

  return (
    <div className="swot-scroll" ref={ref} style={{ height: `${quads.length * 85 + 15}vh` }}>
      <div className="swot-sticky">
        <div className="swot-side">
          <p className="eyebrow">SWOT analysis</p>
          <h2>
            Where we <em>stand</em>, honestly.
          </h2>
          <ol className="swot-letters">
            {quads.map((q, i) => (
              <li key={q.key} className={i === active ? "on" : i < active ? "done" : ""}>
                <b>{q.key}</b>
                <span>{q.title}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="swot-stage">
          {quads.map((q, i) => (
            <div className={`swot-card swot-${q.key}`} key={q.key} style={{ "--i": i } as React.CSSProperties}>
              <span className="swot-big" aria-hidden>
                {q.key}
              </span>
              <span className="swot-count">
                {String(i + 1).padStart(2, "0")} / {String(quads.length).padStart(2, "0")}
              </span>
              <h3>{q.title}</h3>
              <ul>
                {q.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
