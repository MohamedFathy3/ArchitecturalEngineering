"use client";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    id: 1,
    title: "The Skyline Codex",
    category: "Commercial Tower",
    year: "2024",
    location: "Dubai, UAE",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    desc: "A 72-story vertical campus redefining the urban skyline with parametric facades and passive cooling systems.",
  },
  {
    id: 2,
    title: "Meridian Cultural Hub",
    category: "Cultural Center",
    year: "2023",
    location: "Cairo, Egypt",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    desc: "Where ancient geometry meets contemporary expression — a bridge between civilizations.",
  },
  {
    id: 3,
    title: "Forest Canopy Residences",
    category: "Residential",
    year: "2023",
    location: "Singapore",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    desc: "Living ecosystems embedded into structure — 40% of the building surface is living greenery.",
  },
  {
    id: 4,
    title: "Tide Museum",
    category: "Museum",
    year: "2022",
    location: "Oslo, Norway",
    img: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800&q=80",
    desc: "Carved from coastal stone, the building breathes with ocean tides through its hydraulic ventilation.",
  },
];

const stats = [
  { val: "240+", label: "Projects Realized" },
  { val: "38", label: "Countries" },
  { val: "19", label: "Global Awards" },
  { val: "1987", label: "Founded" },
];

const services = [
  {
    icon: "◈",
    title: "Conceptual Design",
    desc: "From the first sketch to the defining idea — we translate vision into architectural language.",
  },
  {
    icon: "◇",
    title: "Structural Engineering",
    desc: "Precision in load, tension, and material — ensuring every structure is as enduring as it is beautiful.",
  },
  {
    icon: "◉",
    title: "Sustainable Systems",
    desc: "Net-zero ambitions with biophilic integration. Every building is a conversation with its environment.",
  },
  {
    icon: "◫",
    title: "Urban Planning",
    desc: "Shaping entire neighborhoods and districts with social equity and ecological balance at the core.",
  },
];

