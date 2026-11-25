import React from 'react';
import { ShieldCheck, ArrowUp, Mail, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TelegramIcon } from './Icons';
import { personalInfo, navLinks } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, behavior });
  };

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      el.scrollIntoView({ behavior });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Identity Column */}
          <div style={{ maxWidth: '340px' }}>
            <div className="footer-brand">
              <div className="footer-brand__mark" aria-hidden="true">
                <ShieldCheck size={17} />
              </div>
              <span className="footer-brand__name">CHALA.DEV</span>
            </div>

            <p className="footer-desc">
              Full-Stack Developer &amp; Cybersecurity Enthusiast — third-year Computer Science student at Jimma University and INSA 2026 Summer Camp Graduate – Cybersecurity.
            </p>

            <div className="footer-quote">"{personalInfo.headline}"</div>
          </div>

          {/* Quick Navigation Column */}
          <div>
            <h4 className="footer-heading">Navigation</h4>
            <div className="footer-nav-grid">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="footer-nav-link"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="footer-heading">Connect</h4>
            <p className="footer-desc">
              Available for cybersecurity internships, software engineering projects, and technical collaboration.
            </p>
            <div className="footer-social-list">
              <a
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="footer-social-btn"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="footer-social-btn"
              >
                <LinkedinIcon size={17} />
              </a>
              <a
                href={personalInfo.socialLinks.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram Profile"
                className="footer-social-btn"
              >
                <TelegramIcon size={17} />
              </a>
              <a
                href={`mailto:${personalInfo.socialLinks.email}`}
                aria-label="Email Address"
                className="footer-social-btn"
              >
                <Mail size={17} />
              </a>
              <a
                href={`tel:${personalInfo.socialLinks.phonePrimary}`}
                aria-label="Phone Call"
                className="footer-social-btn"
              >
                <Phone size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div>
            © {currentYear} {personalInfo.name} • Computer Science Student, Jimma University. All rights reserved.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="footer-top-btn"
          >
            <span>Back to top</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
