import React, { useState } from 'react';
import {
  PROFILE,
  PROJECTS,
  EXPERIENCES,
  SKILL_MATRIX,
} from './data/portfolioData';
import ProjectMockup from './components/ProjectMockup';
import {
  IconArrowUpRight,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconPhone,
} from './components/Icons';

const MARQUEE_ITEMS = [
  'REACT.JS',
  'NEXT.JS',
  'TYPESCRIPT',
  'NODE.JS',
  'PHP & LARAVEL',
  'PYTHON & FASTAPI',
  'POSTGRESQL',
  'MYSQL & MONGODB',
  'ERP & ACCOUNTING',
  'DOCKER & GIT',
];

export default function App() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeNav, setActiveNav] = useState('work');
  const activeProject = PROJECTS[activeProjectIndex];

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Minimalist Studio Masthead */}
      <header className="masthead">
        <div className="container masthead-inner">
          <a href="#" className="brand">
            Bilel <span>Magherby</span>
          </a>

          <div className="masthead-status">
            <span className="status-dot" aria-hidden="true" />
            <span>HAMMAMET, TN · AVAILABLE FOR PROJECTS</span>
          </div>

          <a href="#contact" className="btn btn-primary btn-sm">
            Hire Me <IconArrowUpRight size={15} />
          </a>
        </div>
      </header>

      {/* Floating Bottom Command Dock */}
      <nav className="command-dock" aria-label="Primary Navigation">
        <a
          href="#work"
          className={`dock-link ${activeNav === 'work' ? 'active' : ''}`}
          onClick={() => setActiveNav('work')}
        >
          01 WORK
        </a>
        <a
          href="#story"
          className={`dock-link ${activeNav === 'story' ? 'active' : ''}`}
          onClick={() => setActiveNav('story')}
        >
          02 STORY
        </a>
        <a
          href="#stack"
          className={`dock-link ${activeNav === 'stack' ? 'active' : ''}`}
          onClick={() => setActiveNav('stack')}
        >
          03 STACK
        </a>
        <a
          href="#contact"
          className={`dock-link ${activeNav === 'contact' ? 'active' : ''}`}
          onClick={() => setActiveNav('contact')}
        >
          04 CONTACT
        </a>
      </nav>

      <main id="main-content">
        {/* 00 / Monumental Editorial Opening */}
        <section className="editorial-hero">
          <div className="container">
            <div className="hero-top-bar">
              <span className="hero-kicker">00 / FULL-STACK ENGINEER &amp; DIGITAL BUILDER</span>
              <span className="hero-kicker">PORTFOLIO EDITION 2025</span>
            </div>

            <h1 className="hero-monumental">
              ENGINEERING <br />
              <span className="accent">BOLD</span> PRODUCTS.
            </h1>

            <div className="hero-bottom-grid">
              <div>
                <p className="hero-bio">{PROFILE.bio}</p>

                <div className="hero-actions">
                  <a href="#work" className="btn btn-primary">
                    Explore Selected Work <IconArrowUpRight size={17} />
                  </a>
                  <a href="#contact" className="btn btn-secondary">
                    Start a Conversation
                  </a>
                </div>

                <div className="hero-contact-strip">
                  <a href={PROFILE.emailHref}>{PROFILE.email}</a>
                  <span>·</span>
                  <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
                  <span>·</span>
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="hero-portrait-wrap">
                <div className="hero-portrait">
                  <img
                    src={PROFILE.photo}
                    alt="Bilel Magherby — Full-Stack Developer"
                    loading="eager"
                  />
                </div>
                <div className="hero-vertical-metrics" aria-label="Key Metrics">
                  <div className="v-metric">
                    <div className="v-metric-val">1+ YR</div>
                    <div className="v-metric-lbl">Experience</div>
                  </div>
                  <div className="v-metric">
                    <div className="v-metric-val">10+</div>
                    <div className="v-metric-lbl">Projects</div>
                  </div>
                  <div className="v-metric">
                    <div className="v-metric-val">3m→5m</div>
                    <div className="v-metric-lbl">AI Impact</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Kinetic Capabilities Marquee */}
        <div className="marquee-strip" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <div className="marquee-item" key={`${item}-${i}`}>
                {item}
                <span>/</span>
              </div>
            ))}
          </div>
        </div>

        {/* 01 / Interactive Project Showcase (Centerpiece) */}
        <section id="work" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">01 / SELECTED WORK</span>
              <h2 className="section-title">Interactive Project Stage</h2>
              <p className="section-subtitle">
                Select any project from the index to inspect its system architecture, contribution, and live outcome.
              </p>
            </div>

            <div className="stage-grid">
              {/* Left: Interactive Index */}
              <div className="project-index-list" role="tablist" aria-label="Projects">
                {PROJECTS.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={activeProjectIndex === idx}
                    className={`project-index-btn ${activeProjectIndex === idx ? 'active' : ''}`}
                    onClick={() => setActiveProjectIndex(idx)}
                  >
                    <span className="p-idx-num">{project.id}</span>
                    <div>
                      <div className="p-idx-title">{project.title}</div>
                      <div className="p-idx-client">
                        {project.client} · {project.year}
                      </div>
                    </div>
                    <IconArrowUpRight size={16} />
                  </button>
                ))}
              </div>

              {/* Right: Live Project Stage */}
              <div className="project-stage-panel" role="tabpanel">
                <ProjectMockup project={activeProject} />

                <div className="stage-details">
                  <h3>{activeProject.title}</h3>
                  <p>{activeProject.description}</p>

                  <div className="stage-meta-box">
                    <div className="stage-meta-item">
                      <strong>My Contribution</strong>
                      <span>{activeProject.contribution}</span>
                    </div>
                    <div className="stage-meta-item">
                      <strong>Real Outcome</strong>
                      <span>{activeProject.outcome}</span>
                    </div>
                  </div>

                  <div className="exp-stack" style={{ marginBottom: activeProject.liveUrl ? '18px' : '0' }}>
                    {activeProject.stack.map((tech) => (
                      <span className="tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Launch Live Platform <IconArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / Architectural Career Timeline */}
        <section id="story" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">02 / CAREER TIMELINE</span>
              <h2 className="section-title">Experience &amp; Missions</h2>
            </div>

            <div className="arch-timeline">
              {EXPERIENCES.map((exp) => (
                <article className="arch-row" key={exp.index}>
                  <div className="arch-num">{exp.index}</div>
                  <div>
                    <h3 className="arch-role">{exp.role}</h3>
                    <p className="arch-company">
                      {exp.company} · {exp.location}
                    </p>
                    <p className="arch-period">{exp.period}</p>
                  </div>
                  <ul className="arch-bullets">
                    {exp.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / Swiss Engineering Matrix */}
        <section id="stack" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">03 / CAPABILITIES</span>
              <h2 className="section-title">Engineering Matrix</h2>
            </div>

            <div className="matrix-grid">
              {SKILL_MATRIX.map((col) => (
                <div className="matrix-col" key={col.category}>
                  <h3 className="matrix-title">{col.category}</h3>
                  <ul className="matrix-list">
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / Monumental Tangerine Closing Statement */}
        <section id="contact" className="closing-section">
          <div className="container">
            <div className="closing-box">
              <h2 className="closing-headline">
                LET&apos;S BUILD SOMETHING UNFORGETTABLE.
              </h2>
              <p className="closing-sub">
                Open to full-time software engineering roles, freelance missions, and ambitious full-stack digital products.
              </p>

              <div className="closing-actions">
                <a href={PROFILE.emailHref} className="btn btn-dark">
                  <IconMail size={17} /> {PROFILE.email}
                </a>
                <a href={PROFILE.phoneHref} className="btn btn-dark">
                  <IconPhone size={17} /> {PROFILE.phone}
                </a>
              </div>

              <div className="closing-footer">
                <span>© 2025 {PROFILE.name} · Built with React &amp; Vanilla CSS</span>
                <div className="closing-links">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <IconLinkedIn size={16} /> LinkedIn
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <IconGitHub size={16} /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
