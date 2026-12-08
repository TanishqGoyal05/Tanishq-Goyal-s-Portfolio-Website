import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  Mountain,
  X,
} from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [zoomedImage, setZoomedImage] = useState(null);

  useEffect(() => {
    if (!project) return undefined;
    setZoomedImage(null);
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        if (zoomedImage) {
          setZoomedImage(null);
        } else {
          onClose();
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, zoomedImage, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span
              className="mono"
              style={{
                fontSize: '0.76rem',
                color: 'var(--accent-secondary)',
                display: 'block',
                marginBottom: '0.2rem',
              }}
            >
              {project.context}
            </span>
            <h3 id="project-modal-title" style={{ fontSize: '1.35rem' }}>
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            {project.description}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
              >
                <ExternalLink size={15} />
                <span>Open Live App</span>
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <Github size={15} />
                <span>View Source Code</span>
              </a>
            )}
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '0.65rem' }}>
              Technologies Used
            </h4>
            <div className="tech-row">
              {project.techStack.map((tech) => (
                <span key={tech} className="tag tag-accent">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4
              style={{
                fontSize: '0.95rem',
                marginBottom: '0.65rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <CheckCircle2
                size={16}
                style={{ color: 'var(--accent-emerald)' }}
              />
              <span>Key Features</span>
            </h4>
            <ul className="timeline-list" style={{ margin: 0 }}>
              {project.features.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.1rem',
            }}
          >
            <div className="edu-item">
              <h4
                style={{
                  fontSize: '0.92rem',
                  marginBottom: '0.55rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <Mountain size={16} style={{ color: 'var(--accent-amber)' }} />
                <span>Challenges Faced</span>
              </h4>
              <ul className="timeline-list" style={{ margin: 0 }}>
                {project.challenges.map((ch) => (
                  <li key={ch}>{ch}</li>
                ))}
              </ul>
            </div>

            <div className="edu-item">
              <h4
                style={{
                  fontSize: '0.92rem',
                  marginBottom: '0.55rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <Lightbulb
                  size={16}
                  style={{ color: 'var(--accent-secondary)' }}
                />
                <span>What I Learned</span>
              </h4>
              <ul className="timeline-list" style={{ margin: 0 }}>
                {project.learnings.map((lrn) => (
                  <li key={lrn}>{lrn}</li>
                ))}
              </ul>
            </div>
          </div>

          {project.images.length > 0 && (
            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.65rem' }}>
                Screenshots (click to zoom)
              </h4>
              <div className="gallery-grid">
                {project.images.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    className="gallery-thumb"
                    onClick={() => setZoomedImage(src)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {zoomedImage && (
        <div
          className="modal-backdrop"
          style={{ zIndex: 140 }}
          onClick={(e) => {
            e.stopPropagation();
            setZoomedImage(null);
          }}
        >
          <div
            style={{ position: 'relative', maxWidth: '92vw', maxHeight: '90vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="icon-btn"
              onClick={() => setZoomedImage(null)}
              aria-label="Close zoomed screenshot"
              style={{ position: 'absolute', top: '-46px', right: 0 }}
            >
              <X size={18} />
            </button>
            <img
              src={zoomedImage}
              alt={project.title}
              style={{
                maxWidth: '90vw',
                maxHeight: '84vh',
                borderRadius: '0.85rem',
                objectFit: 'contain',
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
