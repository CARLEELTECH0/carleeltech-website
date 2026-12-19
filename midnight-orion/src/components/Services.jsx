import React from 'react';
import { DOMAINS } from '../data/portfolio';

const Services = () => {
  return (
    <section id="domains" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Engineering domains</h2>
          <p className="section-lead">
            Full-stack execution across physical hardware, circuit boards, parametric CAD, AI agent tooling, and cloud software.
          </p>
        </div>

        <div className="domain-table">
          {DOMAINS.map((domain) => (
            <div key={domain.title} className="domain-row">
              <h3 className="domain-title">{domain.title}</h3>
              <p className="domain-desc">{domain.desc}</p>
              <p className="domain-tools">{domain.tools}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
