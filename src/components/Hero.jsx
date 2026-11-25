import React, { useState } from 'react';
import { ArrowRight, Download, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TelegramIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [imageError, setImageError] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      el.scrollIntoView({ behavior });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-layout">
          {/* Left Column: Editorial Introduction */}
          <div className="hero-animate">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow__dot" aria-hidden="true" />
              <span>Jimma University • INSA 2026 Summer Camp Graduate – Cybersecurity</span>
            </div>

            <h1 className="hero-name">{personalInfo.name}</h1>

            <p className="hero-identity">
              Full-Stack Developer | Cybersecurity Enthusiast | Computer Science Student
            </p>

            <h2 className="hero-headline">
              Building Secure Technology. Turning Ideas Into Solutions.
            </h2>

            <p className="hero-intro">
              I'm a Computer Science student at Jimma University interested in cybersecurity, software development, and building practical technology that solves real problems.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="hero-link-primary"
              >
                <span>Explore Projects</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              <a
                href={personalInfo.cvUrl}
                download="Chala_Jima_CV.pdf"
                className="hero-link-understated"
              >
                <Download size={14} aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="hero-link-understated"
              >
                <Mail size={14} aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            <div className="hero-meta-row">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={14} aria-hidden="true" />
                <span>Jimma, Ethiopia</span>
              </span>

              <span aria-hidden="true">·</span>

              <a href={personalInfo.socialLinks.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon size={14} />
                <span>GitHub</span>
              </a>

              <span aria-hidden="true">·</span>

              <a href={personalInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon size={14} />
                <span>LinkedIn</span>
              </a>

              <span aria-hidden="true">·</span>

              <a href={personalInfo.socialLinks.telegram} target="_blank" rel="noopener noreferrer">
                <TelegramIcon size={14} />
                <span>Telegram</span>
              </a>
            </div>
          </div>

          {/* Right Column: Artistic Monochrome Halftone Portrait */}
          <div className="hero-portrait-wrap hero-animate-delay">
            <div className="portrait-frame">
              {!imageError ? (
                <img
                  src={personalInfo.profileImage.src}
                  alt={personalInfo.profileImage.alt}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="portrait-fallback">
                  <ShieldCheck size={40} />
                  <span>{personalInfo.preferredName ? personalInfo.preferredName.slice(0, 2).toUpperCase() : 'CJ'}</span>
                </div>
              )}
            </div>
            <div className="portrait-caption">
              <span>Chala Jima</span>
              <span>Third-Year CS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
