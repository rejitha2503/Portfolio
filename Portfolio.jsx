import React, { useState, useEffect, useRef } from "react";

/* ============================================================
   DESIGN TOKENS
   Ink/paper base, single indigo signal, single teal "verified" pulse.
   Display: Fraunces (serif, characterful) — Body: Inter — Mono: JetBrains Mono
   ============================================================ */
const T = {
  ink: "#0B0E14",
  inkSoft: "#13171F",
  paper: "#F7F8FA",
  paperDim: "#ECEEF2",
  slate: "#8B95A8",
  slateDim: "#5C6478",
  signal: "#5B6CFF",
  signalSoft: "#5B6CFF22",
  verified: "#2DD4BF",
  verifiedSoft: "#2DD4BF1A",
  line: "#1E2330",
};

function useReveal() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setShow(true)),
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, show];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, show] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms, transform 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ============================================================
   STATUS BADGE — the signature element.
   Every project/claim carries an honest provenance tag.
   This is a data analyst's portfolio: the design itself models
   data integrity rather than just claiming it.
   ============================================================ */
function StatusBadge({ status }) {
  const map = {
    live: { label: "VERIFIED · LIVE", color: T.verified, bg: T.verifiedSoft },
    repo: { label: "VERIFIED · REPO", color: T.verified, bg: T.verifiedSoft },
    wip: { label: "IN PROGRESS", color: "#F5A623", bg: "#F5A62322" },
    unverified: { label: "UNCONFIRMED LINK", color: T.slate, bg: "#8B95A822" },
  };
  const s = map[status] || map.repo;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10.5,
        fontWeight: 600,
        letterSpacing: "0.06em",
        color: s.color,
        background: s.bg,
        border: `1px solid ${s.color}40`,
        borderRadius: 20,
        padding: "4px 10px",
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: s.color,
          boxShadow: status === "live" ? `0 0 0 3px ${s.color}33` : "none",
        }}
      />
      {s.label}
    </span>
  );
}

function SectionLabel({ n, children }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 36 }}>
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          color: T.signal,
          letterSpacing: "0.1em",
        }}
      >
        {n}
      </span>
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 12,
          color: T.slate,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
        }}
      >
        {children}
      </span>
      <span style={{ flex: 1, height: 1, background: T.line }} />
    </div>
  );
}

/* ============================================================
   DATA — only verified/provided facts. WIP/unconfirmed flagged.
   ============================================================ */
