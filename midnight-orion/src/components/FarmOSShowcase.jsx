import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FARMOS_CASE } from '../data/portfolio';

const FarmOSShowcase = () => {
  return (
    <section id="farmos" className="section">
      <div className="container">
        <div className="case-grid">
          <div className="case-image-frame">
            <img
              src={FARMOS_CASE.image}
              alt={FARMOS_CASE.imageAlt}
              width="1400"
              height="788"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="case-details">
            <h2 className="case-title">{FARMOS_CASE.title}</h2>
            <p className="case-text">{FARMOS_CASE.summary}</p>

            <div className="sector-list">
              {FARMOS_CASE.sectors.map((sector) => (
                <div key={sector.name} className="sector-item">
                  <span className="sector-name">{sector.name}</span>
                  <span className="sector-metric">{sector.detail}</span>
                </div>
              ))}
            </div>

            <div style={{ paddingTop: '4px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '18px' }}>
              <a
                href={FARMOS_CASE.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>View FarmOS overview</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                {FARMOS_CASE.stage}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FarmOSShowcase;
