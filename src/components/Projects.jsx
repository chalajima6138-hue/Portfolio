import React, { useState } from 'react';
import { Shield, Terminal, Award, Info, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

const categories = ['All', 'Cybersecurity', 'Full-Stack', 'Concepts'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((project) => selectedCategory === 'Concepts'
      ? project.statusType === 'concept'
      : project.category === selectedCategory);

  const proofProject = filteredProjects.find((p) => p.id === 'proof-startup');
  const secureApiProject = filteredProjects.find((p) => p.id === 'secureapi-guard');
  const otherProjects = filteredProjects.filter(
    (p) => p.id !== 'proof-startup' && p.id !== 'secureapi-guard'
  );

  return (
    <section id="projects" className="section section--alt reveal" aria-labelledby="projects-title">
      <div className="container">
        <div className="editorial-grid">
          <div className="editorial-label">
            <span className="editorial-kicker">Selected Work</span>
            <h2 className="editorial-heading" id="projects-title">Projects</h2>
            <p className="editorial-sub">
              Practical implementations and software concepts across security and full-stack engineering.
            </p>
          </div>

          <div>
            <div className="project-filters" role="group" aria-label="Filter projects">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={`project-filter${selectedCategory === category ? ' is-active' : ''}`}
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}{category === 'All' ? ` (${projects.length})` : ''}
                </button>
              ))}
            </div>

            <div className="projects-editorial" aria-live="polite">
              {/* Featured Lead: PROOF */}
              {proofProject && (
                <article className="project-lead">
                  <div>
                    <div className="project-status-line">
                      <span>{proofProject.category}</span>
                      <span>•</span>
                      <span>{proofProject.status}</span>
                    </div>
                    <h3>{proofProject.title}</h3>
                    <p className="project-subtitle">{proofProject.subtitle}</p>
                    <p className="project-desc">{proofProject.shortDescription}</p>
                    <ul className="project-tags" aria-label={`${proofProject.title} technologies`}>
                      {proofProject.technologies.map((tech) => (
                        <li className="tech-pill" key={tech}>{tech}</li>
                      ))}
                    </ul>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(proofProject)}
                        className="btn btn-primary"
                      >
                        <Info size={14} aria-hidden="true" />
                        <span>Project details</span>
                      </button>
                      {proofProject.githubUrl && (
                        <a href={proofProject.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                          <span>GitHub</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="project-visual-box" aria-hidden="true">
                    <div className="visual-diagram">
                      <span className="visual-node visual-node--dark">
                        <Award size={13} />
                        <span>Practical Work</span>
                      </span>
                      <span>→</span>
                      <span className="visual-node">Verified Evidence</span>
                    </div>
                    <span className="visual-caption">Evidence-first talent platform architecture</span>
                  </div>
                </article>
              )}

              {/* Featured Security: SecureAPI Guard (High-Contrast Charcoal Panel) */}
              {secureApiProject && (
                <article className="project-lead project-lead--dark">
                  <div>
                    <div className="project-status-line">
                      <span>{secureApiProject.category}</span>
                      <span>•</span>
                      <span>{secureApiProject.status}</span>
                    </div>
                    <h3>{secureApiProject.title}</h3>
                    <p className="project-subtitle">{secureApiProject.subtitle}</p>
                    <p className="project-desc">{secureApiProject.shortDescription}</p>
                    <ul className="project-tags" aria-label={`${secureApiProject.title} technologies`}>
                      {secureApiProject.technologies.map((tech) => (
                        <li className="tech-pill" key={tech}>{tech}</li>
                      ))}
                    </ul>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(secureApiProject)}
                        className="btn btn-secondary"
                      >
                        <Info size={14} aria-hidden="true" />
                        <span>Project details</span>
                      </button>
                      {secureApiProject.githubUrl && (
                        <a href={secureApiProject.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ color: '#ffffff', borderColor: '#444444' }}>
                          <span>GitHub</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="project-visual-box" aria-hidden="true">
                    <div className="visual-diagram">
                      <span className="visual-node">Client</span>
                      <span>→</span>
                      <span className="visual-node">
                        <Shield size={13} />
                        <span>Rate Limit + Helmet</span>
                      </span>
                      <span>→</span>
                      <span className="visual-node">API</span>
                    </div>
                    <span className="visual-caption">Request tracking • Protected routes • Monitoring</span>
                  </div>
                </article>
              )}

              {/* Remaining Projects as Clean Editorial Index Rows */}
              {otherProjects.length > 0 && (
                <div className="project-index-list">
                  {otherProjects.map((project) => (
                    <article className="project-index-row" key={project.id}>
                      <div>
                        <div className="project-status-line" style={{ marginBottom: '0.3rem' }}>
                          <span>{project.category}</span>
                          <span>•</span>
                          <span>{project.status}</span>
                        </div>
                        <h3>{project.title}</h3>
                        <p>{project.shortDescription}</p>
                        <ul className="project-tags" style={{ marginBottom: 0 }} aria-label={`${project.title} technologies`}>
                          {project.technologies.map((tech) => (
                            <li className="tech-pill" key={tech}>{tech}</li>
                          ))}
                        </ul>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                        {project.id === 'mini-ids' && (
                          <span className="tech-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Terminal size={12} aria-hidden="true" />
                            <span>auth.log</span>
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => setActiveModalProject(project)}
                          className="btn btn-outline"
                        >
                          <span>Details</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
}
