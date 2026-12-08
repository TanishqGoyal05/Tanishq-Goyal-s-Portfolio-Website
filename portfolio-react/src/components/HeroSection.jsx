import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  Eye,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import { profile } from '../data/profile';

const iconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Instagram: Instagram,
};

export default function HeroSection({ onOpenResume }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <span className="pulse-dot" />
            <span>Open to SDE, AI/RAG &amp; Research Opportunities</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </h1>

          <p className="hero-subtitle">{profile.subtitle}</p>

          <p className="hero-description">{profile.heroDescription}</p>

          <div className="hero-cta-row">
            <Link to="/projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              <Mail size={17} />
              <span>Contact Me</span>
            </Link>
          </div>

          <div className="hero-socials">
            {profile.socials.map((social) => {
              const Icon = iconMap[social.name] || Github;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <Icon size={15} />
                  <span>{social.name}</span>
                </a>
              );
            })}
            <a href={`mailto:${profile.email}`} className="social-pill">
              <Mail size={15} />
              <span>Gmail</span>
            </a>
          </div>
        </div>

        <aside className="hero-card" aria-label="Profile overview">
          <div className="hero-avatar-wrap">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="hero-avatar"
            />
            <div className="hero-card-meta">
              <h3>{profile.name}</h3>
              <p>B.Tech CSE · VIT Chennai</p>
              <p className="mono" style={{ fontSize: '0.78rem', marginTop: '0.2rem' }}>
                {profile.location} · Class of 2028
              </p>
            </div>
          </div>

          <div className="stat-grid">
            <div className="stat-box">
              <div className="stat-value">8.37</div>
              <div className="stat-label">CGPA / 10.0</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">5+</div>
              <div className="stat-label">Shipped Projects</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">SRIP &apos;26</div>
              <div className="stat-label">CNI Research Intern</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">10</div>
              <div className="stat-label">Certs &amp; Badges</div>
            </div>
          </div>

          <div className="resume-strip">
            <div className="resume-strip-label">
              <span>Latest Resume</span>
              <span className="mono">PDF · 2026</span>
            </div>
            <div className="resume-actions">
              {onOpenResume ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={onOpenResume}
                >
                  <Eye size={15} />
                  <span>View Resume</span>
                </button>
              ) : (
                <Link to="/resume" className="btn btn-secondary btn-sm">
                  <Eye size={15} />
                  <span>View Resume</span>
                </Link>
              )}
              <a
                href={profile.resume.downloadUrl}
                download={profile.resume.fileName}
                className="btn btn-primary btn-sm"
              >
                <Download size={15} />
                <span>Download</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
