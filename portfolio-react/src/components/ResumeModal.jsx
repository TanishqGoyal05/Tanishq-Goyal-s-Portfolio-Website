import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { profile } from '../data/profile';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel modal-panel-wide"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <FileText size={20} style={{ color: 'var(--accent-primary-hover)' }} />
            <div>
              <h3 id="resume-modal-title">Resume — {profile.name}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Tanishq Goyal — Resume (2026)
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <a
              href={profile.resume.viewUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <ExternalLink size={15} />
              <span>Open Tab</span>
            </a>
            <a
              href={profile.resume.downloadUrl}
              download={profile.resume.fileName}
              className="btn btn-primary btn-sm"
            >
              <Download size={15} />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close resume modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          <iframe
            src={profile.resume.viewUrl}
            title="Tanishq Goyal Resume PDF"
            className="pdf-frame"
          />
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            If your browser blocks inline PDF embedding, use{' '}
            <a
              href={profile.resume.viewUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--accent-secondary)', textDecoration: 'underline' }}
            >
              Open Tab
            </a>{' '}
            or{' '}
            <a
              href={profile.resume.downloadUrl}
              download={profile.resume.fileName}
              style={{ color: 'var(--accent-secondary)', textDecoration: 'underline' }}
            >
              Download PDF
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
