import { ArrowUpRight, Briefcase, ExternalLink, FileText } from 'lucide-react';
import { experiences } from '../data/experience';
import { projects } from '../data/projects';

export default function ExperienceSection({ onSelectProject, onPreviewAsset }) {
  const handleViewProject = (projectId) => {
    const match = projects.find((p) => p.id === projectId);
    if (match) onSelectProject(match);
  };

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Experience</span>
          <h1 className="section-title">Experience, Research &amp; Involvement</h1>
          <p className="section-subtitle">
            Academic research in neuroinformatics, quantitative simulations,
            hackathons, technical assessments, and student builder communities.
          </p>
        </div>

        <div className="timeline">
          {experiences.map((item) => (
            <article key={item.id} className="card timeline-item">
              <div className="timeline-meta">
                <span className="tag tag-accent" style={{ width: 'fit-content' }}>
                  <Briefcase size={12} />
                  <span>{item.type}</span>
                </span>
                <span className="timeline-date">{item.duration}</span>
                <span className="timeline-org">{item.organization}</span>
              </div>

              <div>
                <h3 style={{ fontSize: '1.18rem', marginBottom: '0.2rem' }}>
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--accent-primary-hover)',
                    fontWeight: 600,
                    marginBottom: '0.65rem',
                  }}
                >
                  {item.role}
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  {item.description}
                </p>

                {item.highlights.length > 0 && (
                  <ul className="timeline-list">
                    {item.highlights.map((hl) => (
                      <li key={hl}>{hl}</li>
                    ))}
                  </ul>
                )}

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.85rem',
                    marginTop: '0.85rem',
                  }}
                >
                  <div className="tech-row">
                    {item.techStack.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                    {item.relatedProjectId && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleViewProject(item.relatedProjectId)}
                      >
                        <span>View Related Project</span>
                        <ArrowUpRight size={14} />
                      </button>
                    )}

                    {item.certificatePath && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() =>
                          onPreviewAsset({
                            title: item.title,
                            issuer: item.organization,
                            date: item.duration,
                            assetUrl: item.certificatePath,
                            assetType: item.certificatePath.endsWith('.pdf')
                              ? 'pdf'
                              : 'image',
                          })
                        }
                      >
                        <FileText size={14} />
                        <span>View Certificate</span>
                      </button>
                    )}

                    {item.externalLink && (
                      <a
                        href={item.externalLink}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <ExternalLink size={14} />
                        <span>Credential</span>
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
