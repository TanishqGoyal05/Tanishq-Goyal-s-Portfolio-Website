import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  FileText,
  FolderGit2,
  Github,
  Mail,
  Sparkles,
  User,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import { projects } from '../data/projects';

const pageCards = [
  {
    to: '/about',
    title: 'About & Education',
    description:
      'VIT Chennai B.Tech CSE background, coursework, achievements, and current focus.',
    icon: User,
  },
  {
    to: '/experience',
    title: 'Experience & Research',
    description:
      'SRIP 2026 neuroinformatics research, Goldman Sachs simulation, hackathons, and clubs.',
    icon: Briefcase,
  },
  {
    to: '/skills-certifications',
    title: 'Skills & Certifications',
    description:
      'Technical stack, course badges, and filterable certificates with inline previews.',
    icon: Award,
  },
  {
    to: '/resume',
    title: 'Resume & Contact',
    description:
      'View or download the latest PDF resume and reach out via form or copy email.',
    icon: FileText,
  },
];

export default function HomePage() {
  const { onSelectProject, onOpenResume } = useOutletContext();
  const featured = projects.slice(0, 3);

  return (
    <>
      <HeroSection onOpenResume={onOpenResume} />

      <section className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '2rem' }}>
            <span className="section-eyebrow">Featured Work</span>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <h2 className="section-title">Selected Projects</h2>
                <p className="section-subtitle">
                  Highlights across Generative AI, FinTech forecasting, and
                  full-stack hackathons.
                </p>
              </div>
              <Link to="/projects" className="btn btn-secondary btn-sm">
                <FolderGit2 size={15} />
                <span>View All {projects.length} Projects</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="projects-grid">
            {featured.map((project) => (
              <article
                key={project.id}
                className="card card-interactive project-card"
              >
                <div className="project-media">
                  {project.images.length > 0 ? (
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-media-placeholder">
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <span
                          className="mono"
                          style={{
                            fontSize: '0.75rem',
                            color: 'var(--accent-secondary)',
                          }}
                        >
                          {project.year}
                        </span>
                      </div>
                      <div>
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            color: 'var(--accent-secondary)',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            marginBottom: '0.3rem',
                          }}
                        >
                          <Sparkles size={14} />
                          <span>Live Cloud Deployment</span>
                        </div>
                        <h3 style={{ fontSize: '1.15rem', color: '#f8fafc' }}>
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  )}
                  <span className="project-category-badge">
                    {project.category}
                  </span>
                </div>

                <div className="project-body">
                  <div>
                    <p
                      className="mono"
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        marginBottom: '0.3rem',
                      }}
                    >
                      {project.context}
                    </p>
                    <h3>{project.title}</h3>
                  </div>

                  <p className="project-summary">{project.summary}</p>

                  <div className="tech-row">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onSelectProject(project)}
                    >
                      <Code2 size={14} />
                      <span>Project Details</span>
                    </button>

                    <div style={{ display: 'flex', gap: '0.45rem' }}>
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          className="icon-btn"
                          title="View source on GitHub"
                          aria-label={`${project.title} GitHub`}
                        >
                          <Github size={16} />
                        </a>
                      )}
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <span>Live App</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '1.75rem' }}>
            <span className="section-eyebrow">Explore Portfolio</span>
            <h2 className="section-title">Navigate Sections</h2>
          </div>

          <div className="quick-nav-grid">
            {pageCards.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="card card-interactive"
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                >
                  <div className="cert-icon-box" style={{ width: 42, height: 42 }}>
                    <Icon size={19} />
                  </div>
                  <h3 style={{ fontSize: '1.08rem' }}>{item.title}</h3>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--text-muted)',
                      flex: 1,
                    }}
                  >
                    {item.description}
                  </p>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      color: 'var(--accent-primary-hover)',
                    }}
                  >
                    <span>Open page</span>
                    <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>

          <div
            className="card"
            style={{
              marginTop: '2.25rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>
                Want to collaborate or discuss an opportunity?
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                Reach out via the contact form, one-click Copy Email, or review my
                resume PDF.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/resume" className="btn btn-secondary">
                <FileText size={16} />
                <span>Resume</span>
              </Link>
              <Link to="/contact" className="btn btn-primary">
                <Mail size={16} />
                <span>Get In Touch</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
