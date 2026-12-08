"use client";

import { useState } from "react";

type Doc = { file: string; title: string; desc: string; pages: number; date: string };

// Hover (or tap/focus) a panel to stretch it open; the others squeeze to make room.
export default function DocAccordion({ docs }: { docs: Doc[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="acc">
      {docs.map((d, i) => (
        <article
          key={d.file}
          className={`acc-panel acc-${i % 5} ${i === open ? "open" : ""}`}
          onMouseEnter={() => setOpen(i)}
          onFocus={() => setOpen(i)}
          onClick={() => setOpen(i)}
          tabIndex={0}
        >
          <div className="acc-closed" aria-hidden={i === open}>
            <span className="acc-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="acc-vtitle">{d.title}</span>
          </div>

          <div className="acc-body">
            <div className="acc-paper">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/page-${d.file}.jpg`} alt={`A page from the ${d.title} report`} loading="lazy" />
            </div>
            <div className="acc-info">
              <span className="acc-num">
                {String(i + 1).padStart(2, "0")} · PDF · {d.pages} {d.pages === 1 ? "page" : "pages"} · {d.date}
              </span>
              <h3>{d.title}</h3>
              <p>{d.desc}</p>
              <div className="acc-actions">
                <a href={`/docs/${d.file}.pdf`} target="_blank" rel="noopener" className="pill pill-light" tabIndex={i === open ? 0 : -1}>
                  Open PDF
                </a>
                <a href={`/docs/${d.file}.pdf`} download className="pill pill-ghost" tabIndex={i === open ? 0 : -1}>
                  Download
                </a>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
