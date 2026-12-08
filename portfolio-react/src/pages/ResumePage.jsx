import { Link } from 'react-router-dom';
import { ArrowRight, Download, ExternalLink, FileText, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function ResumePage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <span className="section-eyebrow">Resume</span>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1.25rem',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <h1 className="section-title">Curriculum Vitae</h1>
              <p className="section-subtitle">
                Review my latest resume below, open it in a new tab, or
                download a PDF copy.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a
                href={profile.resume.viewUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLink size={16} />
                <span>Open in New Tab</span>
              </a>
              <a
                href={profile.resume.downloadUrl}
                download={profile.resume.fileName}
                className="btn btn-primary"
              >
                <Download size={16} />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '1rem',
              paddingBottom: '0.85rem',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <FileText size={18} style={{ color: 'var(--accent-secondary)' }} />
              <span className="mono" style={{ fontSize: '0.86rem' }}>
                Tanishq Goyal — Resume (2026)
              </span>
            </div>
            <Link to="/contact" className="btn btn-ghost btn-sm">
              <Mail size={14} />
              <span>Contact Me</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <iframe
            src={profile.resume.viewUrl}
            title="Tanishq Goyal Resume PDF"
            className="resume-page-frame"
          />

          <p
            style={{
              fontSize: '0.86rem',
              color: 'var(--text-muted)',
              marginTop: '0.9rem',
            }}
          >
            If your browser does not render embedded PDFs inline, use{' '}
            <a
              href={profile.resume.viewUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--accent-secondary)', textDecoration: 'underline' }}
            >
              Open in New Tab
            </a>{' '}
            or{' '}
            <a
              href={profile.resume.downloadUrl}
              download={profile.resume.fileName}
              style={{ color: 'var(--accent-secondary)', textDecoration: 'underline' }}
            >
              Download Resume PDF
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
