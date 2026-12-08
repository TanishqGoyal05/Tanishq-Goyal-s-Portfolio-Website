import {
  Award,
  Code2,
  Download,
  Eye,
  GraduationCap,
  Rocket,
  Users,
} from 'lucide-react';
import { profile } from '../data/profile';

const activityIconMap = {
  code: Code2,
  rocket: Rocket,
  users: Users,
};

export default function AboutSection({ onOpenResume }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About</span>
          <h1 className="section-title">Background &amp; Education</h1>
          <p className="section-subtitle">
            Combining computer science fundamentals with applied AI, full-stack
            engineering, and hands-on research.
          </p>
        </div>

        <div className="about-layout">
          <div className="card">
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
              Engineering with curiosity &amp; execution
            </h2>
            <div className="about-paragraphs" style={{ flex: 1 }}>
              {profile.about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
              <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem' }}>
                {profile.about.beyondCode}
              </p>
            </div>

            <div style={{ marginBottom: '1.35rem' }}>
              <p
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  marginBottom: '0.6rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Areas of Interest
              </p>
              <div className="interest-tags">
                {profile.about.areasOfInterest.map((area) => (
                  <span key={area} className="tag tag-accent">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onOpenResume}
              >
                <Eye size={15} />
                <span>View Resume PDF</span>
              </button>
              <a
                href={profile.resume.downloadUrl}
                download={profile.resume.fileName}
                className="btn btn-primary btn-sm"
              >
                <Download size={15} />
                <span>Download Latest Resume</span>
              </a>
            </div>
          </div>

          <div className="card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                marginBottom: '1rem',
              }}
            >
              <GraduationCap
                size={20}
                style={{ color: 'var(--accent-secondary)' }}
              />
              <h2 style={{ fontSize: '1.15rem' }}>Education</h2>
            </div>

            <div className="edu-stack">
              {profile.education.map((edu) => (
                <div key={edu.degree} className="edu-item">
                  <div className="edu-header">
                    <strong style={{ fontSize: '0.96rem' }}>{edu.degree}</strong>
                    <span className="edu-score">{edu.score}</span>
                  </div>
                  <p className="edu-meta">
                    {edu.institution} · {edu.duration}
                  </p>
                  {edu.coursework.length > 0 && (
                    <div
                      className="tech-row"
                      style={{ marginTop: '0.65rem' }}
                    >
                      {edu.coursework.map((course) => (
                        <span key={course} className="tech-chip">
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="card about-full-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                marginBottom: '0.9rem',
              }}
            >
              <Award size={20} style={{ color: 'var(--accent-amber)' }} />
              <h2 style={{ fontSize: '1.15rem' }}>Highlights &amp; Achievements</h2>
            </div>
            <ul className="timeline-list" style={{ margin: 0 }}>
              {profile.achievements.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="currently-grid">
          {profile.currentlyDoing.map((item) => {
            const Icon = activityIconMap[item.icon] || Code2;
            return (
              <div key={item.title} className="card card-interactive">
                <div className="cert-icon-box" style={{ marginBottom: '0.85rem' }}>
                  <Icon size={20} />
                </div>
                <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
