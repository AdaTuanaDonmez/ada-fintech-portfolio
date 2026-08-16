// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Ada Tuana Dönmez",
  role: "Data Scientist — Behavioral Finance",
  tagline:
    "I turn financial and behavioral data into decisions — credit-readiness scores, spending insight, and risk signals for the people banks tend to overlook.",
  location: "Istanbul · New York (relocating)",
  email: "ada@uni.minerva.edu",
  linkedin: "https://www.linkedin.com/in/ada-tuana-d%C3%B6nmez-1a0052239/",
  github: "https://github.com/AdaTuanaDonmez",
};

// Numbers that scroll through the hero — the "language" of the page.
export const heroReadouts = [
  { value: "$300K", label: "revenue lift identified at Monay" },
  { value: "8", label: "life-stage borrower personas modeled" },
  { value: "1,000+", label: "financial documents structured into data" },
  { value: "6", label: "countries of professional experience" },
];

export const focusAreas = [
  {
    k: "01",
    title: "Behavioral credit scoring",
    body: "Building credit-readiness signals for borrowers with thin or no banking history — Bayesian tiering, behavioral features, and reject inference, so a score reflects how someone actually manages money.",
  },
  {
    k: "02",
    title: "Financial wellbeing & personalization",
    body: "Turning transaction data into needs-vs-wants insight and life-stage segmentation, so financial guidance meets people where they actually are.",
  },
  {
    k: "03",
    title: "Compliant financial data engineering",
    body: "Structuring sensitive financial and personal data into governed, queryable, audit-ready datasets — KVKK / GDPR-grade — with the pipelines and validation to trust the outputs.",
  },
];

export type Project = {
  name: string;
  role: string;
  period: string;
  domain: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metric?: { value: string; label: string };
  flagship?: boolean;
  link?: string;
};

export const projects: Project[] = [
  {
    name: "Monay",
    role: "Data Scientist & Strategist",
    period: "Jun 2026 — Present",
    domain: "Behavioral finance · financial wellbeing fintech",
    flagship: true,
    metric: { value: "$300K", label: "revenue lift identified" },
    summary:
      "A financial-wellbeing platform for the Turkish market. I work across the behavioral credit score, borrower segmentation, and the data foundation underneath both.",
    highlights: [
      "Proposed methodology for the Monay Score, a behavioral credit-readiness score for underserved borrowers — Bayesian tiering, new behavioral signals, and reject inference.",
      "Built a segmentation framework of eight life-stage personas to drive a banking-partner presentation and in-app personalization.",
      "Engineered a KVKK-compliant external-data-sharing catalog from the internal database, structuring sensitive data and escalating security findings to engineering.",
      "Integrated LLM pipelines to automate data cataloging and review, cutting review time by 60%.",
    ],
    stack: ["Python", "SQL", "Behavioral scoring", "LLM pipelines", "KVKK / GDPR"],
  },
  {
    name: "TrustLedger",
    role: "Co-Founder & CTO",
    period: "Oct 2025 — Present",
    domain: "SME lending · blockchain-verified credit",
    flagship: true,
    metric: { value: "0→1", label: "prototype shipped" },
    summary:
      "Blockchain-verified credit passports and dynamic risk scoring for small businesses with thin banking histories — a credit signal a borrower can own and carry.",
    highlights: [
      "Built the Python backend: rule-based risk-scoring logic and a data model for thin-file borrowers.",
      "Designed Docker-containerized pipelines that ingest and structure financial data into credit signals.",
      "Led Agile sprints across a 4-person cross-functional team, shipping every two weeks.",
    ],
    stack: ["Python", "Docker", "Risk modeling", "Blockchain"],
  },
  {
    name: "AI Money Guardian",
    role: "Founder & Developer",
    period: "Apr 2025 — Present",
    domain: "Behavioral spending · financial inclusion",
    flagship: true,
    metric: { value: "10+", label: "spending categories analyzed" },
    summary:
      "An AI-powered app that reads spending behavior to surface needs-vs-wants insight — built for immigrant women navigating a new financial system.",
    highlights: [
      "Built a Python anomaly-detection system (pandas, NumPy) analyzing behavior across 10+ categories.",
      "Designed the SQL schema and backend from scratch for real-time retrieval across variable data volumes.",
      "Integrated LLM pipelines that replaced three manual workflows.",
    ],
    stack: ["Python", "pandas", "NumPy", "SQL", "Flask", "Firebase"],
  },
  {
    name: "House Novel",
    role: "Data Scientist",
    period: "Jun — Dec 2024",
    domain: "Real estate data · marketing intelligence",
    metric: { value: "1,000+", label: "documents structured" },
    summary:
      "Automated the pipeline that turns messy historical property records into clean, queryable marketing intelligence.",
    highlights: [
      "Engineered Python ETL pipelines transforming 1,000+ scanned documents into structured datasets.",
      "Validated pipeline outputs for accuracy and managed three concurrent workstreams over a six-month remote engagement.",
    ],
    stack: ["Python", "ETL", "Data validation"],
  },
  {
    name: "LnData",
    role: "Data Science & Compliance Intern",
    period: "Sep — Dec 2024",
    domain: "Enterprise data clean room · privacy",
    metric: { value: "3+", label: "client deployments" },
    summary:
      "Privacy-preserving, secure data exchange infrastructure — the governance layer that lets regulated data move safely between parties.",
    highlights: [
      "Contributed to trust and security infrastructure across 3+ client deployments.",
      "Documented risk-analysis and data-validation findings for senior engineers in a multinational team.",
    ],
    stack: ["Data governance", "Security", "Privacy engineering"],
  },
];

export const skills = [
  { group: "Languages & data", items: ["SQL", "Python", "pandas", "NumPy", "ETL & pipelines", "SQL / NoSQL"] },
  { group: "Finance & modeling", items: ["Behavioral scoring", "Credit-readiness", "Risk modeling", "Segmentation", "Reject inference", "Bayesian tiering"] },
  { group: "AI & automation", items: ["LLM integration", "RAG pipelines", "Prompt engineering", "Anomaly detection", "Workflow automation"] },
  { group: "Governance & tools", items: ["KVKK / GDPR", "Data validation", "Docker", "Google Cloud", "Git", "Tableau"] },
];

export const timeline = [
  { year: "2026", event: "Data Scientist & Strategist, Monay — behavioral credit scoring & segmentation" },
  { year: "2026", event: "Student Awardee, Global Summit of Women — scholarship, women's economic empowerment" },
  { year: "2025", event: "Founded AI Money Guardian; co-founded TrustLedger" },
  { year: "2024", event: "Data science roles at House Novel & LnData (US · Taiwan)" },
  { year: "2022", event: "1st Place, Zayed Sustainability Prize — led a 5-person team" },
];

export const education = {
  school: "Minerva University",
  degree: "B.S. Computational Sciences & Social Sciences",
  detail: "Expected 2027 · a global program across seven cities",
  note: "Native Turkish speaker with professional experience across the US, Taiwan, South Korea, Argentina, India, and Germany.",
};
