import { useEffect } from 'react';
import { Award, Download, ExternalLink, X } from 'lucide-react';

export default function AssetPreviewModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isPdf = item.assetType === 'pdf';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="asset-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel modal-panel-wide"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Award size={20} style={{ color: 'var(--accent-secondary)' }} />
            <div>
              <h3 id="asset-modal-title">{item.title}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {item.issuer} · {item.date}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <a
              href={item.assetUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <ExternalLink size={15} />
              <span>Open in Tab</span>
            </a>
            <a
              href={item.assetUrl}
              download
              className="btn btn-primary btn-sm"
            >
              <Download size={15} />
              <span>Download</span>
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close certificate preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          {isPdf ? (
            <iframe
              src={item.assetUrl}
              title={item.title}
              className="pdf-frame"
            />
          ) : (
            <img
              src={item.assetUrl}
              alt={item.title}
              style={{
                width: '100%',
                maxHeight: '72vh',
                objectFit: 'contain',
                borderRadius: '0.75rem',
                background: '#0b101b',
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
