"use client";

import { useEffect, useRef } from "react";

// Words light up one by one as the block scrolls through the viewport.
// JS only publishes progress as --p; each word's brightness is computed in CSS.
export default function ScrollWords({ text, accent = [] }: { text: string; accent?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top enters at 85% of the screen, 1 when the bottom reaches 50%
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      el.style.setProperty("--p", Math.min(Math.max(p, 0), 1).toFixed(3));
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
  }, []);

  return (
    <p className="scroll-words" ref={ref} aria-label={text} style={{ "--n": words.length } as React.CSSProperties}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden
          className={accent.includes(w.replace(/[.,]/g, "")) ? "accent" : undefined}
          style={{ "--i": i } as React.CSSProperties}
        >
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
