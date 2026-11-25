import React from 'react';
import { BarChart3, Code2, ShieldCheck } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const focusAreas = [
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    description: 'Defensive API controls, rate limiting, security headers, and authentication log analysis.'
  },
  {
    icon: Code2,
    title: 'Full-Stack Engineering',
    description: 'Building structured web applications and backend services with React, Node.js, and PostgreSQL.'
  },
  {
    icon: BarChart3,
    title: 'Data Analysis',
    description: 'Developing analytical problem-solving alongside formal Computer Science coursework.'
  }
];

export default function About() {
  return (
    <section id="about" className="section section--alt reveal" aria-labelledby="about-title">
      <div className="container">
        <div className="editorial-grid">
          <div className="editorial-label">
            <span className="editorial-kicker">Introduction</span>
            <h2 className="editorial-heading" id="about-title">About</h2>
          </div>

          <div>
            <p className="about-prose">{personalInfo.bio}</p>

            <div className="about-pillars" aria-label="Professional interests">
              {focusAreas.map(({ icon: Icon, title, description }) => (
                <div className="about-pillar" key={title}>
                  <h3>
                    <Icon size={16} aria-hidden="true" />
                    <span>{title}</span>
                  </h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
