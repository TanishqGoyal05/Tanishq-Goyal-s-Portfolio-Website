import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <div
          className="card"
          style={{
            maxWidth: '580px',
            margin: '2rem auto',
            textAlign: 'center',
            padding: '2.5rem 1.75rem',
          }}
        >
          <span className="section-eyebrow" style={{ marginBottom: '0.75rem' }}>
            404
          </span>
          <h1 className="section-title" style={{ marginBottom: '0.75rem' }}>
            Page Not Found
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            The route you requested does not exist. Return to the home page or
            use the navigation bar above.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
