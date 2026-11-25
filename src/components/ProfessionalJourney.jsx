import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { professionalJourney } from '../data/portfolioData';

export default function ProfessionalJourney() {
  return (
    <section id="experience" className="section professional-journey reveal" aria-labelledby="journey-title">
      <div className="container">
        <div className="editorial-grid">
          <div className="editorial-label">
            <span className="editorial-kicker">Experience</span>
            <h2 className="editorial-heading" id="journey-title">Experience</h2>
            <p className="editorial-sub">
              Hands-on work across application and systems security.
            </p>
          </div>
          <div className="journey-timeline">
            {professionalJourney.map((item) => (
              <article className="journey-entry" key={item.id}>
                <span className="journey-entry__marker" aria-hidden="true">
                  <ShieldCheck size={14} />
                </span>
                <div className="journey-entry__content">
                  <p className="journey-entry__eyebrow">{item.subtitle}</p>
                  <h3>{item.title}</h3>
                  <p className="journey-entry__description">{item.description}</p>
                  <ul className="journey-entry__tags" aria-label={`${item.title} technologies`}>
                    {item.technologies.map((technology) => (
                      <li className="tech-pill" key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
