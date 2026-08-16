"use client";

import { useEffect, useState } from "react";
import { profile } from "../app/content";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <nav className={solid ? "nav solid" : "nav"}>
      <div className="wrap bar">
        <a href="#top" className="brand mono">
          <span className="mark">{initials}</span>
          <span className="bname">{profile.name}</span>
        </a>
        <div className="links mono">
          <a href="#focus">Focus</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href={`mailto:${profile.email}`} className="nav-cta">
            Contact
          </a>
        </div>
      </div>
      <style jsx>{`
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          transition: background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
          border-bottom: 1px solid transparent;
        }
        .nav.solid {
          background: rgba(10, 31, 51, 0.82);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--rule);
        }
        .bar { display: flex; align-items: center; justify-content: space-between; height: 68px; }
        .brand { display: flex; align-items: center; gap: 12px; font-size: 14px; }
        .mark {
          display: grid;
          place-items: center;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: var(--green);
          color: var(--paper);
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0;
        }
        .bname { color: var(--paper); }
        .links { display: flex; align-items: center; gap: 26px; font-size: 13px; letter-spacing: 0.03em; }
        .links a { color: var(--muted); transition: color 0.2s ease; }
        .links a:hover { color: var(--paper); }
        .nav-cta {
          color: var(--amber) !important;
          border: 1px solid var(--rule-strong);
          padding: 8px 15px;
          border-radius: 8px;
          transition: border-color 0.2s ease;
        }
        .nav-cta:hover { border-color: var(--amber); }
        @media (max-width: 620px) {
          .bname { display: none; }
          .links { gap: 16px; }
        }
      `}</style>
    </nav>
  );
}
