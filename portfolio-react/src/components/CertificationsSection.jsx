import { useMemo, useState } from 'react';
import {
  Award,
  BadgeCheck,
  ExternalLink,
  Eye,
  FileText,
} from 'lucide-react';
import {
  certificationCategories,
  certifications,
} from '../data/certifications';

export default function CertificationsSection({ onPreviewAsset }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCerts = useMemo(() => {
    if (activeCategory === 'All') return certifications;
    return certifications.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Credentials</span>
          <h2 className="section-title">Certifications &amp; Course Badges</h2>
          <p className="section-subtitle">
            Verified course badges, research &amp; hackathon certificates, and
            industry simulations—with inline PDF/certificate previews and
            credential verification links.
          </p>
        </div>

        <div
          className="filter-bar"
          role="tablist"
          aria-label="Filter certifications by category"
        >
          {certificationCategories.map((category) => (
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

        <div className="certs-grid">
          {filteredCerts.map((cert) => {
            const isLocal = cert.assetType === 'pdf' || cert.assetType === 'image';

            return (
              <article key={cert.id} className="card card-interactive cert-card">
                <div className="cert-top">
                  <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                    {cert.previewImage ? (
                      <img
                        src={cert.previewImage}
                        alt={cert.title}
                        className="cert-thumb"
                        loading="lazy"
                      />
                    ) : (
                      <div className="cert-icon-box">
                        {cert.assetType === 'pdf' ? (
                          <FileText size={20} />
                        ) : (
                          <Award size={20} />
                        )}
                      </div>
                    )}

                    <div>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.73rem',
                          color: 'var(--accent-secondary)',
                          display: 'block',
                          marginBottom: '0.2rem',
                        }}
                      >
                        {cert.kind}
                      </span>
                      <h3 style={{ fontSize: '1.05rem', lineHeight: 1.3 }}>
                        {cert.title}
                      </h3>
                      <p
                        style={{
                          fontSize: '0.84rem',
                          color: 'var(--text-muted)',
                          marginTop: '0.2rem',
                        }}
                      >
                        {cert.issuer} · {cert.date}
                      </p>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)' }}>
                  {cert.description}
                </p>

                <div>
                  <span className="tag">{cert.category}</span>
                </div>

                <div className="cert-actions">
                  {isLocal ? (
                    <>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onPreviewAsset(cert)}
                      >
                        <Eye size={14} />
                        <span>
                          {cert.assetType === 'pdf'
                            ? 'Preview PDF'
                            : 'View Certificate'}
                        </span>
                      </button>
                      <a
                        href={cert.assetUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <ExternalLink size={14} />
                        <span>Open File</span>
                      </a>
                    </>
                  ) : (
                    <a
                      href={cert.assetUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <ExternalLink size={14} />
                      <span>View Certificate</span>
                    </a>
                  )}

                  {cert.verifyUrl && cert.verifyUrl !== cert.assetUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <BadgeCheck size={14} />
                      <span>Verify Badge</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
