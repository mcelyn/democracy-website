import { DEMOCRATIC_PRINCIPLES, HERO_PILLARS } from '../data/researchStats';

export function FrameworkSection() {
  return (
    <section
      id="framework"
      className="section-band section-band--alt"
      aria-labelledby="framework-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="mono-label">02 / Democratic Diagnosis &amp; Solution</span>
          </div>
          <div>
            <h2 id="framework-heading" className="section-title">
              Beyond DEI slogans: institutional democracy in practice.
            </h2>
            <p className="section-lead">
              University DEI initiatives have produced real gains—but without transparent decision
              processes, participation stalls at feedback collection. The Listen, Measure, and
              Dismantle framework turns representation into institutional accountability.
            </p>
          </div>
        </div>

        <div className="two-col-contrast">
          <article className="contrast-pane contrast-pane--working">
            <span className="mono-label" style={{ color: '#55524d' }}>
              What Is Already Working
            </span>
            <h3 className="chapter-title" style={{ marginTop: '0.5rem' }}>
              Strengths of existing campus DEI efforts
            </h3>
            <ul className="editorial-list">
              <li>
                <strong>Increasing demographic representation</strong> across incoming student
                cohorts and academic programs.
              </li>
              <li>
                <strong>Creating spaces for different perspectives</strong> through affinity
                groups, dialogues, and campus forums.
              </li>
              <li>
                <strong>Encouraging student participation</strong> in advisory boards, town halls,
                and campus climate surveys.
              </li>
            </ul>
          </article>

          <article className="contrast-pane contrast-pane--gap">
            <span className="mono-label" style={{ color: '#FF3B0A' }}>
              Where Democracy Breaks Down
            </span>
            <h3 className="chapter-title" style={{ marginTop: '0.5rem', color: '#F2F2F0' }}>
              The transparency &amp; accountability gap
            </h3>
            <ul className="editorial-list" style={{ color: '#D6D4CD' }}>
              <li>
                <strong>Feedback disappears into closed committees:</strong> individuals rarely know
                whether their input was weighed or acted upon.
              </li>
              <li>
                <strong>Missing decision rationale:</strong> institutions often lack transparent
                processes for explaining why proposals succeed or are declined.
              </li>
              <li>
                <strong>Perception disconnect:</strong> leadership can mistake formal presence for
                lived equity and influence.
              </li>
            </ul>
          </article>
        </div>

        <div className="pillars-matrix">
          {HERO_PILLARS.map((pillar) => (
            <article key={pillar.id} className="pillar-card">
              <span className="mono-label" style={{ color: 'var(--accent-vermilion)' }}>
                {pillar.index}
              </span>
              <h3 className="chapter-title" style={{ fontSize: '1.65rem' }}>
                {pillar.word}
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                {pillar.description}
              </p>
              <ul
                style={{
                  margin: '0.25rem 0 0',
                  paddingLeft: '1.1rem',
                  fontSize: '0.9rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                {pillar.examples.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="principles-bar" aria-label="Four democratic principles">
          {DEMOCRATIC_PRINCIPLES.map((principle, idx) => (
            <div key={principle.title} className="principle-cell">
              <span className="mono-label" style={{ color: 'var(--text-muted)' }}>
                Principle 0{idx + 1}
              </span>
              <h4
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.15rem',
                  marginBlock: '0.35rem',
                }}
              >
                {principle.title}
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {principle.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
