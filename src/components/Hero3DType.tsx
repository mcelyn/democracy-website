import { useState, type CSSProperties } from 'react';
import { HERO_PILLARS } from '../data/researchStats';
import { Pillar } from '../types/proposal';

interface Hero3DTypeProps {
  onSelectPillarForDraft: (pillar: Pillar) => void;
}

export function Hero3DType({ onSelectPillarForDraft }: Hero3DTypeProps) {
  const [activePillar, setActivePillar] = useState<Pillar | null>(null);
  const [spinCounts, setSpinCounts] = useState<Record<Pillar, number>>({
    listen: 0,
    measure: 0,
    dismantle: 0,
  });
  const [tilts, setTilts] = useState<Record<Pillar, { rx: number; ry: number }>>({
    listen: { rx: 0, ry: 0 },
    measure: { rx: 0, ry: 0 },
    dismantle: { rx: 0, ry: 0 },
  });

  const handleWordClick = (id: Pillar) => {
    setSpinCounts((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));
    setActivePillar((prev) => (prev === id ? null : id));
  };

  const handlePointerMove = (
    id: Pillar,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5;
    setTilts((prev) => ({
      ...prev,
      [id]: {
        rx: Number((-yRatio * 10).toFixed(2)),
        ry: Number((xRatio * 10).toFixed(2)),
      },
    }));
  };

  const handlePointerLeave = (id: Pillar) => {
    setTilts((prev) => ({
      ...prev,
      [id]: { rx: 0, ry: 0 },
    }));
  };

  return (
    <section id="top" className="hero-stage" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-top-meta">
          <div>
            <span className="mono-label" style={{ color: '#DDF02B' }}>
              Campaign for Institutional Democracy
            </span>
            <h1 id="hero-title" className="hero-tagline-serif">
              Present ≠ Included — Empowering individuals beyond DEI through democracy.
            </h1>
          </div>

          <div className="hero-instruction mono-label">
            <span className="spin-pulse-dot" aria-hidden="true" />
            <span>Click any 3D word to spin &amp; inspect</span>
          </div>
        </div>

        <div className="hero-3d-grid" role="region" aria-label="Interactive 3D framework words">
          {HERO_PILLARS.map((pillar) => {
            const isExpanded = activePillar === pillar.id;
            const spins = spinCounts[pillar.id];
            const tilt = tilts[pillar.id];

            const cubeStyle: CSSProperties = {
              transform: `rotateX(${spins * 360 + tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            };

            return (
              <div key={pillar.id}>
                <button
                  type="button"
                  className="word-3d-button"
                  aria-expanded={isExpanded}
                  aria-controls={`pillar-brief-${pillar.id}`}
                  onClick={() => handleWordClick(pillar.id)}
                  onMouseMove={(e) => handlePointerMove(pillar.id, e)}
                  onMouseLeave={() => handlePointerLeave(pillar.id)}
                >
                  <span className="word-3d-cube" style={cubeStyle}>
                    <span className="word-3d-face">
                      <span className="word-3d-text-wrap">
                        <span className="word-3d-main">{pillar.word}</span>
                      </span>

                      <span className="word-3d-side-meta">
                        <span className="word-3d-index">{pillar.index}</span>
                        <span className="word-3d-action-hint">
                          {isExpanded ? 'Spin again / Collapse' : 'Click to spin 360° →'}
                        </span>
                      </span>
                    </span>
                  </span>
                </button>

                {isExpanded && (
                  <div
                    id={`pillar-brief-${pillar.id}`}
                    className="word-3d-panel"
                    role="region"
                    aria-label={`${pillar.word} framework details`}
                  >
                    <div>
                      <p className="mono-label" style={{ color: '#FFAA00', marginBottom: '0.45rem' }}>
                        {pillar.subtitle}
                      </p>
                      <p className="word-3d-panel-desc">{pillar.description}</p>
                      <ul
                        style={{
                          margin: '0.85rem 0 1rem',
                          paddingLeft: '1.15rem',
                          color: '#d6d4cd',
                          fontSize: '0.92rem',
                        }}
                      >
                        {pillar.examples.map((ex) => (
                          <li key={ex} style={{ marginBottom: '0.3rem' }}>
                            {ex}
                          </li>
                        ))}
                      </ul>
                      <a
                        href="#submit-proposal"
                        className="btn btn-vermilion"
                        onClick={() => onSelectPillarForDraft(pillar.id)}
                      >
                        Draft a “{pillar.word}” Proposal →
                      </a>
                    </div>

                    <div className="word-3d-panel-stat">
                      <strong className="tabular">
                        {pillar.statValue.startsWith('~') ? (
                          <>
                            <span className="approx-tilde">~</span>
                            {pillar.statValue.slice(1)}
                          </>
                        ) : (
                          pillar.statValue
                        )}
                      </strong>
                      <p style={{ color: '#f2f2f0', fontSize: '0.92rem', marginBottom: '0.45rem' }}>
                        {pillar.statDetail}
                      </p>
                      <p className="citation-note" style={{ color: '#a7a39b' }}>
                        Source: {pillar.statCitation}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="hero-bottom-bar">
          <p className="hero-thesis">
            Diversity is who gets in. Inclusion is whose experience matters. Equity is who gets
            the opportunity to succeed. Explore the evidence below, draft a proposal to leadership,
            and track institutional accountability in the open.
          </p>
          <div className="hero-actions">
            <a href="#why-this-matters" className="btn btn-outline-light">
              Explore the Data ↓
            </a>
            <a href="#submit-proposal" className="btn btn-vermilion">
              Find Your Voice →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
