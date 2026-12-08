import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import ProjectModal from './ProjectModal';
import ResumeModal from './ResumeModal';
import AssetPreviewModal from './AssetPreviewModal';

const PAGE_TITLES = {
  '/': 'Tanishq Goyal — Software Engineer & AI Builder',
  '/about': 'About — Tanishq Goyal',
  '/projects': 'Projects — Tanishq Goyal',
  '/experience': 'Experience — Tanishq Goyal',
  '/skills-certifications': 'Skills & Certifications — Tanishq Goyal',
  '/certifications': 'Skills & Certifications — Tanishq Goyal',
  '/skills': 'Skills & Certifications — Tanishq Goyal',
  '/resume': 'Resume — Tanishq Goyal',
  '/contact': 'Contact — Tanishq Goyal',
};

export default function Layout() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('portfolio-theme') || 'dark';
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [previewAsset, setPreviewAsset] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title =
      PAGE_TITLES[location.pathname] || 'Tanishq Goyal — Portfolio';
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(pct);
      setShowBackToTop(scrollTop > 320);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-shell">
      <div className="ambient-bg" aria-hidden="true" />
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main className="app-main">
        <div key={location.pathname} className="page-transition">
          <Outlet
            context={{
              onSelectProject: setSelectedProject,
              onOpenResume: () => setResumeOpen(true),
              onPreviewAsset: setPreviewAsset,
            }}
          />
        </div>
      </main>

      <Footer />

      {showBackToTop && (
        <button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} />
        </button>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      <AssetPreviewModal
        item={previewAsset}
        onClose={() => setPreviewAsset(null)}
      />
    </div>
  );
}
