import React, { useState } from 'react';
import { ECOSYSTEM_TABS } from '../data/portfolio';

const Ecosystem = () => {
  const [activeTabId, setActiveTabId] = useState(ECOSYSTEM_TABS[0].id);
  const currentTab = ECOSYSTEM_TABS.find((t) => t.id === activeTabId) || ECOSYSTEM_TABS[0];

  return (
    <section id="ecosystem" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Project index</h2>
          <p className="section-lead">
            Breadth across CARLEELTECH’s 37-project engineering catalog spanning microcontrollers, enclosures, web platforms, and automation pipelines.
          </p>
        </div>

        <div className="ecosystem-tabs" role="tablist" aria-label="Engineering catalog categories">
          {ECOSYSTEM_TABS.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="ecosystem-panel" role="tabpanel" aria-label={currentTab.label}>
          {currentTab.items.map((item) => (
            <div key={item.name} className="ecosystem-row">
              <span className="ecosystem-name">{item.name}</span>
              <span className="ecosystem-tech">{item.tech}</span>
              <span className="ecosystem-status tabular">{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;