const PROJECTS = [
  {
    title: "InsightForge",
    tagline: "AI Career Intelligence Dashboard",
    status: "repo",
    problem:
      "Students juggling internships and placement prep have no single place to see skill gaps, application progress, and next steps — everything lives in scattered notes and spreadsheets.",
    solution:
      "A dashboard concept built during a 30-day build challenge that consolidates career-readiness signals — skills, applications, and recommended next actions — into one view.",
    role: "Solo builder — concept, UI, and data structure",
    stack: ["Python", "Data Structuring", "Dashboard Design"],
    features: [
      "Single-view career readiness tracker",
      "Built under a 30-day daily-shipping constraint",
      "Designed for extension into a full AI-assisted advisor",
    ],
    challenges:
      "Scoping a meaningful daily deliverable inside a 30-day build cadence without sacrificing data structure quality.",
    results:
      "Shipped as part of an ongoing 30-day project series; repo structure and approach documented for future iteration.",
    repo: "https://github.com/rejitha2503/InsightForge",
    demo: null,
  },
  {
    title: "CodeAlpha — Data Analytics Internship",
    tagline: "Four-part applied analytics series",
    status: "repo",
    problem:
      "Real internship brief: demonstrate the full data analytics pipeline — from raw web data to a finished narrative — across four independent tasks.",
    solution:
      "Completed all four CodeAlpha Data Analytics tasks as separate, documented repositories: web scraping, exploratory data analysis, data visualization, and sentiment analysis.",
    role: "Sole contributor — internship deliverable",
    stack: ["Python", "Pandas", "Matplotlib/Seaborn", "NLP basics", "Web Scraping"],
    features: [
      "CodeAlpha_WebScraping — structured data extraction pipeline",
      "CodeAlpha_EDA — exploratory analysis with statistical summaries",
      "CodeAlpha_DataVisualization — chart-driven storytelling",
      "CodeAlpha_SentimentAnalysis — text classification on review/opinion data",
    ],
    challenges:
      "Maintaining consistent documentation quality across four separate repos delivered on an internship timeline.",
    results:
      "All four tasks completed and published with individual repos and corresponding LinkedIn write-ups.",
    repo: "https://github.com/rejitha2503/CodeAlpha_WebScraping",
    demo: null,
    multiRepo: [
      "https://github.com/rejitha2503/CodeAlpha_WebScraping",
      "https://github.com/rejitha2503/CodeAlpha_EDA",
      "https://github.com/rejitha2503/CodeAlpha_DataVisualization",
      "https://github.com/rejitha2503/CodeAlpha_Sentiment-Analysis",
    ],
  },
  {
    title: "HR Analysis Dashboard",
    tagline: "Power BI workforce insights",
    status: "repo",
    problem:
      "HR teams need a fast, visual way to read workforce trends instead of parsing raw spreadsheets.",
    solution:
      "An interactive Power BI dashboard that surfaces employee performance and workforce trend insights to support staffing decisions.",
    role: "Solo — data modeling and dashboard design",
    stack: ["Power BI", "DAX", "Data Modeling"],
    features: [
      "Employee performance breakdown by segment",
      "Workforce trend visualization",
      "Decision-support layout for non-technical stakeholders",
    ],
    challenges:
      "Translating raw HR fields into a layout a non-analyst manager could read in under a minute.",
    results: "Delivered as a self-contained Power BI file demonstrating end-to-end BI workflow.",
    repo: "https://github.com/rejitha2503",
    demo: null,
  },
  {
    title: "Movie Recommendation Website",
    tagline: "Preference-based suggestion engine",
    status: "live",
    problem: "Generic movie listings don't help users find what actually matches their taste.",
    solution:
      "A full-stack web app that recommends movies based on stated user preferences, combining a Python backend with an HTML/CSS/JS frontend.",
    role: "Solo developer — frontend and recommendation logic",
    stack: ["Python", "HTML", "CSS", "JavaScript"],
    features: [
      "Preference-based filtering",
      "Responsive frontend",
      "Clean separation of logic and presentation",
    ],
    challenges: "Balancing recommendation relevance with a simple, dependency-light stack.",
    results: "Working deployed demo; one of her earliest full-stack builds.",
    repo: "https://github.com/rejitha2503/movie-recommantation",
    demo: "https://github.com/rejitha2503/movie-recommantation",
  },
  {
    title: "Programming Knowledge Quiz",
    tagline: "Interactive skill-check platform",
    status: "live",
    problem: "Beginner coders need low-stakes, instant-feedback ways to test fundamentals.",
    solution:
      "A responsive quiz application with score calculation and instant feedback to help users practice and benchmark programming knowledge.",
    role: "Solo developer",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["MCQ engine with instant feedback", "Score tracking", "Mobile-responsive layout"],
    challenges: "Keeping state management clean using vanilla JS without a framework.",
    results: "Public, working demo used as a portfolio-ready frontend sample.",
    repo: "https://github.com/rejitha2503/programming-knowledge-quiz",
    demo: "https://github.com/rejitha2503/programming-knowledge-quiz",
  },
  {
    title: "Mentora",
    tagline: "AI Career Assistant",
    status: "wip",
    problem:
      "Students need ongoing, personalized career guidance — not a one-time chatbot session.",
    solution:
      "An AI-powered career assistant in active development, built on a modern full-stack architecture (Next.js, FastAPI, Supabase, Google OAuth).",
    role: "Solo full-stack builder",
    stack: ["Next.js", "FastAPI", "Supabase", "Google OAuth"],
    features: ["Auth and user accounts", "Career-guidance AI integration (in progress)"],
    challenges: "Currently mid-build — architecture and auth flow established, feature set still in progress.",
    results: "Work in progress — not yet feature-complete. Included to show current technical direction.",
    repo: null,
    demo: null,
  },
];

const CERTS = [
  { name: "Data Analytics", org: "NoviTech R&D Pvt. Ltd.", id: "DAIN14855", date: "Dec 2025 – Jan 2026" },
  { name: "Machine Learning", org: "NoviTech R&D Pvt. Ltd.", id: "MLIN10829", date: "Dec 2025 – Jan 2026" },
  { name: "Artificial Intelligence", org: "NoviTech R&D Pvt. Ltd.", id: "AIIN17265", date: "Dec 2025 – Jan 2026" },
  { name: "AI Fluency: Framework & Foundations", org: "Anthropic", id: null, date: "2026" },
];

