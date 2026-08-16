"use client";

import { profile } from "../app/content";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="cta">
          <span className="eyebrow">Let&apos;s talk</span>
          <h2 className="big">
            Building something in<br />
            <em>fintech, credit, or financial wellbeing?</em>
          </h2>
          <p className="sub">
            I&apos;m most useful where messy financial data meets a decision that matters.
          </p>
          <div className="row">
            <a className="btn primary" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
        <div className="base mono">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </div>
      <style jsx>{`
        footer { padding: clamp(80px, 11vw, 150px) 0 44px; border-top: 1px solid var(--rule); }
        .big {
          font-family: var(--display);
          font-weight: 300;
          font-size: clamp(34px, 6vw, 68px);
          line-height: 1.02;
          letter-spacing: -0.02em;
          margin-top: 20px;
        }
        .big em { font-style: italic; color: var(--green-bright); font-weight: 340; }
        .sub { color: var(--muted); margin-top: 22px; font-size: 18px; max-width: 50ch; }
        .row { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 40px; }
        .base {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: clamp(60px, 9vw, 110px);
          padding-top: 24px;
          border-top: 1px solid var(--rule);
          color: var(--muted-2);
          font-size: 12px;
          letter-spacing: 0.04em;
        }
      `}</style>
    </footer>
  );
}
