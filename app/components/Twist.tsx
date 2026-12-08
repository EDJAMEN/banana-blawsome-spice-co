"use client";

import { useEffect, useRef, useState } from "react";

type Pack = { size: string; detail: string; price: string; pick: string };
type Stat = { value: string; label: string };

// Counts the number inside a string ("86%", "₱220") up from 0 the first time it scrolls into view.
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const m = value.match(/^(\D*)(\d+)(\D*)$/);
    const el = ref.current;
    if (!m || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, num, post] = m;
    const end = Number(num);
    setText(`${pre}0${post}`);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        const k = Math.min((now - t0) / 1400, 1);
        setText(`${pre}${Math.round(end * (1 - Math.pow(1 - k, 3)))}${post}`);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} aria-label={value}>
      {text}
    </span>
  );
}

export default function Twist({ packs, picks, stats }: { packs: Pack[]; picks: Stat[]; stats: Stat[] }) {
  const ref = useRef<HTMLDivElement>(null);

  // Pinned intro: JS publishes scroll progress as --p, CSS choreographs the lines.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(Math.max(-r.top / span, 0), 1) : 1;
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
    <section className="twist" id="twist">
      <div className="tw-scroll" ref={ref}>
        <div className="tw-sticky">
          <div className="tw-screen">
            <span className="tw-heat" aria-hidden />
            <span className="tw-embers" aria-hidden>
              {Array.from({ length: 18 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    left: `${(i * 37) % 100}%`,
                    animationDelay: `${(i * 0.53) % 4}s`,
                    animationDuration: `${3.5 + ((i * 7) % 5) * 0.5}s`,
                  }}
                />
              ))}
            </span>

            <p className="eyebrow light tw-eyebrow">Market research · the twist</p>

            <p className="tw-line tw-l1">
              You just met the <b>₱50 tub</b>.<i className="tw-strike" aria-hidden />
            </p>
            <p className="tw-line tw-l2">Plot twist.</p>
            <h2 className="tw-line tw-l3">
              <span>The next patty is</span>
              <em>barbecue.</em>
            </h2>

            <span className="tw-hint" aria-hidden>
              Keep scrolling
            </span>
          </div>
        </div>
      </div>

      <div className="section product">
        <div className="product-inner twist-inner">
          <div className="twist-copy" data-reveal>
            <p className="eyebrow light">What 50 people told us</p>
            <h2>
              Bigger packs, <em>smoky</em> flavor.
            </h2>
            <p className="muted-light">
              Our 59-page market research was not about the tub you just saw. It tested what comes next: a
              barbecue-flavored banana blossom patty in bigger packs for families and resellers. We asked 50 people in
              Maramag, Bukidnon what they would pay and how they want it packed.
            </p>
            <div className="twist-actions">
              <a href="/docs/market-research.pdf" target="_blank" rel="noopener" className="pill pill-light">
                Read the market research
              </a>
              <span className="twist-note">Survey answers show intent, not sales. Next step: a small market test.</span>
            </div>
          </div>

          <div className="twist-packs" data-reveal>
            {packs.map((t) => (
              <div className="twist-pack" key={t.size}>
                <span className="twist-tag">Coming next</span>
                <p className="twist-size">{t.size}</p>
                <p className="twist-detail">{t.detail}</p>
                <p className="twist-price">
                  <CountUp value={t.price} />
                </p>
                <p className="twist-pick">{t.pick}</p>
              </div>
            ))}
            {picks.map((t) => (
              <div className="twist-chip" key={t.label}>
                <b>
                  <CountUp value={t.value} />
                </b>{" "}
                {t.label}
              </div>
            ))}
          </div>

          <div className="research-stats twist-stats" data-reveal>
            {stats.map((r) => (
              <div key={r.label}>
                <p className="rs-v">
                  <CountUp value={r.value} />
                </p>
                <p className="rs-l">{r.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
