"use client";

import { projects, type Project } from "../app/content";
import Reveal from "./Reveal";

function FlagshipCard({ p, idx }: { p: Project; idx: number }) {
  return (
    <Reveal className="flag" delay={idx * 60}>
      <article className="card">
        <div className="card-left">
          <div className="card-top">
            <span className="mono card-name">{p.name}</span>
            {p.metric && (
              <div className="metric">
                <span className="mono metric-val">{p.metric.value}</span>
                <span className="metric-label">{p.metric.label}</span>
              </div>
            )}
          </div>
          <div className="card-role">{p.role}</div>
          <div className="mono card-meta">
            {p.period} · {p.domain}
          </div>
          <p className="card-summary">{p.summary}</p>
          <ul className="hl">
            {p.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
          <div className="stack">
            {p.stack.map((s) => (
              <span key={s} className="chip mono">
                {s}
              </span>
            ))}
          </div>
        </div>
      </article>
      <style jsx>{`
        .card {
          background: linear-gradient(165deg, var(--ink-2), rgba(15, 41, 66, 0.5));
          border: 1px solid var(--rule-strong);
          border-radius: 18px;
          padding: clamp(26px, 3.5vw, 44px);
          transition: border-color 0.3s ease, transform 0.3s ease;
        }
        .card:hover { border-color: rgba(39, 160, 116, 0.55); transform: translateY(-3px); }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          flex-wrap: wrap;
        }
        .card-name {
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 500;
          color: var(--paper);
          letter-spacing: -0.01em;
        }
        .metric { text-align: right; display: flex; flex-direction: column; }
        .metric-val { font-size: 30px; color: var(--amber); font-weight: 500; line-height: 1; }
        .metric-label {
          font-size: 11px; color: var(--muted-2); font-family: var(--mono);
          letter-spacing: 0.1em; text-transform: uppercase; margin-top: 6px;
        }
        .card-role {
          font-family: var(--display);
          font-style: italic;
          font-size: 20px;
          color: var(--green-bright);
          margin-top: 10px;
        }
        .card-meta { color: var(--muted-2); font-size: 12.5px; margin-top: 8px; letter-spacing: 0.03em; }
        .card-summary { color: var(--muted); margin-top: 18px; max-width: 68ch; }
        .hl { list-style: none; margin: 22px 0 0; display: grid; gap: 12px; }
        .hl li {
          position: relative;
          padding-left: 22px;
          color: var(--paper);
          font-size: 15.5px;
          line-height: 1.5;
        }
        .hl li::before {
          content: "→";
          position: absolute;
          left: 0;
          color: var(--green-bright);
          font-family: var(--mono);
        }
        .stack { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
        .chip {
          font-size: 12px;
          padding: 6px 11px;
          border: 1px solid var(--rule-strong);
          border-radius: 7px;
          color: var(--muted);
        }
      `}</style>
    </Reveal>
  );
}

function SecondaryCard({ p, idx }: { p: Project; idx: number }) {
  return (
    <Reveal delay={idx * 60}>
      <article className="scard">
        <div className="scard-top">
          <span className="mono scard-name">{p.name}</span>
          {p.metric && <span className="mono scard-metric">{p.metric.value}</span>}
        </div>
        <div className="scard-role">{p.role}</div>
        <div className="mono scard-meta">{p.period}</div>
        <div className="scard-domain">{p.domain}</div>
        <p className="scard-summary">{p.summary}</p>
        <div className="scard-stack">
          {p.stack.map((s) => (
            <span key={s} className="mono schip">
              {s}
            </span>
          ))}
        </div>
      </article>
      <style jsx>{`
        .scard {
          background: rgba(15, 41, 66, 0.35);
          border: 1px solid var(--rule);
          border-radius: 16px;
          padding: 28px;
          height: 100%;
          transition: border-color 0.3s ease, transform 0.3s ease;
        }
        .scard:hover { border-color: var(--rule-strong); transform: translateY(-3px); }
        .scard-top { display: flex; justify-content: space-between; align-items: baseline; }
        .scard-name { font-size: 22px; font-weight: 500; color: var(--paper); }
        .scard-metric { font-size: 18px; color: var(--amber); }
        .scard-role {
          font-family: var(--display); font-style: italic; font-size: 17px;
          color: var(--green-bright); margin-top: 8px;
        }
        .scard-meta { color: var(--muted-2); font-size: 12px; margin-top: 6px; }
        .scard-domain { color: var(--muted); font-size: 13.5px; margin-top: 10px; }
        .scard-summary { color: var(--muted); font-size: 14.5px; margin-top: 14px; line-height: 1.55; }
        .scard-stack { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 18px; }
        .schip {
          font-size: 11px; padding: 5px 9px; border: 1px solid var(--rule);
          border-radius: 6px; color: var(--muted-2);
        }
      `}</style>
    </Reveal>
  );
}

export default function Work() {
  const flags = projects.filter((p) => p.flagship);
  const rest = projects.filter((p) => !p.flagship);

  return (
    <section id="work">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title">
            Five ways I&apos;ve turned<br />data into financial decisions.
          </h2>
          <p className="lead">
            From credit-readiness scores for thin-file borrowers to the governed pipelines
            underneath them — each project is a piece of the same thesis.
          </p>
        </div>

        <div className="flags">
          {flags.map((p, i) => (
            <FlagshipCard key={p.name} p={p} idx={i} />
          ))}
        </div>

        <div className="rest-head mono">// foundations</div>
        <div className="grid">
          {rest.map((p, i) => (
            <SecondaryCard key={p.name} p={p} idx={i} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .flags { display: grid; gap: 22px; }
        .rest-head {
          color: var(--muted-2);
          font-size: 13px;
          letter-spacing: 0.1em;
          margin: 56px 0 20px;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--rule);
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
        }
        @media (max-width: 720px) {
          .grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