const SKILLS = [
  { group: "Languages", items: ["Python", "SQL", "JavaScript", "HTML/CSS"] },
  { group: "Data & BI", items: ["Power BI", "Excel", "Pandas", "Data Visualization"] },
  { group: "Web", items: ["React", "Next.js", "FastAPI"] },
  { group: "Tools", items: ["Git/GitHub", "VS Code", "Canva", "Supabase"] },
];

/* ============================================================
   COMPONENTS
   ============================================================ */
function Nav() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Projects", "Skills", "Certifications", "Contact"];
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: `${T.ink}E6`,
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${T.line}`,
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <a
          href="#top"
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 19,
            color: T.paper,
            fontWeight: 600,
            textDecoration: "none",
            letterSpacing: "-0.01em",
          }}
        >
          Rejitha E.
        </a>
        <div style={{ display: "none", gap: 28 }} className="nav-links">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                color: T.slate,
                textDecoration: "none",
              }}
            >
              {l}
            </a>
          ))}
        </div>
        <button
          onClick={() => setOpen(!open)}
          style={{
            display: "block",
            background: "none",
            border: "none",
            color: T.paper,
            fontSize: 22,
            cursor: "pointer",
          }}
          className="nav-toggle"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "0 24px 20px",
            gap: 14,
          }}
        >
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 15,
                color: T.paper,
                textDecoration: "none",
              }}
            >
              {l}
            </a>
          ))}
        </div>
      )}
      <style>{`
        @media (min-width: 760px) {
          .nav-links { display: flex !important; }
          .nav-toggle { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

function Hero() {
  return (
    <header
      id="top"
      style={{
        padding: "100px 24px 80px",
        maxWidth: 1180,
        margin: "0 auto",
        position: "relative",
      }}
    >
      <Reveal>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            color: T.verified,
            background: T.verifiedSoft,
            border: `1px solid ${T.verified}40`,
            borderRadius: 20,
            padding: "5px 12px",
            marginBottom: 28,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.verified }} />
          Open to Data Analyst &amp; SWE internships
        </div>
      </Reveal>

      <Reveal delay={80}>
        <h1
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(40px, 7vw, 80px)",
            lineHeight: 1.03,
            color: T.paper,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            margin: 0,
            maxWidth: 880,
          }}
        >
          I turn messy data into decisions people can act on.
        </h1>
      </Reveal>

      <Reveal delay={160}>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "clamp(16px, 2vw, 19px)",
            color: T.slate,
            maxWidth: 640,
            marginTop: 28,
            lineHeight: 1.65,
          }}
        >
          Final-year Computer Science Engineering student at Unnamalai Institute of Technology,
          building toward a career as a Data Analyst. I work end-to-end — Python and SQL for the
          analysis, Power BI and Excel for the story, React and FastAPI when the insight needs to
          live in a product.
        </p>
      </Reveal>

      <Reveal delay={240}>
        <div style={{ display: "flex", gap: 16, marginTop: 40, flexWrap: "wrap" }}>
          <a
            href="#projects"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: T.ink,
              background: T.paper,
              padding: "13px 26px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            View projects
          </a>
          <a
            href="https://github.com/rejitha2503"
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: T.paper,
              border: `1px solid ${T.line}`,
              padding: "13px 26px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/rejitha25/"
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: T.paper,
              border: `1px solid ${T.line}`,
              padding: "13px 26px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            LinkedIn ↗
          </a>
        </div>
      </Reveal>
    </header>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: "60px 24px", maxWidth: 1180, margin: "0 auto" }}>
      <SectionLabel n="01">About</SectionLabel>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 60,
        }}
        className="about-grid"
      >
        <Reveal>
          <p
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "clamp(22px, 3vw, 30px)",
              lineHeight: 1.5,
              color: T.paper,
              fontWeight: 500,
              margin: 0,
            }}
          >
            I'm a final-year CSE student who got into data the way most analysts do — by
            getting curious about a spreadsheet nobody else wanted to clean up.
          </p>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              lineHeight: 1.75,
              color: T.slate,
              marginTop: 24,
            }}
          >
            That curiosity turned into a CodeAlpha Data Analytics internship — four real tasks,
            from web scraping to sentiment analysis — and a one-month multi-track internship at
            NoviTech R&D covering Data Analytics, Machine Learning, and AI. Outside of internships,
            I've been running my own 30-day build challenge: a new mini-project shipped every day,
            including an AI career dashboard and a placement-tracking tool automated with Pabbly
            Connect.
          </p>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              lineHeight: 1.75,
              color: T.slate,
              marginTop: 16,
            }}
          >
            I'm based in Kovilpatti, Tamil Nadu, graduating in 2026, and looking for a Data Analyst
            or Software Engineering internship where I can take that same habit — find the
            question worth asking, then answer it with data — into a real team.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div
            style={{
              border: `1px solid ${T.line}`,
              borderRadius: 14,
              padding: 28,
              background: T.inkSoft,
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: T.slate,
                letterSpacing: "0.1em",
                marginBottom: 18,
              }}
            >
              QUICK FACTS
            </div>
            {[
              ["Location", "Kovilpatti, Tamil Nadu, India"],
              ["Education", "B.E. CSE — Unnamalai Institute of Technology"],
              ["Graduating", "2026"],
              ["Focus", "Data Analytics · AI Automation · Full-Stack"],
              ["Languages", "English, Tamil"],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 16,
                  padding: "12px 0",
                  borderTop: `1px solid ${T.line}`,
                }}
              >
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 13,
                    color: T.slate,
                  }}
                >
                  {k}
                </span>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 13,
                    color: T.paper,
                    textAlign: "right",
                  }}
                >
                  {v}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <style>{`
        @media (max-width: 760px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={index * 70}>
      <div
        style={{
          border: `1px solid ${T.line}`,
          borderRadius: 16,
          padding: 28,
          background: T.inkSoft,
          transition: "transform 0.25s ease, border-color 0.25s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = T.signal + "60";
          e.currentTarget.style.transform = "translateY(-3px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = T.line;
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 24,
                color: T.paper,
                margin: 0,
                fontWeight: 600,
              }}
            >
              {p.title}
            </h3>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                color: T.signal,
                margin: "4px 0 0",
              }}
            >
              {p.tagline}
            </p>
          </div>
          <StatusBadge status={p.status} />
        </div>

        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 14.5,
            color: T.slate,
            lineHeight: 1.7,
            marginTop: 18,
          }}
        >
          {p.solution}
        </p>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 18 }}>
          {p.stack.map((s) => (
            <span
              key={s}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: T.slate,
                border: `1px solid ${T.line}`,
                borderRadius: 6,
                padding: "4px 9px",
              }}
            >
              {s}
            </span>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          style={{
            marginTop: 20,
            background: "none",
            border: "none",
            color: T.signal,
            fontFamily: "Inter, sans-serif",
            fontSize: 13.5,
            fontWeight: 600,
            cursor: "pointer",
            padding: 0,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {open ? "Hide case study" : "Read full case study"}
          <span style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
            ↓
          </span>
        </button>

        {open && (
          <div style={{ marginTop: 20, borderTop: `1px solid ${T.line}`, paddingTop: 20 }}>
            {[
              ["Problem", p.problem],
              ["My role", p.role],
              ["Challenges", p.challenges],
              ["Results", p.results],
            ].map(([k, v]) => (
              <div key={k} style={{ marginBottom: 14 }}>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10.5,
                    color: T.slate,
                    letterSpacing: "0.08em",
                    marginBottom: 4,
                  }}
                >
                  {k.toUpperCase()}
                </div>
                <div
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 14,
                    color: T.paper,
                    lineHeight: 1.65,
                    opacity: 0.9,
                  }}
                >
                  {v}
                </div>
              </div>
            ))}
            <div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10.5,
                  color: T.slate,
                  letterSpacing: "0.08em",
                  marginBottom: 6,
                }}
              >
                KEY FEATURES
              </div>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {p.features.map((f) => (
                  <li
                    key={f}
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 14,
                      color: T.paper,
                      opacity: 0.9,
                      lineHeight: 1.7,
                    }}
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {p.multiRepo ? (
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
                {p.multiRepo.map((r) => (
                  <a
                    key={r}
                    href={r}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 11.5,
                      color: T.ink,
                      background: T.paper,
                      borderRadius: 6,
                      padding: "7px 12px",
                      textDecoration: "none",
                    }}
                  >
                    {r.split("/").pop()} ↗
                  </a>
                ))}
              </div>
            ) : (
              <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 13,
                      fontWeight: 600,
                      color: T.ink,
                      background: T.paper,
                      borderRadius: 7,
                      padding: "9px 16px",
                      textDecoration: "none",
                    }}
                  >
                    View repository ↗
                  </a>
                )}
                {p.demo && p.demo !== p.repo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 13,
                      fontWeight: 600,
                      color: T.paper,
                      border: `1px solid ${T.line}`,
                      borderRadius: 7,
                      padding: "9px 16px",
                      textDecoration: "none",
                    }}
                  >
                    Live demo ↗
                  </a>
                )}
                {!p.repo && !p.demo && (
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 13,
                      color: T.slate,
                    }}
                  >
                    Links coming once shipped
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "60px 24px", maxWidth: 1180, margin: "0 auto" }}>
      <SectionLabel n="02">Featured Projects</SectionLabel>
      <Reveal>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 15,
            color: T.slate,
            marginTop: -16,
            marginBottom: 36,
            maxWidth: 600,
          }}
        >
          Every project below is labeled by what's actually verifiable — live demo, public repo,
          or in progress. No project is presented as finished unless it is.
        </p>
      </Reveal>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
          gap: 24,
        }}
      >
        {PROJECTS.map((p, i) => (
          <ProjectCard p={p} index={i} key={p.title} />
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "60px 24px", maxWidth: 1180, margin: "0 auto" }}>
      <SectionLabel n="03">Skills</SectionLabel>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
        }}
      >
        {SKILLS.map((s, i) => (
          <Reveal delay={i * 80} key={s.group}>
            <div
              style={{
                border: `1px solid ${T.line}`,
                borderRadius: 12,
                padding: 22,
                height: "100%",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: T.signal,
                  letterSpacing: "0.08em",
                  marginBottom: 14,
                }}
              >
                {s.group.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {s.items.map((it) => (
                  <span
                    key={it}
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 13.5,
                      color: T.paper,
                      background: T.inkSoft,
                      borderRadius: 6,
                      padding: "6px 11px",
                    }}
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" style={{ padding: "60px 24px", maxWidth: 1180, margin: "0 auto" }}>
      <SectionLabel n="04">Certifications</SectionLabel>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 18,
        }}
      >
        {CERTS.map((c, i) => (
          <Reveal delay={i * 70} key={c.name}>
            <div
              style={{
                border: `1px solid ${T.line}`,
                borderRadius: 12,
                padding: 22,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <StatusBadge status="repo" />
              <div
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: 17,
                  color: T.paper,
                  fontWeight: 600,
                  marginTop: 6,
                }}
              >
                {c.name}
              </div>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: T.slate }}>
                {c.org}
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  color: T.slateDim,
                  marginTop: 4,
                }}
              >
                {c.id ? `ID: ${c.id} · ` : ""}
                {c.date}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function GitHubHighlights() {
  return (
    <section style={{ padding: "60px 24px", maxWidth: 1180, margin: "0 auto" }}>
      <SectionLabel n="05">GitHub Snapshot</SectionLabel>
      <Reveal>
        <div
          style={{
            border: `1px solid ${T.line}`,
            borderRadius: 14,
            padding: 28,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 20,
                color: T.paper,
                fontWeight: 600,
              }}
            >
              github.com/rejitha2503
            </div>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                color: T.slate,
                marginTop: 6,
              }}
            >
              16 public repositories · Pull Shark achievement · profile README with live stats
            </div>
          </div>
          <a
            href="https://github.com/rejitha2503"
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: T.ink,
              background: T.paper,
              padding: "11px 22px",
              borderRadius: 8,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            View profile ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "100px 24px 60px",
        maxWidth: 1180,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <Reveal>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            color: T.signal,
            letterSpacing: "0.12em",
            marginBottom: 18,
          }}
        >
          06 · GET IN TOUCH
        </div>
        <h2
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(30px, 5vw, 52px)",
            color: T.paper,
            fontWeight: 600,
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          Let's find the next dataset worth questioning.
        </h2>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 16,
            color: T.slate,
            maxWidth: 480,
            margin: "20px auto 36px",
            lineHeight: 1.6,
          }}
        >
          Open to Data Analyst and Software Engineering internships. I reply fast and I read
          every message.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="mailto:rejitha2503@gmail.com"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: T.ink,
              background: T.paper,
              padding: "13px 26px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            rejitha2503@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/rejitha25/"
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: T.paper,
              border: `1px solid ${T.line}`,
              padding: "13px 26px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/rejitha2503"
            target="_blank"
            rel="noreferrer"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: T.paper,
              border: `1px solid ${T.line}`,
              padding: "13px 26px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            GitHub ↗
          </a>
        </div>
      </Reveal>

      <div
        style={{
          marginTop: 90,
          paddingTop: 28,
          borderTop: `1px solid ${T.line}`,
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: T.slateDim }}>
          © 2026 Rejitha E.
        </span>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: T.slateDim }}>
          Kovilpatti, Tamil Nadu, India
        </span>
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <div
      style={{
        background: T.ink,
        minHeight: "100vh",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
      />
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Certifications />
      <GitHubHighlights />
      <Contact />
    </div>
  );
}
