import React, { useState } from 'react';
import {
  Award,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Mail,
  Monitor,
  Terminal,
  X,
} from 'lucide-react';
import CyberTerminalScene from './components/CyberTerminalScene.jsx';
import InteractiveTerminal from './components/InteractiveTerminal.jsx';
import {
  CERTIFICATION,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from './data/portfolioData.js';

export default function App() {
  const [crtFx, setCrtFx] = useState(true);
  const [activeProjectId, setActiveProjectId] = useState('volt');
  const [modalProject, setModalProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <CyberTerminalScene activeProjectId={activeProjectId} />
      <div className={`crt-overlay ${crtFx ? '' : 'off'}`} aria-hidden="true" />

      <div className="app-shell">
        {/* Top HUD Navbar */}
        <header className="hud-nav">
          <div className="hud-nav-inner">
            <a href="#top" className="brand-mark">
              <span className="brand-dot" />
              {PROFILE.handle}
              <span className="brand-version">{PROFILE.version}</span>
            </a>

            <nav aria-label="Primary navigation">
              <ul className="nav-links">
                <li><a href="#about">ABOUT</a></li>
                <li><a href="#experience">EXPERIENCE</a></li>
                <li><a href="#projects">CARTRIDGES</a></li>
                <li><a href="#skills">SKILLS</a></li>
                <li><a href="#cert">CERT</a></li>
                <li><a href="#contact">CONTACT</a></li>
              </ul>
            </nav>

            <div className="nav-actions">
              <button
                type="button"
                className={`fx-btn ${crtFx ? 'active' : ''}`}
                onClick={() => setCrtFx((v) => !v)}
                title="Toggle CRT scanlines overlay"
              >
                <Monitor size={14} />
                CRT {crtFx ? 'ON' : 'OFF'}
              </button>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn-cyber btn-primary btn-sm"
              >
                <Download size={14} />
                RESUME
              </a>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main id="top">
          <section className="hero">
            <div className="container">
              <div className="hero-grid">
                <div className="hero-card">
                  <div className="status-pill">
                    <span className="brand-dot" />
                    SYS ONLINE // {PROFILE.location.toUpperCase()}
                  </div>

                  <h1 className="hero-name">
                    Alton Kumar
                    <span>Das</span>
                  </h1>

                  <p className="hero-role">
                    &gt; {PROFILE.role} &nbsp;//&nbsp; {PROFILE.experienceSummary}
                  </p>

                  <p className="hero-tagline">{PROFILE.tagline}</p>

                  <div className="hero-ctas">
                    <a href="#projects" className="btn-cyber btn-primary">
                      <Cpu size={16} />
                      EXPLORE CARTRIDGES
                    </a>
                    <a
                      href={PROFILE.resumeUrl}
                      download={PROFILE.resumeFileName}
                      className="btn-cyber btn-secondary"
                    >
                      <Download size={16} />
                      DOWNLOAD RESUME
                    </a>
                  </div>

                  <div className="hero-socials">
                    {PROFILE.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="social-chip"
                      >
                        <Code2 size={13} />
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Quick 3D CRT Cartridge Switcher */}
                <div className="hero-stage-hint">
                  <div className="cartridge-quick-switch">
                    <div className="quick-label">LOAD TO 3D CRT MONITOR</div>
                    <div className="quick-btns">
                      {PROJECTS.map((p) => {
                        const isActive = activeProjectId === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            className={`quick-btn ${isActive ? 'active' : ''}`}
                            style={isActive ? { background: p.accent, boxShadow: `0 0 16px ${p.accent}` } : undefined}
                            onClick={() => setActiveProjectId(p.id)}
                          >
                            {p.shortName}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* About & Interactive Terminal */}
          <section id="about" className="section">
            <div className="container">
              <div className="section-header">
                <div className="section-kicker">
                  <Terminal size={14} /> 01 // SYSTEM_PROFILE
                </div>
                <h2 className="section-title">About &amp; Live Terminal</h2>
                <p className="section-subtitle">
                  A quick snapshot of how I build — or query the interactive terminal directly.
                </p>
              </div>

              <div className="about-grid">
                <div className="cyber-panel bio-card">
                  {PROFILE.bio.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}

                  <div className="bio-stats">
                    <div className="stat-box">
                      <div className="stat-value">1.8+</div>
                      <div className="stat-label">YRS EXP</div>
                    </div>
                    <div className="stat-box">
                      <div className="stat-value" style={{ color: 'var(--magenta)' }}>85%</div>
                      <div className="stat-label">RAG CONF.</div>
                    </div>
                    <div className="stat-box">
                      <div className="stat-value" style={{ color: 'var(--amber)' }}>AWS</div>
                      <div className="stat-label">SAA CERT</div>
                    </div>
                  </div>
                </div>

                <InteractiveTerminal onSelectProject={(id) => setActiveProjectId(id)} />
              </div>
            </div>
          </section>

          {/* Experience & Education */}
          <section id="experience" className="section">
            <div className="container">
              <div className="section-header">
                <div className="section-kicker">02 // MISSION_LOGS</div>
                <h2 className="section-title">Experience &amp; Education</h2>
              </div>

              <div className="timeline">
                {EXPERIENCE.map((exp) => (
                  <article
                    key={exp.id}
                    className="cyber-panel exp-card"
                    style={{ '--card-accent': exp.accent }}
                  >
                    <div className="exp-top">
                      <div>
                        <h3 className="exp-role">{exp.role}</h3>
                        <div className="exp-company">
                          {exp.company} &nbsp;•&nbsp; {exp.location}
                        </div>
                      </div>
                      <div className="exp-meta">
                        <span className="status-badge" style={{ color: exp.accent }}>
                          {exp.status}
                        </span>
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <ul className="exp-list">
                      {exp.highlights.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>

                    <div className="tag-row">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="tech-tag">{tag}</span>
                      ))}
                    </div>
                  </article>
                ))}

                {/* Education Log */}
                <article
                  className="cyber-panel exp-card"
                  style={{ '--card-accent': 'var(--amber)' }}
                >
                  <div className="exp-top">
                    <div>
                      <h3 className="exp-role" style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <GraduationCap size={20} color="#ffb703" />
                        {EDUCATION.degree}
                      </h3>
                      <div className="exp-company">
                        {EDUCATION.school} &nbsp;•&nbsp; {EDUCATION.location}
                      </div>
                    </div>
                    <div className="exp-meta">
                      <span className="status-badge" style={{ color: 'var(--amber)' }}>
                        {EDUCATION.metric}
                      </span>
                      <span>{EDUCATION.period}</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Projects / Cartridge Bay */}
          <section id="projects" className="section">
            <div className="container">
              <div className="section-header">
                <div className="section-kicker">03 // CARTRIDGE_BAY</div>
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">
                  Hover or select a cartridge to load its telemetry onto the 3D CRT monitor, or open it for full architecture notes.
                </p>
              </div>

              <div className="projects-grid">
                {PROJECTS.map((project) => {
                  const isSelected = activeProjectId === project.id;
                  return (
                    <article
                      key={project.id}
                      className={`cyber-panel cartridge-card ${isSelected ? 'selected' : ''}`}
                      style={{
                        '--cart-accent': project.accent,
                        '--cart-soft': project.accentSoft,
                      }}
                      onMouseEnter={() => setActiveProjectId(project.id)}
                      onClick={() => {
                        setActiveProjectId(project.id);
                        setModalProject(project);
                      }}
                    >
                      <div>
                        <div className="cart-slot">
                          <span>{project.slot}</span>
                          <span>{project.category}</span>
                        </div>
                        <h3 className="cart-title">{project.title}</h3>
                        <p className="cart-tagline">{project.tagline}</p>

                        <div className="cart-tech">
                          {project.tech.slice(0, 6).map((t) => (
                            <span key={t} className="tech-tag">{t}</span>
                          ))}
                          {project.tech.length > 6 && (
                            <span className="tech-tag">+{project.tech.length - 6}</span>
                          )}
                        </div>
                      </div>

                      <div className="cart-actions" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className="btn-cyber btn-ghost btn-sm"
                          onClick={() => {
                            setActiveProjectId(project.id);
                            setModalProject(project);
                          }}
                        >
                          INSPECT
                        </button>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-cyber btn-secondary btn-sm"
                        >
                          <Github size={13} />
                          REPO
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-cyber btn-primary btn-sm"
                          >
                            <ExternalLink size={13} />
                            LIVE
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Skills Matrix */}
          <section id="skills" className="section">
            <div className="container">
              <div className="section-header">
                <div className="section-kicker">04 // TECH_MODULES</div>
                <h2 className="section-title">Skills Matrix</h2>
              </div>

              <div className="skills-grid">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.title} className="cyber-panel skill-group">
                    <h3 className="skill-group-title" style={{ color: group.accent }}>
                      <span className="skill-dot" style={{ background: group.accent, boxShadow: `0 0 10px ${group.accent}` }} />
                      {group.title}
                    </h3>
                    <div className="tag-row">
                      {group.items.map((skill) => (
                        <span key={skill} className="skill-chip">{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Certification Badge */}
          <section id="cert" className="section" style={{ paddingTop: '2rem' }}>
            <div className="container">
              <div className="cyber-panel cert-card">
                <div className="cert-info">
                  <div className="cert-icon-box">
                    <Award size={28} />
                  </div>
                  <div>
                    <div className="section-kicker" style={{ marginBottom: '0.3rem', color: 'var(--amber)' }}>
                      05 // VERIFIED_BADGE &nbsp;•&nbsp; {CERTIFICATION.year}
                    </div>
                    <h3 className="exp-role">{CERTIFICATION.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                      Issued by {CERTIFICATION.issuer}
                    </p>
                  </div>
                </div>

                <a
                  href={CERTIFICATION.badgeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-cyber btn-ghost"
                  style={{ borderColor: 'rgba(255, 183, 3, 0.6)', color: 'var(--amber)' }}
                >
                  <ExternalLink size={15} />
                  VERIFY ON CREDLY
                </a>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="section">
            <div className="container">
              <div className="cyber-panel contact-card">
                <div className="section-kicker" style={{ justifyContent: 'center' }}>
                  06 // OPEN_CHANNEL
                </div>
                <h2 className="section-title">Let&apos;s Build Something Memorable</h2>
                <p className="section-subtitle" style={{ margin: '0.75rem auto 0' }}>
                  Always happy to talk distributed systems, GenAI workflows, full-stack architecture, or exciting engineering roles.
                </p>

                <div className="contact-actions">
                  <a href={`mailto:${PROFILE.email}`} className="btn-cyber btn-primary">
                    <Mail size={16} />
                    {PROFILE.email}
                  </a>
                  <button type="button" className="btn-cyber btn-ghost" onClick={handleCopyEmail}>
                    {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                    {copiedEmail ? 'COPIED!' : 'COPY EMAIL'}
                  </button>
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="btn-cyber btn-secondary"
                  >
                    <Download size={16} />
                    DOWNLOAD RESUME
                  </a>
                </div>

                <div className="hero-socials" style={{ justifyContent: 'center', marginTop: '1.8rem' }}>
                  {PROFILE.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="social-chip"
                    >
                      <ExternalLink size={13} />
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="container">
            {PROFILE.handle} {PROFILE.version} &nbsp;//&nbsp; Built with React, Vite &amp; Three.js &nbsp;//&nbsp; © {new Date().getFullYear()} {PROFILE.name}
          </div>
        </footer>
      </div>

      {/* Cartridge Inspection Modal */}
      {modalProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setModalProject(null)}
        >
          <div
            className="cyber-panel modal-panel"
            style={{
              '--cart-accent': modalProject.accent,
              '--cart-soft': modalProject.accentSoft,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setModalProject(null)}
            >
              <X size={18} />
            </button>

            <div className="cart-slot" style={{ paddingRight: '2.5rem' }}>
              <span>{modalProject.slot}</span>
              <span>{modalProject.category}</span>
            </div>

            <h3 id="modal-project-title" className="section-title" style={{ fontSize: '1.6rem' }}>
              {modalProject.title}
            </h3>
            <p className="cart-tagline" style={{ marginBottom: '1.25rem' }}>
              {modalProject.description}
            </p>

            <ul className="exp-list" style={{ '--card-accent': modalProject.accent }}>
              {modalProject.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>

            <div className="tag-row" style={{ marginBottom: '1.5rem' }}>
              {modalProject.tech.map((t) => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>

            <div className="hero-ctas" style={{ marginTop: 0 }}>
              <a
                href={modalProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-cyber btn-secondary"
              >
                <Github size={15} />
                VIEW GITHUB REPO
              </a>
              {modalProject.liveUrl && (
                <a
                  href={modalProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-cyber btn-primary"
                >
                  <ExternalLink size={15} />
                  OPEN LIVE DEMO
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
