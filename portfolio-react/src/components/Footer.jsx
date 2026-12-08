import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

const footerRoutes = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills-certifications', label: 'Skills & Certs' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong>{profile.name}</strong> · Built with React &amp; Vite
        </div>

        <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
          {footerRoutes.map((route) => (
            <Link
              key={route.to}
              to={route.to}
              className="nav-link"
              style={{ padding: '0.2rem 0.4rem' }}
            >
              {route.label}
            </Link>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {profile.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="nav-link"
              style={{ padding: '0.2rem 0.4rem' }}
            >
              {social.name}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="nav-link"
            style={{ padding: '0.2rem 0.4rem' }}
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
