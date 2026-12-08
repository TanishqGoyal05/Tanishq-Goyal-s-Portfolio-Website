import { useMemo, useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Github, Sparkles } from 'lucide-react';
import { projectCategories, projects } from '../data/projects';

export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h1 className="section-title">Featured Engineering Work</h1>
          <p className="section-subtitle">
            Cloud-deployed AI &amp; forecasting apps, hackathon builds, WebXR
            experiences, and Solidity smart contracts. Click any project for
            architecture details, challenges, and screenshots.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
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
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                      }}
                    >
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
                      <h4 style={{ fontSize: '1.15rem', color: '#f8fafc' }}>
                        {project.title}
                      </h4>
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
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="tech-chip">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>

                <div className="project-footer">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onSelectProject(project)}
                  >
                    <Code2 size={14} />
                    <span>Project Details</span>
                    <ArrowUpRight size={14} />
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
                        title="Open Live App"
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
  );
}
