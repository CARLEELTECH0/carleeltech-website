import React, { useState } from 'react';
import { ARCHITECTURE_LAYERS } from '../data/portfolio';

const LAYER_COLORS = {
  brain: { fill: '#10243d', stroke: '#0a84ff', label: '#eef2f7' },
  spine: { fill: '#111c29', stroke: '#3b9eff', label: '#eef2f7' },
  chal: { fill: '#0f1b24', stroke: '#10b981', label: '#eef2f7' },
  jspp: { fill: '#171922', stroke: '#f59e0b', label: '#eef2f7' },
};

const Robotics = () => {
  const [selectedId, setSelectedId] = useState(ARCHITECTURE_LAYERS[0].id);
  const selected = ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedId) || ARCHITECTURE_LAYERS[0];

  return (
    <section id="architecture" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Jimoh OS robotics architecture</h2>
          <p className="section-lead">
            A clean-room dual-brain stack separating Python cognition from bare-metal C++ real-time control, so safety reflexes stay deterministic across wheeled, legged, and articulated platforms.
          </p>
        </div>

        <div className="arch-grid">
          <div className="arch-diagram-panel">
            <svg
              viewBox="0 0 520 420"
              className="arch-svg"
              role="img"
              aria-label="Jimoh OS four-layer architecture diagram: H3YBrain and Graphify above J-Runner 1 kHz C++ Spine, C-HAL Kinematics, and JSPP Provenance"
            >
              <defs>
                <marker
                  id="arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#4b6484" />
                </marker>
              </defs>

              {ARCHITECTURE_LAYERS.map((layer, index) => {
                const y = 20 + index * 98;
                const isSelected = layer.id === selectedId;
                const palette = LAYER_COLORS[layer.id];
                return (
                  <g
                    key={layer.id}
                    onClick={() => setSelectedId(layer.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <rect
                      x="24"
                      y={y}
                      width="472"
                      height="72"
                      rx="12"
                      fill={isSelected ? palette.fill : '#0b0f15'}
                      stroke={isSelected ? palette.stroke : 'rgba(226, 232, 240, 0.14)'}
                      strokeWidth={isSelected ? '2' : '1'}
                    />
                    <circle
                      cx="52"
                      cy={y + 36}
                      r="5"
                      fill={isSelected ? palette.stroke : '#4b5563'}
                    />
                    <text
                      x="74"
                      y={y + 32}
                      fill="#eef2f7"
                      fontFamily="Space Grotesk, sans-serif"
                      fontSize="16"
                      fontWeight="600"
                    >
                      {layer.shortLabel}
                    </text>
                    <text
                      x="74"
                      y={y + 52}
                      fill="#94a3b8"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="12"
                    >
                      {layer.title}
                    </text>
                    <text
                      x="474"
                      y={y + 41}
                      textAnchor="end"
                      fill={isSelected ? '#93c9ff' : '#7f8c9f'}
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="11"
                    >
                      {layer.runtime}
                    </text>

                    {index < ARCHITECTURE_LAYERS.length - 1 && (
                      <line
                        x1="260"
                        y1={y + 72}
                        x2="260"
                        y2={y + 94}
                        stroke="#4b6484"
                        strokeWidth="1.5"
                        markerEnd="url(#arrow-blue)"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="arch-detail-box" aria-live="polite">
              <h3 className="arch-detail-title">{selected.title}</h3>
              <p className="project-desc" style={{ fontSize: '0.92rem' }}>
                {selected.summary}
              </p>
              <ul className="arch-spec-list">
                {selected.specs.map((spec) => (
                  <li key={spec}>
                    <span className="arch-spec-dot" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="arch-layers" role="tablist" aria-label="Jimoh OS architecture layers">
            {ARCHITECTURE_LAYERS.map((layer) => {
              const isActive = layer.id === selectedId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`arch-layer-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedId(layer.id)}
                >
                  <div className="arch-layer-top">
                    <span className="arch-layer-title">{layer.shortLabel}</span>
                    <span className="arch-layer-runtime">{layer.runtime}</span>
                  </div>
                  <p className="arch-layer-summary">{layer.summary}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Robotics;
