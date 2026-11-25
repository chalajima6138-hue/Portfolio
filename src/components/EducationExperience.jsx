import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function EducationExperience() {
  return (
    <section id="education" className="section education-section reveal" aria-labelledby="education-title">
      <div className="container">
        <div className="editorial-grid">
          <div className="editorial-label">
            <span className="editorial-kicker">Education</span>
            <h2 className="editorial-heading" id="education-title">Education</h2>
            <p className="editorial-sub">
              Formal computer science study at Jimma University.
            </p>
          </div>
          <article className="education-card">
            <div className="education-card__icon" aria-hidden="true">
              <GraduationCap size={22} />
            </div>
            <div className="education-card__content">
              <div className="education-card__meta">
                <span className="education-card__status">{educationData.status}</span>
                <span className="education-card__location">
                  <MapPin size={14} aria-hidden="true" />
                  {educationData.location}
                </span>
              </div>
              <h3>{educationData.institution}</h3>
              <p className="education-card__program">{educationData.program}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
