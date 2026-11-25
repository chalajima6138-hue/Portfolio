import React from 'react';
import { Trophy, ShieldCheck } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Achievements() {
  const achievements = personalInfo.achievements || [];

  return (
    <section id="achievements" className="section reveal" aria-labelledby="achievements-title">
      <div className="container">
        <div className="editorial-grid">
          <div className="editorial-label">
            <span className="editorial-kicker">Recognition</span>
            <h2 className="editorial-heading" id="achievements-title">Achievements</h2>
            <p className="editorial-sub">
              Official cybersecurity graduation and competitive technical achievement.
            </p>
          </div>

          <div className="achievements-list">
            {achievements.map((item) => {
              const isCompetition = item.type === 'competition';
              const Icon = isCompetition ? Trophy : ShieldCheck;
              return (
                <article
                  key={item.id}
                  className={`achievement-item${isCompetition ? ' achievement-item--featured' : ''}`}
                >
                  <div className="achievement-item__meta">
                    <span>{isCompetition ? 'Hackathon' : '2026 • Cybersecurity'}</span>
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
