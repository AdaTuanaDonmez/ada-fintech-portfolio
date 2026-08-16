"use client";

import { useEffect, useRef, useState } from "react";
import { profile, heroReadouts } from "../app/content";

// A small animated "score climbing" arc — the signature motif.
// Represents a credit-readiness score rising from thin-file to trusted.
function ScoreArc() {
  const [score, setScore] = useState(0);
  const target = 742;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setScore(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1900;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setScore(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pct = score / 850;
  const R = 128;
  const C = Math.PI * R; // half-circle circumference
  const dash = C * pct;

  return (
    <div className="arc">
      <svg viewBox="0 0 300 172" width="100%" role="img" aria-label={`Credit-readiness score ${score}`}>
        {/* track */}
        <path
          d="M 22 160 A 128 128 0 0 1 278 160"
          fill="none"
          stroke="var(--rule-strong)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* progress */}
        <path
          d="M 22 160 A 128 128 0 0 1 278 160"
          fill="none"
          stroke="url(#g)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${C}`}
        />
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--green)" />
            <stop offset="1" stopColor="var(--green-bright)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="arc-center">
        <span className="mono arc-score">{score}</span>
        <span className="arc-label">credit-readiness</span>
      </div>
      <style jsx>{`
        .arc { position: relative; width: 300px; max-width: 100%; }
        .arc-center {
          position: absolute;
          left: 0; right: 0; bottom: 4px;
          display: flex; flex-direction: column; align-items: center;
        }
        .arc-score { font-size: 52px; line-height: 1; color: var(--paper); font-weight: 500; }
        .arc-label {
          font-family: var(--mono); font-size: 11px; letter-spacing: 0.18em;
          text-transform: uppercase; color: var(--muted-2); margin-top: 6px;
        }
      `}</style>
    </div>
  );
}

// Cycling readout that ticks through the hero stats.
function Ticker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % heroReadouts.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="ticker" aria-live="polite">
      <span className="mono tick-val">{heroReadouts[i].value}</span>
      <span className="tick-label">{heroReadouts[i].label}</span>
      <div className="ticker-dots">
        {heroReadouts.map((_, k) => (
          <span key={k} className={k === i ? "dot on" : "dot"} />
        ))}
      </div>
      <style jsx>{`
        .ticker { display: flex; align-items: baseline; gap: 16px; flex-wrap: wrap; }
        .tick-val { font-size: 30px; color: var(--amber); font-weight: 500; min-width: 96px; }
        .tick-label { color: var(--muted); font-size: 15px; }
        .ticker-dots { display: flex; gap: 6px; margin-left: 4px; flex-basis: 100%; margin-top: 12px; }
        .dot { width: 22px; height: 3px; border-radius: 2px; background: var(--rule-strong); transition: background 0.3s; }
        .dot.on { background: var(--amber); }
      `}</style>
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <header className="hero" ref={ref}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Data Scientist · Behavioral Finance</span>
          <h1 className="hero-title">
            Financial data,<br />
            <em>read like a story.</em>
          </h1>
          <p className="hero-tag">{profile.tagline}</p>
          <div className="hero-meta mono">
            <span>{profile.location}</span>
          </div>
          <div className="hero-cta">
            <a className="btn primary" href="#work">View the work</a>
            <a className="btn ghost" href={`mailto:${profile.email}`}>Get in touch</a>
          </div>
        </div>

        <div className="hero-panel">
          <div className="panel-inner">
            <ScoreArc />
            <div className="panel-rule" />
            <Ticker />
          </div>
          <div className="panel-tag mono">// live portfolio readout</div>
        </div>
      </div>

      <a href="#focus" className="scroll-hint mono" aria-label="Scroll down">
        scroll ↓
      </a>

      <style jsx>{`
        .hero {
          position: relative;
          padding: clamp(96px, 15vh, 168px) 0 clamp(56px, 8vh, 96px);
          overflow: hidden;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(32px, 5vw, 72px);
          align-items: center;
        }
        .hero-title {
          font-family: var(--display);
          font-weight: 300;
          font-size: clamp(44px, 8vw, 92px);
          line-height: 0.98;
          letter-spacing: -0.02em;
          margin: 26px 0 0;
        }
        .hero-title em { font-style: italic; color: var(--green-bright); font-weight: 340; }
        .hero-tag { color: var(--muted); font-size: clamp(17px, 2vw, 20px); max-width: 46ch; margin-top: 26px; }
        .hero-meta { margin-top: 22px; color: var(--muted-2); font-size: 13px; letter-spacing: 0.04em; }
        .hero-cta { display: flex; gap: 14px; margin-top: 38px; flex-wrap: wrap; }

        .panel-inner {
          background: linear-gradient(160deg, var(--ink-2), var(--ink-3));
          border: 1px solid var(--rule-strong);
          border-radius: 20px;
          padding: 40px 32px 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 26px;
          box-shadow: 0 30px 80px -40px rgba(0, 0, 0, 0.7);
        }
        .panel-rule { width: 100%; height: 1px; background: var(--rule); }
        .panel-tag { color: var(--muted-2); font-size: 11px; margin-top: 14px; text-align: right; }

        .scroll-hint {
          position: absolute;
          left: 50%; bottom: 22px; transform: translateX(-50%);
          color: var(--muted-2); font-size: 12px; letter-spacing: 0.14em;
          animation: bob 2.4s ease-in-out infinite;
        }
        @keyframes bob { 0%, 100% { transform: translate(-50%, 0); } 50% { transform: translate(-50%, 6px); } }

        @media (max-width: 860px) {
          .hero-grid { grid-template-columns: 1fr; }
          .hero-panel { order: -1; max-width: 400px; }
          .scroll-hint { display: none; }
        }
      `}</style>
    </header>
  );
}
