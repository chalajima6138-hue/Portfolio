import React, { useState } from 'react';
import { Code2, Database, Globe2, Layers, Search, ShieldCheck, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const categoryIcons = {
  languages: Code2,
  frontend: Globe2,
  backend: Layers,
  database: Database,
  security: ShieldCheck,
  tools: Wrench
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const query = searchQuery.trim().toLowerCase();

  const visibleCategories = skillCategories
    .filter((category) => activeCategory === 'all' || category.id === activeCategory)
    .map((category) => ({
      ...category,
      visibleSkills: category.skills.filter((skill) =>
        `${skill} ${category.title} ${category.description}`.toLowerCase().includes(query)
      )
    }))
    .filter((category) => category.visibleSkills.length > 0);

  return (
    <section id="exploring" className="section skills-section reveal" aria-labelledby="skills-title">
      <div className="container">
        <div className="editorial-grid">
          <div className="editorial-label">
            <span className="editorial-kicker">Development Stack</span>
            <h2 className="editorial-heading" id="skills-title">Skills</h2>
            <p className="editorial-sub">
              Practical, project-supported skills across responsive interfaces, backend services, and application security.
            </p>
          </div>
          <div>
            <ul className="exploring-highlights" aria-label="Current technical interests">
              {[
                'Cybersecurity and secure application development',
                'Full-stack web development',
                'API security and backend engineering',
                'Software engineering and problem-solving',
                'Data analysis'
              ].map((item) => (
                <li className="exploring-highlight" key={item}>
                  <span className="exploring-highlight__bullet" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="skills-controls">
              <div className="skills-filters" role="group" aria-label="Filter skill categories">
                <button
                  type="button"
                  className={`skills-filter${activeCategory === 'all' ? ' is-active' : ''}`}
                  aria-pressed={activeCategory === 'all'}
                  onClick={() => setActiveCategory('all')}
                >
                  All
                </button>
                {skillCategories.map((category) => (
                  <button
                    type="button"
                    className={`skills-filter${activeCategory === category.id ? ' is-active' : ''}`}
                    aria-pressed={activeCategory === category.id}
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.title}
                  </button>
                ))}
              </div>

              <label className="skills-search">
                <Search size={16} aria-hidden="true" />
                <span className="sr-only">Search skills</span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search technologies"
                />
              </label>
            </div>

            {visibleCategories.length > 0 ? (
              <div className="skills-rows" aria-live="polite">
                {visibleCategories.map((category) => {
                  const Icon = categoryIcons[category.id] || Code2;
                  return (
                    <article className="skill-row" key={category.id}>
                      <h3 className="skill-row__title">
                        <Icon size={16} aria-hidden="true" />
                        {category.title}
                      </h3>
                      <ul className="skill-row__tags" aria-label={category.title}>
                        {category.visibleSkills.map((skill) => (
                          <li className="tech-pill" key={skill}>{skill}</li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="skills-empty" role="status">
                No skills match “{searchQuery}”. Try another search.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
