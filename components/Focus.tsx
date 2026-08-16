"use client";

import { focusAreas } from "../app/content";
import Reveal from "./Reveal";

export default function Focus() {
  return (
    <section id="focus">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">What I work on</span>
          <h2 className="section-title">Three questions in financial data<br />I keep coming back to.</h2>
        </div>
        <div className="cols">
          {focusAreas.map((f, i) => (
            <Reveal key={f.k} delay={i * 90}>
              <div className="col">
                <span className="mono k">{f.k}</span>
                <h3 className="t">{f.title}</h3>
                <p className="b">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style jsx>{`
        .cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; background: var(--rule); border: 1px solid var(--rule); border-radius: 16px; overflow: hidden; }
        .col { background: var(--ink); padding: clamp(26px, 3vw, 40px); height: 100%; transition: background 0.3s ease; }
        .col:hover { background: var(--ink-2); }
        .k { color: var(--amber); font-size: 14px; letter-spacing: 0.1em; }
        .t { font-family: var(--display); font-weight: 400; font-size: 23px; margin: 18px 0 0; letter-spacing: -0.01em; }
        .b { color: var(--muted); margin-top: 14px; font-size: 15.5px; line-height: 1.6; }
        @media (max-width: 780px) { .cols { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
