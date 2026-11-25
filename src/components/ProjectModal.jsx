import React, { useEffect } from 'react';
import { X, ShieldAlert, Cpu, AlertTriangle, CheckCircle, Lock, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project || project.isConfidential) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="project-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="project-modal-content">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project modal"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            background: '#f5f5f5',
            border: '1px solid #e5e5e5',
            color: '#111111',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div style={{ marginBottom: '1.25rem', paddingRight: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
            <span className="tech-pill" style={{ background: '#111111', color: '#ffffff', borderColor: '#111111' }}>
              {project.category}
            </span>
            <span className="tech-pill">
              {project.status}
            </span>
          </div>

          <h3 id="modal-project-title" style={{ fontSize: '1.65rem', fontWeight: 800, color: '#111111', marginBottom: '0.25rem' }}>
            {project.title}
          </h3>

          <p style={{ fontSize: '0.95rem', color: '#555555', fontFamily: 'var(--font-mono)' }}>
            {project.subtitle}
          </p>
        </div>

        {/* Technologies Stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.5rem' }}>
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-pill">{tech}</span>
          ))}
        </div>

        {/* Overview */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#111111', fontFamily: 'var(--font-mono)', marginBottom: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Layers size={15} />
            <span>Project Overview</span>
          </h4>
          <p style={{ color: '#444444', fontSize: '0.92rem', lineHeight: 1.65 }}>
            {project.overview}
          </p>
        </div>

        {/* Architecture */}
        <div style={{ marginBottom: '1.5rem', padding: '1.15rem', borderRadius: 'var(--radius-md)', background: '#f5f5f5', border: '1px solid #e5e5e5' }}>
          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#111111', fontFamily: 'var(--font-mono)', marginBottom: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Cpu size={15} />
            <span>System Architecture</span>
          </h4>
          <p style={{ color: '#333333', fontSize: '0.88rem', lineHeight: 1.6 }}>
            {project.architecture}
          </p>
        </div>

        {/* Key Features */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#111111', fontFamily: 'var(--font-mono)', marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <CheckCircle size={15} />
            <span>Key Features &amp; Implementation</span>
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {project.features.map((feature, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.87rem', color: '#444444', lineHeight: 1.55 }}>
                <span style={{ color: '#111111', flexShrink: 0, fontWeight: 700 }}>•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Testing Results */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#111111', fontFamily: 'var(--font-mono)', marginBottom: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldAlert size={15} />
            <span>Testing &amp; Validation Results</span>
          </h4>
          <p style={{ color: '#444444', fontSize: '0.87rem', lineHeight: 1.6 }}>
            {project.testingResults}
          </p>
        </div>

        {/* Limitations */}
        <div style={{ marginBottom: '1.75rem', padding: '1rem 1.15rem', borderRadius: 'var(--radius-md)', background: '#f5f5f5', border: '1px solid #d4d4d4' }}>
          <h4 style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#111111', fontFamily: 'var(--font-mono)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <AlertTriangle size={14} />
            <span>Scope &amp; Engineering Limitations</span>
          </h4>
          <p style={{ color: '#555555', fontSize: '0.83rem', lineHeight: 1.55 }}>
            {project.limitations}
          </p>
        </div>

        {/* Modal Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.85rem', borderTop: '1px solid #e5e5e5', paddingTop: '1.15rem' }}>
          <button type="button" onClick={onClose} className="btn btn-secondary">
            Close
          </button>

          {project.isConfidential ? (
            <span className="tech-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Lock size={14} />
              <span>Private Codebase</span>
            </span>
          ) : project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <GithubIcon size={15} />
              <span>View Repository</span>
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
