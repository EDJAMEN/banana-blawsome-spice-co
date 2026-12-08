"use client";

import { useEffect, useRef } from "react";

// Pins the hero while you scroll through it and publishes progress as --p (0 → 1).
// Desktop only: on narrow screens the hero is taller than the viewport, so it scrolls normally.
export default function HeroPin({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wide = matchMedia("(min-width: 1001px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const span = el.offsetHeight - window.innerHeight;
      const p = wide.matches && span > 0 ? Math.min(Math.max(-el.getBoundingClientRect().top / span, 0), 1) : 0;
      el.style.setProperty("--p", p.toFixed(3));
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
    <div className="hero-scroll" ref={ref}>
      <div className="hero-sticky">{children}</div>
    </div>
  );
}