export default function ArchLanding() {
  const [scrollY, setScrollY] = useState(0);
  const [activeProject, setActiveProject] = useState(0);
  const heroRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Neue+Montreal:wght@300;400&family=DM+Mono:wght@300;400&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Mono:ital,wght@0,300;0,400;1,300&family=Outfit:wght@300;400;500&display=swap');

        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
          --stone: #f0ece4;
          --warm-white: #faf8f4;
          --ink: #1a1714;
          --ink-light: #3d3830;
          --clay: #b5946a;
          --rust: #8b4a2f;
          --sage: #6b7c6a;
          --gold: #c9a84c;
          --border: rgba(26,23,20,0.12);
        }

        html { scroll-behavior: smooth; }

        body {
          font-family: 'Outfit', sans-serif;
          background: var(--warm-white);
          color: var(--ink);
          overflow-x: hidden;
        }

        /* ── NAV ── */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.5rem 4rem;
          background: rgba(250,248,244,0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          transition: padding 0.4s;
        }
        .nav-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.3rem; font-weight: 600; letter-spacing: 0.08em;
          color: var(--ink); text-decoration: none;
        }
        .nav-links { display: flex; gap: 2.5rem; list-style: none; }
        .nav-links a {
          font-family: 'DM Mono', monospace; font-size: 0.72rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--ink-light); text-decoration: none;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: var(--clay); }
        .nav-cta {
          font-family: 'DM Mono', monospace; font-size: 0.72rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          background: var(--ink); color: var(--warm-white);
          border: none; padding: 0.65rem 1.6rem; cursor: pointer;
          transition: background 0.2s;
        }
        .nav-cta:hover { background: var(--clay); }

        /* ── HERO ── */
        .hero {
          min-height: 100vh;
          display: grid; grid-template-columns: 1fr 1fr;
          padding-top: 5rem;
          overflow: hidden;
        }
        .hero-left {
          display: flex; flex-direction: column; justify-content: center;
          padding: 6rem 4rem 6rem 4rem;
          opacity: 0; transform: translateY(40px);
          transition: opacity 0.9s ease, transform 0.9s ease;
        }
        .hero-left.visible { opacity: 1; transform: translateY(0); }

        .hero-label {
          font-family: 'DM Mono', monospace; font-size: 0.68rem;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--clay); margin-bottom: 1.5rem;
          display: flex; align-items: center; gap: 0.75rem;
        }
        .hero-label::before {
          content: ''; display: block; width: 32px; height: 1px;
          background: var(--clay);
        }
        .hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3.5rem, 6vw, 5.5rem);
          font-weight: 300; line-height: 1.05;
          color: var(--ink); margin-bottom: 2rem;
        }
        .hero-title em {
          font-style: italic; color: var(--clay);
        }
        .hero-subtitle {
          font-size: 1rem; font-weight: 300; line-height: 1.8;
          color: var(--ink-light); max-width: 480px;
          margin-bottom: 3rem;
        }
        .hero-actions { display: flex; gap: 1rem; align-items: center; }
        .btn-primary {
          font-family: 'DM Mono', monospace; font-size: 0.72rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          background: var(--ink); color: var(--warm-white);
          border: none; padding: 1rem 2.5rem; cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }
        .btn-primary:hover { background: var(--clay); transform: translateY(-2px); }
        .btn-ghost {
          font-family: 'DM Mono', monospace; font-size: 0.72rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          background: transparent; color: var(--ink);
          border: 1px solid var(--border); padding: 1rem 2.5rem; cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
        }
        .btn-ghost:hover { border-color: var(--clay); color: var(--clay); }

        .hero-right {
          position: relative; overflow: hidden;
          opacity: 0; transition: opacity 1.2s ease 0.3s;
        }
        .hero-right.visible { opacity: 1; }
        .hero-img {
          width: 100%; height: 100%; object-fit: cover;
          transform: scale(1.08);
          transition: transform 8s ease;
        }
        .hero-right.visible .hero-img { transform: scale(1); }
        .hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(26,23,20,0.2) 0%, transparent 60%);
        }
        .hero-badge {
          position: absolute; bottom: 3rem; left: -1px;
          background: var(--warm-white);
          padding: 1.5rem 2rem;
          border-left: 3px solid var(--clay);
        }
        .hero-badge-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.8rem; font-weight: 300; color: var(--clay);
          line-height: 1;
        }
        .hero-badge-text {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--ink-light); margin-top: 0.25rem;
        }

        /* ── STATS ── */
        .stats {
          background: var(--ink);
          display: grid; grid-template-columns: repeat(4, 1fr);
        }
        .stat-item {
          padding: 3rem 2rem;
          border-right: 1px solid rgba(255,255,255,0.08);
          text-align: center;
        }
        .stat-item:last-child { border-right: none; }
        .stat-val {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3rem; font-weight: 300; color: var(--clay);
          line-height: 1;
        }
        .stat-label {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: rgba(250,248,244,0.5); margin-top: 0.5rem;
        }

        /* ── MANIFESTO ── */
        .manifesto {
          padding: 8rem 4rem;
          display: grid; grid-template-columns: 1fr 2fr;
          gap: 4rem; align-items: start;
          border-bottom: 1px solid var(--border);
        }
        .section-num {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--clay);
        }
        .manifesto-body {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.6rem, 2.5vw, 2.4rem);
          font-weight: 300; line-height: 1.5;
          color: var(--ink);
        }
        .manifesto-body strong {
          font-weight: 600; font-style: italic;
          color: var(--clay);
        }

        /* ── PROJECTS ── */
        .projects-section { padding: 8rem 4rem; }
        .section-header {
          display: flex; align-items: flex-end; justify-content: space-between;
          margin-bottom: 4rem;
        }
        .section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.5rem, 4vw, 3.5rem);
          font-weight: 300; line-height: 1.1;
        }
        .section-link {
          font-family: 'DM Mono', monospace; font-size: 0.72rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--clay); text-decoration: none;
          display: flex; align-items: center; gap: 0.5rem;
          transition: gap 0.2s;
        }
        .section-link:hover { gap: 1rem; }

        .projects-grid {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: 2px;
        }
        .project-card {
          position: relative; overflow: hidden;
          aspect-ratio: 4/3; cursor: pointer;
          background: var(--ink);
        }
        .project-card:first-child {
          grid-column: span 2; aspect-ratio: 16/7;
        }
        .project-img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.7s ease, filter 0.4s ease;
          filter: brightness(0.75);
        }
        .project-card:hover .project-img {
          transform: scale(1.06); filter: brightness(0.55);
        }
        .project-info {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 2rem;
          background: linear-gradient(0deg, rgba(26,23,20,0.9) 0%, transparent 100%);
          transform: translateY(1rem);
          transition: transform 0.4s ease;
        }
        .project-card:hover .project-info { transform: translateY(0); }
        .project-cat {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--clay); margin-bottom: 0.4rem;
        }
        .project-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem; font-weight: 400;
          color: var(--warm-white); line-height: 1.2;
        }
        .project-desc {
          font-size: 0.85rem; color: rgba(250,248,244,0.7);
          margin-top: 0.5rem; line-height: 1.6;
          opacity: 0; transform: translateY(8px);
          transition: opacity 0.4s ease 0.1s, transform 0.4s ease 0.1s;
        }
        .project-card:hover .project-desc { opacity: 1; transform: translateY(0); }
        .project-meta {
          position: absolute; top: 1.5rem; right: 1.5rem;
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.12em; color: rgba(250,248,244,0.6);
        }

        /* ── SERVICES ── */
        .services-section {
          background: var(--stone);
          padding: 8rem 4rem;
        }
        .services-grid {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 1px; margin-top: 4rem;
          background: var(--border);
          border: 1px solid var(--border);
        }
        .service-card {
          background: var(--stone);
          padding: 3rem 2rem;
          transition: background 0.3s;
        }
        .service-card:hover { background: var(--warm-white); }
        .service-icon {
          font-size: 1.5rem; color: var(--clay);
          margin-bottom: 1.5rem; display: block;
        }
        .service-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.3rem; font-weight: 400;
          margin-bottom: 1rem; color: var(--ink);
        }
        .service-desc {
          font-size: 0.875rem; font-weight: 300;
          line-height: 1.75; color: var(--ink-light);
        }

        /* ── PHILOSOPHY ── */
        .philosophy {
          padding: 8rem 4rem;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 6rem; align-items: center;
        }
        .philosophy-imgs {
          position: relative; height: 580px;
        }
        .phil-img-1 {
          position: absolute; top: 0; left: 0;
          width: 72%; height: 75%; object-fit: cover;
        }
        .phil-img-2 {
          position: absolute; bottom: 0; right: 0;
          width: 58%; height: 55%; object-fit: cover;
          border: 6px solid var(--warm-white);
        }
        .phil-accent {
          position: absolute; top: 55%; left: 65%;
          width: 80px; height: 80px;
          border: 2px solid var(--clay);
          opacity: 0.6;
        }
        .philosophy-text {}
        .philosophy-text .section-num { margin-bottom: 1rem; display: block; }
        .philosophy-text h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 3vw, 2.8rem);
          font-weight: 300; line-height: 1.2;
          margin-bottom: 2rem;
        }
        .philosophy-text p {
          font-size: 0.95rem; font-weight: 300;
          line-height: 1.9; color: var(--ink-light);
          margin-bottom: 1.5rem;
        }
        .philosophy-principles {
          margin-top: 2rem; border-top: 1px solid var(--border); padding-top: 2rem;
        }
        .principle {
          display: flex; align-items: flex-start; gap: 1rem;
          margin-bottom: 1.25rem;
        }
        .principle-num {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.1em; color: var(--clay); flex-shrink: 0;
          margin-top: 2px;
        }
        .principle-text {
          font-size: 0.875rem; line-height: 1.7; color: var(--ink-light);
        }

        /* ── CTA ── */
        .cta-section {
          background: var(--ink);
          padding: 8rem 4rem;
          text-align: center;
          position: relative; overflow: hidden;
        }
        .cta-section::before {
          content: 'ARCHITECTURE';
          position: absolute; top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(5rem, 12vw, 14rem);
          font-weight: 300; letter-spacing: 0.1em;
          color: rgba(255,255,255,0.03);
          white-space: nowrap; pointer-events: none;
          line-height: 1;
        }
        .cta-label {
          font-family: 'DM Mono', monospace; font-size: 0.68rem;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--clay); margin-bottom: 1.5rem;
        }
        .cta-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          font-weight: 300; color: var(--warm-white);
          line-height: 1.15; margin-bottom: 2.5rem;
        }
        .cta-title em { font-style: italic; color: var(--clay); }
        .cta-sub {
          font-size: 1rem; font-weight: 300;
          color: rgba(250,248,244,0.55);
          max-width: 500px; margin: 0 auto 3rem; line-height: 1.8;
        }
        .cta-btn {
          font-family: 'DM Mono', monospace; font-size: 0.75rem;
          letter-spacing: 0.15em; text-transform: uppercase;
          background: var(--clay); color: var(--warm-white);
          border: none; padding: 1.1rem 3rem; cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }
        .cta-btn:hover { background: #a07840; transform: translateY(-3px); }

        /* ── FOOTER ── */
        footer {
          padding: 3rem 4rem;
          border-top: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between;
        }
        .footer-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem; font-weight: 600; letter-spacing: 0.08em;
        }
        .footer-copy {
          font-family: 'DM Mono', monospace; font-size: 0.62rem;
          letter-spacing: 0.12em; color: var(--ink-light);
          text-transform: uppercase;
        }
        .footer-links { display: flex; gap: 2rem; }
        .footer-links a {
          font-family: 'DM Mono', monospace; font-size: 0.62rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--ink-light); text-decoration: none;
          transition: color 0.2s;
        }
        .footer-links a:hover { color: var(--clay); }

        @media (max-width: 900px) {
          .hero { grid-template-columns: 1fr; }
          .hero-right { height: 50vh; }
          .stats { grid-template-columns: repeat(2, 1fr); }
          .manifesto { grid-template-columns: 1fr; }
          .projects-grid { grid-template-columns: 1fr; }
          .project-card:first-child { grid-column: span 1; aspect-ratio: 4/3; }
          .services-grid { grid-template-columns: repeat(2, 1fr); }
          .philosophy { grid-template-columns: 1fr; }
          .philosophy-imgs { height: 360px; }
          nav { padding: 1.2rem 2rem; }
          .nav-links { display: none; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <a href="#" className="nav-logo">
          <img src="cropped.webp" alt="OAEC Logo" style={{ height: "70px", width: "auto", objectFit: "contain" }} />
        </a>
        <ul className="nav-links">
          <li><a href="#projects">Projects</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#philosophy">Philosophy</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="nav-cta">Start a Project</button>
      </nav>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className={`hero-left ${loaded ? "visible" : ""}`}>
          <p className="hero-label">Architectural Engineering Studio</p>
          <h1 className="hero-title">
            We Build<br />
            What Others<br />
            <em>Dare to Dream</em>
          </h1>
          <p className="hero-subtitle">
            FORMA is a multidisciplinary studio at the intersection of architecture,
            engineering, and human experience. We create spaces that endure —
            structurally, culturally, and emotionally.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">View Our Work</button>
            <button className="btn-ghost">Our Process →</button>
          </div>
        </div>
        <div className={`hero-right ${loaded ? "visible" : ""}`}>
          <img
            className="hero-img"
            src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1200&q=85"
            alt="Architecture"
          />
          <div className="hero-overlay" />
          <div className="hero-badge">
            <div className="hero-badge-num">37+</div>
            <div className="hero-badge-text">Years of Practice</div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats">
        {stats.map((s) => (
          <div key={s.label} className="stat-item">
            <div className="stat-val">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* MANIFESTO */}
      <section className="manifesto">
        <div>
          <span className="section-num">01 — Manifesto</span>
        </div>
        <p className="manifesto-body">
          Architecture is not merely the art of construction —
          it is the <strong>art of civilisation itself.</strong>{" "}
          Every column, every threshold, every shadow cast at noon
          is a statement about how we choose to live together.
          We believe the built environment shapes human behaviour,
          fosters community, and preserves memory across generations.
        </p>
      </section>

      {/* PROJECTS */}
      <section className="projects-section" id="projects">
        <div className="section-header">
          <h2 className="section-title">Selected<br />Works</h2>
          <a href="#" className="section-link">All Projects →</a>
        </div>
        <div className="projects-grid">
          {projects.map((p) => (
            <div
              key={p.id}
              className="project-card"
              onMouseEnter={() => setActiveProject(p.id)}
            >
              <img src={p.img} alt={p.title} className="project-img" />
              <span className="project-meta">{p.year} · {p.location}</span>
              <div className="project-info">
                <p className="project-cat">{p.category}</p>
                <h3 className="project-name">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-header">
          <div>
            <span className="section-num" style={{ display: "block", marginBottom: "1rem" }}>02 — What We Do</span>
            <h2 className="section-title">Our Core<br />Disciplines</h2>
          </div>
          <a href="#" className="section-link">Full Capabilities →</a>
        </div>
        <div className="services-grid">
          {services.map((s) => (
            <div key={s.title} className="service-card">
              <span className="service-icon">{s.icon}</span>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="philosophy" id="philosophy">
        <div className="philosophy-imgs">
          <img
            className="phil-img-1"
            src="https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80"
            alt="Architecture detail"
          />
          <img
            className="phil-img-2"
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=700&q=80"
            alt="Architecture interior"
          />
          <div className="phil-accent" />
        </div>
        <div className="philosophy-text">
          <span className="section-num">03 — Our Philosophy</span>
          <h2>Structure with<br />Soul</h2>
          <p>
            We reject the false dichotomy between beauty and function.
            The most enduring buildings in history are those where both
            were pursued with equal rigour — the Pantheon, the Alhambra,
            the Sydney Opera House.
          </p>
          <p>
            Our design process begins with listening: to the site, to the
            community, to the climate, and to the ambitions of those who
            will inhabit our work. Technology is our instrument, but
            human experience is our measure.
          </p>
          <div className="philosophy-principles">
            {[
              ["01", "Context-first design: every site tells a story we commit to honour"],
              ["02", "Material honesty: we never disguise structure, we celebrate it"],
              ["03", "Ecological responsibility: net-zero targets on every project since 2018"],
            ].map(([num, text]) => (
              <div key={num} className="principle">
                <span className="principle-num">{num}</span>
                <span className="principle-text">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="contact">
        <p className="cta-label">Ready to Build Something Lasting?</p>
        <h2 className="cta-title">
          Your Vision.<br />
          Our <em>Expertise.</em>
        </h2>
        <p className="cta-sub">
          From a single landmark building to a masterplan for an entire district —
          we bring the same dedication, precision, and passion to every brief.
        </p>
        <button className="cta-btn">Begin Your Project</button>
      </section>

      {/* FOOTER */}
      <footer>
        <img src="cropped.webp" alt="OAEC Logo" style={{ height: "50px", width: "auto", objectFit: "contain" }} />
        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
          <a href="#">Behance</a>
        </div>
        <span className="footer-copy">© 2024 FORMA. All Rights Reserved.</span>
      </footer>
    </>
  );
}
