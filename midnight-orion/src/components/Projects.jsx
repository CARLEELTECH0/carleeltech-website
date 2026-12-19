import React, { useState, useMemo } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECT_CATEGORIES, FEATURED_PROJECTS, PROJECTS } from '../data/portfolio';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredFeatured = useMemo(() => {
    if (activeCategory === 'All') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const filteredRows = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <h2 className="section-title">Shipped systems</h2>
            <p className="section-lead">
              Selected robotics hardware, edge AI monitors, graph agents, and web applications with public code or live deployments.
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`filter-btn ${isActive ? 'active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {filteredFeatured.length > 0 && (
          <div
            className="featured-work-grid"
            style={
              filteredFeatured.length === 1
                ? { gridTemplateColumns: 'minmax(0, 1fr)' }
                : undefined
            }
          >
            {filteredFeatured.map((project) => (
              <article key={project.id} className="project-feature-card">
                {project.image && (
                  <div className="project-feature-media">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width="1280"
                      height="633"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}

                <div className="project-feature-body">
                  <div className="project-meta-row">
                    <span className="project-category">{project.category}</span>
                    <span className="tabular">{project.year}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.desc}</p>
                  <p className="project-stack">{project.stack}</p>

                  <div className="project-links">
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>{project.repoLabel || 'Repository'}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {filteredRows.length > 0 && (
          <div className="project-rows">
            {filteredRows.map((project) => (
              <article key={project.id} className="project-row">
                <div className="project-row-head">
                  <div className="project-meta-row" style={{ justifyContent: 'flex-start', gap: '12px' }}>
                    <span className="project-category">{project.category}</span>
                    <span className="tabular">{project.year}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <p className="project-desc">{project.desc}</p>
                  <p className="project-stack" style={{ marginTop: 0, paddingTop: 0 }}>
                    {project.stack}
                  </p>
                </div>

                <div className="project-row-actions">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      <span>Live demo</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>Code</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
