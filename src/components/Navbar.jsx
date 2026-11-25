import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'achievements', 'projects', 'exploring', 'experience', 'education', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 130 && rect.bottom >= 130) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 992) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      target.scrollIntoView({ behavior });
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="nav-wordmark"
            aria-label="Chala Jima, home"
          >
            Chala Jima <span>/ CS</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const sectionTarget = link.href.replace('#', '');
              const isActive = activeSection === sectionTarget;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`desktop-nav__link${isActive ? ' is-active' : ''}`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <a
              href={personalInfo.portfolioPdfUrl || personalInfo.cvUrl}
              download="Chala_Jima_Portfolio.pdf"
              className="nav-pdf-link"
              title="Download Portfolio PDF"
            >
              <FileText size={13} aria-hidden="true" />
              <span>Portfolio PDF</span>
            </a>

            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          className={`mobile-navigation${mobileMenuOpen ? ' is-open' : ''}`}
          aria-hidden={!mobileMenuOpen}
        >
          <nav aria-label="Mobile navigation" className="mobile-nav-list">
            {navLinks.map((link) => {
              const sectionTarget = link.href.replace('#', '');
              const isActive = activeSection === sectionTarget;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                >
                  <span>{link.name}</span>
                  <span style={{ color: '#777777', fontSize: '0.8rem' }}>→</span>
                </a>
              );
            })}
          </nav>

          <div style={{ marginTop: '0.4rem' }}>
            <a
              href={personalInfo.portfolioPdfUrl || personalInfo.cvUrl}
              download="Chala_Jima_Portfolio.pdf"
              tabIndex={mobileMenuOpen ? 0 : -1}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              <FileText size={15} aria-hidden="true" />
              <span>Download Portfolio PDF</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
