"use client";

import { skills, timeline, education } from "../app/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Background</span>
          <h2 className="section-title">A computational scientist<br />who chose finance.</h2>
          <p className="lead">{education.note}</p>
        </div>

        <div className="layout">
          {/* Timeline */}
          <Reveal className="tl-wrap">
            <div className="tl">
              {timeline.map((t, i) => (
                <div className="row" key={i}>
                  <span className="mono yr">{t.year}</span>
                  <span className="ev">{t.event}</span>
                </div>
              ))}
              <div className="edu">
                <div className="mono edu-tag">// education</div>
                <div className="edu-school">{education.school}</div>
                <div className="edu-degree">{education.degree}</div>
                <div className="mono edu-detail">{education.detail}</div>
              </div>
            </div>
          </Reveal>

          {/* Skills */}
          <Reveal className="sk-wrap" delay={120}>
            <div className="skills">
              {skills.map((s) => (
                <div className="sgroup" key={s.group}>
                  <div className="mono sg-title">{s.group}</div>
                  <div className="items">
                    {s.items.map((it) => (
                      <span key={it} className="item">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <style jsx>{`
        .layout { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 5vw, 72px); }
        .tl { display: grid; gap: 0; }
        .row {
          display: grid;
          grid-template-columns: 62px 1fr;
          gap: 20px;
          padding: 18px 0;
          border-top: 1px solid var(--rule);
          align-items: baseline;
        }
        .row:first-child { border-top: none; }
        .yr { color: var(--amber); font-size: 14px; }
        .ev { color: var(--paper); font-size: 15.5px; line-height: 1.5; }
        .edu { margin-top: 30px; padding: 24px; border: 1px solid var(--rule); border-radius: 14px; background: rgba(15, 41, 66, 0.35); }
        .edu-tag { color: var(--muted-2); font-size: 11px; letter-spacing: 0.1em; }
        .edu-school { font-family: var(--display); font-size: 22px; margin-top: 10px; }
        .edu-degree { color: var(--muted); margin-top: 4px; font-size: 15px; }
        .edu-detail { color: var(--muted-2); font-size: 12px; margin-top: 10px; }

        .skills { display: grid; gap: 26px; align-content: start; }
        .sg-title { color: var(--green-bright); font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 12px; }
        .items { display: flex; flex-wrap: wrap; gap: 8px; }
        .item {
          font-size: 14px;
          padding: 8px 13px;
          border: 1px solid var(--rule-strong);
          border-radius: 8px;
          color: var(--paper);
          transition: border-color 0.25s ease, color 0.25s ease;
        }
        .item:hover { border-color: var(--amber); color: var(--amber); }

        @media (max-width: 820px) {
          .layout { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
