import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  _gotcha: '',
};

export default function ContactSection({ onOpenResume }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = profile.email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus({
        type: 'error',
        message: 'Please fill out all required fields before sending.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    if (!profile.formEndpoint) {
      setStatus({
        type: 'error',
        message: `Form endpoint is not configured. Please copy ${profile.email} to reach out directly.`,
      });
      return;
    }

    setStatus({ type: 'loading', message: '' });

    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _subject: `Portfolio Contact: ${subject}`,
          _gotcha: form._gotcha,
        }),
      });

      if (!response.ok) {
        const errBody = await response.json().catch(() => null);
        const errMessage =
          errBody?.errors?.[0]?.message ||
          'Unable to submit the form right now. You can use the Copy Email button instead.';
        throw new Error(errMessage);
      }

      setStatus({
        type: 'success',
        message:
          "Message sent successfully! Thank you for reaching out — I'll respond soon.",
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err instanceof Error && err.message
            ? err.message
            : 'Network error while sending your message. Please copy my email directly.',
      });
    }
  };

  const isLoading = status.type === 'loading';

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h1 className="section-title">Let&apos;s Connect</h1>
          <p className="section-subtitle">
            Interested in collaborating on software engineering, AI/RAG systems,
            or research projects? Send a message or copy my email directly.
          </p>
        </div>

        <div className="contact-grid">
          <div className="card">
            <h2 style={{ fontSize: '1.22rem', marginBottom: '0.35rem' }}>
              Send a Message
            </h2>
            <p
              style={{
                fontSize: '0.88rem',
                color: 'var(--text-muted)',
                marginBottom: '1.35rem',
              }}
            >
              Submissions are routed via the configured form endpoint, with an
              instant email fallback beside this form.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="_gotcha"
                value={form._gotcha}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                style={{ display: 'none' }}
                aria-hidden="true"
              />

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Alex Rivera"
                    value={form.name}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  />
                </div>

                <div className="field">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="alex@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship / Project Collaboration"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about the role, project, or idea..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isLoading}
                style={{ width: '100%' }}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={17} className="spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {status.type === 'success' && (
                <div className="status-banner success" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="status-banner error" role="alert">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="card">
              <h2 style={{ fontSize: '1.18rem', marginBottom: '0.9rem' }}>
                Direct Channels
              </h2>

              <div className="contact-channel-list">
                <div className="channel-row">
                  <div className="channel-left">
                    <Mail
                      size={18}
                      style={{ color: 'var(--accent-secondary)', flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Email
                      </div>
                      <a
                        href={`mailto:${profile.email}`}
                        className="channel-value"
                        style={{ display: 'block' }}
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>

                {profile.socials.map((social) => {
                  const Icon =
                    social.name === 'GitHub'
                      ? Github
                      : social.name === 'LinkedIn'
                        ? Linkedin
                        : Instagram;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="channel-row"
                    >
                      <div className="channel-left">
                        <Icon
                          size={18}
                          style={{ color: 'var(--accent-primary-hover)', flexShrink: 0 }}
                        />
                        <div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {social.name}
                          </div>
                          <div className="channel-value">{social.handle}</div>
                        </div>
                      </div>
                      <ExternalLink size={15} style={{ color: 'var(--text-muted)' }} />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.12rem', marginBottom: '0.35rem' }}>
                Resume PDF
              </h2>
              <p
                style={{
                  fontSize: '0.86rem',
                  color: 'var(--text-muted)',
                  marginBottom: '1rem',
                }}
              >
                Preview my latest resume directly in the browser or download a
                copy for offline review.
              </p>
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
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
