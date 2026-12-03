import { useState } from 'react';
import {
  ACADEMIC_FIT_ROWS,
  CAMPAIGN_POSTERS,
  NACE_PAID_ROWS,
  NacePaidRow,
  WORKPLACE_CONTEXT_ROWS,
} from '../data/researchStats';

type FitChartMode = 'simplified' | 'detailed';
type NaceCategoryFilter = NacePaidRow['category'] | 'Key Gaps';

export function FactsheetSection() {
  const [fitMode, setFitMode] = useState<FitChartMode>('simplified');
  const [naceFilter, setNaceFilter] = useState<NaceCategoryFilter>('Key Gaps');

  const visibleNaceRows =
    naceFilter === 'Key Gaps'
      ? NACE_PAID_ROWS.filter((r) =>
          [
            'All Students',
            'Men',
            'Women',
            'Asian',
            'Black',
            'Pell Grant Recipient',
            'Not a Pell Grant Recipient',
            'First Generation',
            'Not First Generation',
          ].includes(r.group)
        )
      : NACE_PAID_ROWS.filter((r) => r.category === naceFilter);

  return (
    <section id="why-this-matters" className="section-band" aria-labelledby="stats-heading">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="mono-label">01 / Research Factsheet</span>
          </div>
          <div>
            <h2 id="stats-heading" className="section-title">
              Why this matters: enrollment is not inclusion.
            </h2>
            <p className="section-lead">
              U.S. higher-education surveys and workplace accountability studies reveal a persistent
              gap between institutional intentions and lived experiences. Each study below retains
              its own sample, date, and scope—never merged across populations.
            </p>
          </div>
        </div>

        {/* Chapter 1: Inclusion & Belonging */}
        <div className="factsheet-chapter">
          <div className="chapter-head">
            <h3 className="chapter-title">
              1. Inclusion &amp; belonging: Are people actually feeling accepted?
            </h3>
            <span className="mono-label" style={{ color: '#55524d' }}>
              U.S. Higher Education · 2024–2025
            </span>
          </div>

          <div className="kpi-grid-4">
            <article className="kpi-cell">
              <div className="kpi-number kpi-number--vermilion tabular">1 in 3</div>
              <p className="kpi-desc">Students experienced identity-based exclusion or targeting.</p>
              <span className="citation-note">EAB First-Year Experience Survey, 2024</span>
            </article>

            <article className="kpi-cell">
              <div className="kpi-number tabular">70%</div>
              <p className="kpi-desc">
                Bachelor&apos;s students said they felt they belonged at their institution.
              </p>
              <span className="citation-note">Gallup–Lumina State of Higher Education, 2025</span>
            </article>

            <article className="kpi-cell">
              <div className="kpi-number kpi-number--vermilion tabular">25%</div>
              <p className="kpi-desc">
                Black students rated their social belonging above average or excellent.
              </p>
              <span className="citation-note">Inside Higher Ed Student Voice, 2025</span>
            </article>

            <article className="kpi-cell">
              <div className="kpi-number tabular">36%</div>
              <p className="kpi-desc">
                Students reported witnessing identity-based targeting or exclusion.
              </p>
              <span className="citation-note">EAB First-Year Experience Survey, 2024</span>
            </article>
          </div>

          {/* EAB Disaggregated Findings */}
          <div className="chart-card">
            <div className="chart-header">
              <div>
                <h4 className="chart-title">
                  Who reports identity-based targeting, criticism, or exclusion?
                </h4>
                <p className="chart-subtitle">
                  EAB 2024 First-Year Experience Survey among 12,654 respondents who graduated high
                  school in 2023.
                </p>
              </div>
              <span className="mono-label">n = 12,654</span>
            </div>

            <div className="nace-rows">
              {[
                { label: 'Nonbinary students', pct: 51 },
                { label: 'Black students', pct: 34 },
                { label: 'Women', pct: 33 },
              ].map((item) => (
                <div className="nace-row" key={item.label}>
                  <span className="stacked-row-label">{item.label}</span>
                  <div className="nace-track" aria-label={`${item.label}: ${item.pct}%`}>
                    <div
                      className="nace-bar-paid"
                      style={{
                        width: `${item.pct}%`,
                        backgroundColor: 'var(--accent-vermilion)',
                        color: '#ffffff',
                      }}
                    >
                      {item.pct}%
                    </div>
                  </div>
                  <span className="nace-nums tabular">{item.pct}% targeted/excluded</span>
                </div>
              ))}
            </div>

            <p className="citation-note" style={{ marginTop: '1rem' }}>
              Additional EAB 2024 satisfaction gap: 86% of White students were satisfied with their
              college experience, compared with 79% of Black students.
            </p>
          </div>

          {/* Inside Higher Ed 2025 Classroom Academic Fit Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <div>
                <h4 className="chart-title">
                  Students Belong in the Classroom: Sense of Academic Fit
                </h4>
                <p className="chart-subtitle">
                  Majority report average or above-average academic fit, yet positive ratings vary
                  meaningfully by group (and only 22–33% reported high social belonging across racial
                  groups in the broader 5,065-student survey).
                </p>
              </div>
              <div className="tab-strip" role="group" aria-label="Chart detail toggle">
                <button
                  type="button"
                  className={`tab-pill ${fitMode === 'simplified' ? 'is-active' : ''}`}
                  onClick={() => setFitMode('simplified')}
                >
                  Clear 3-Tier View
                </button>
                <button
                  type="button"
                  className={`tab-pill ${fitMode === 'detailed' ? 'is-active' : ''}`}
                  onClick={() => setFitMode('detailed')}
                >
                  Full 5-Tier View
                </button>
              </div>
            </div>

            {fitMode === 'simplified' ? (
              <div className="legend-row">
                <span className="legend-item">
                  <span
                    className="legend-swatch"
                    style={{ backgroundColor: 'var(--chart-excellent)' }}
                  />
                  Excellent + Above Average
                </span>
                <span className="legend-item">
                  <span
                    className="legend-swatch"
                    style={{ backgroundColor: 'var(--chart-average)' }}
                  />
                  Average
                </span>
                <span className="legend-item">
                  <span
                    className="legend-swatch"
                    style={{ backgroundColor: 'var(--chart-poor)' }}
                  />
                  Below Average + Poor
                </span>
              </div>
            ) : (
              <div className="legend-row">
                <span className="legend-item">
                  <span
                    className="legend-swatch"
                    style={{ backgroundColor: 'var(--chart-excellent)' }}
                  />
                  Excellent
                </span>
                <span className="legend-item">
                  <span
                    className="legend-swatch"
                    style={{ backgroundColor: 'var(--chart-above)' }}
                  />
                  Above Average
                </span>
                <span className="legend-item">
                  <span
                    className="legend-swatch"
                    style={{ backgroundColor: 'var(--chart-average)' }}
                  />
                  Average
                </span>
                <span className="legend-item">
                  <span
                    className="legend-swatch"
                    style={{ backgroundColor: 'var(--chart-below)' }}
                  />
                  Below Average
                </span>
                <span className="legend-item">
                  <span
                    className="legend-swatch"
                    style={{ backgroundColor: 'var(--chart-poor)' }}
                  />
                  Poor
                </span>
              </div>
            )}

            <div className="stacked-rows">
              {ACADEMIC_FIT_ROWS.map((row) => {
                const positive = row.excellent + row.aboveAverage;
                const negative = row.belowAverage + row.poor;
                return (
                  <div className="stacked-row" key={row.group}>
                    <span className="stacked-row-label">{row.group}</span>

                    {fitMode === 'simplified' ? (
                      <div
                        className="stacked-bar-track"
                        aria-label={`${row.group}: ${positive}% Excellent or Above Average, ${row.average}% Average, ${negative}% Below Average or Poor`}
                      >
                        <div
                          className="stacked-seg stacked-seg--light-text tabular"
                          style={{
                            width: `${positive}%`,
                            backgroundColor: 'var(--chart-excellent)',
                          }}
                        >
                          {positive}%
                        </div>
                        <div
                          className="stacked-seg stacked-seg--dark-text tabular"
                          style={{
                            width: `${row.average}%`,
                            backgroundColor: 'var(--chart-average)',
                          }}
                        >
                          {row.average}%
                        </div>
                        <div
                          className="stacked-seg stacked-seg--light-text tabular"
                          style={{
                            width: `${negative}%`,
                            backgroundColor: 'var(--chart-poor)',
                          }}
                        >
                          {negative}%
                        </div>
                      </div>
                    ) : (
                      <div
                        className="stacked-bar-track"
                        aria-label={`${row.group}: ${row.excellent}% Excellent, ${row.aboveAverage}% Above Average, ${row.average}% Average, ${row.belowAverage}% Below Average, ${row.poor}% Poor`}
                      >
                        <div
                          className="stacked-seg stacked-seg--light-text tabular"
                          style={{
                            width: `${row.excellent}%`,
                            backgroundColor: 'var(--chart-excellent)',
                          }}
                        >
                          {row.excellent}%
                        </div>
                        <div
                          className="stacked-seg stacked-seg--dark-text tabular"
                          style={{
                            width: `${row.aboveAverage}%`,
                            backgroundColor: 'var(--chart-above)',
                          }}
                        >
                          {row.aboveAverage}%
                        </div>
                        <div
                          className="stacked-seg stacked-seg--dark-text tabular"
                          style={{
                            width: `${row.average}%`,
                            backgroundColor: 'var(--chart-average)',
                          }}
                        >
                          {row.average}%
                        </div>
                        <div
                          className="stacked-seg stacked-seg--light-text tabular"
                          style={{
                            width: `${row.belowAverage}%`,
                            backgroundColor: 'var(--chart-below)',
                          }}
                        >
                          {row.belowAverage}%
                        </div>
                        <div
                          className="stacked-seg stacked-seg--light-text tabular"
                          style={{
                            width: `${row.poor}%`,
                            backgroundColor: 'var(--chart-poor)',
                          }}
                        >
                          {row.poor >= 4 ? `${row.poor}%` : ''}
                        </div>
                      </div>
                    )}

                    <span className="stacked-row-summary tabular">
                      {positive}% top two
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="citation-note" style={{ marginTop: '1.1rem' }}>
              Source: 2025 Student Voice annual survey by Inside Higher Ed &amp; Generation Lab (n =
              5,025 for academic fit; 5,065 across 260 institutions for social belonging). Percentages
              reflect survey estimates, not university-wide measures for every institution.
            </p>
          </div>

          <blockquote className="poster-quote-inline">
            “Being admitted isn&apos;t the same as belonging. Count who gets in—then ask who feels
            included.”
          </blockquote>
        </div>

        {/* Chapter 2: Equity & Paid Access */}
        <div className="factsheet-chapter">
          <div className="chapter-head">
            <h3 className="chapter-title">
              2. Equity: Do people have equal access to resources and opportunities?
            </h3>
            <span className="mono-label" style={{ color: '#55524d' }}>
              NACE (2023–2024) &amp; EY (2023)
            </span>
          </div>

          <div className="kpi-grid-4">
            <article className="kpi-cell">
              <div className="kpi-number kpi-number--vermilion tabular">24.3%</div>
              <p className="kpi-desc">
                Students cited unpaid opportunities as a barrier to taking an internship.
              </p>
              <span className="citation-note">NACE Student Survey, 2024</span>
            </article>

            <article className="kpi-cell">
              <div className="kpi-number tabular">38.9%</div>
              <p className="kpi-desc">
                Students cited needing to stay at their current job as an internship barrier.
              </p>
              <span className="citation-note">NACE Student Survey, 2024</span>
            </article>

            <article className="kpi-cell">
              <div className="kpi-number tabular">66%</div>
              <p className="kpi-desc">
                Workers perceived barriers to advancement within their company.
              </p>
              <span className="citation-note">EY Global Survey, 2023 (&gt;5,000 adults, 5 countries)</span>
            </article>

            <article className="kpi-cell">
              <div className="kpi-number tabular">24%</div>
              <p className="kpi-desc">
                Workers identified insufficient resources as an advancement barrier.
              </p>
              <span className="citation-note">EY Global Survey, 2023 (&gt;5,000 adults, 5 countries)</span>
            </article>
          </div>

          <p className="citation-note" style={{ marginTop: '0.75rem' }}>
            Methodological note: NACE surveyed college students about internship barriers while EY
            surveyed &gt;5,000 employed adults across five countries; populations and questions
            differ and are not directly compared.
          </p>

          {/* NACE 2023 Paid vs Unpaid Internships Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <div>
                <h4 className="chart-title">
                  Paid vs. Unpaid Internships Among Graduating Bachelor&apos;s Interns
                </h4>
                <p className="chart-subtitle">
                  NACE 2023 analysis of graduating bachelor&apos;s students who completed internships.
                  Select a dimension to compare structural disparities clearly.
                </p>
              </div>
              <div className="tab-strip" role="group" aria-label="Filter paid internship chart">
                {(
                  ['Key Gaps', 'Gender', 'Race', 'LGBTQ+', 'Pell', 'First-Gen'] as NaceCategoryFilter[]
                ).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`tab-pill ${naceFilter === tab ? 'is-active' : ''}`}
                    onClick={() => setNaceFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="legend-row">
              <span className="legend-item">
                <span className="legend-swatch" style={{ backgroundColor: 'var(--bg-ink)' }} />
                Paid Internship (%)
              </span>
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ backgroundColor: 'var(--bg-paper-alt)' }}
                />
                Unpaid Internship (%)
              </span>
            </div>

            <div className="nace-rows">
              {visibleNaceRows.map((row) => (
                <div className="nace-row" key={row.group}>
                  <span className="stacked-row-label">{row.group}</span>
                  <div
                    className="nace-track"
                    aria-label={`${row.group}: ${row.paid}% paid, ${row.unpaid}% unpaid`}
                  >
                    <div className="nace-bar-paid tabular" style={{ width: `${row.paid}%` }}>
                      {row.paid}%
                    </div>
                    <div className="nace-bar-unpaid tabular" style={{ width: `${row.unpaid}%` }}>
                      {row.unpaid}%
                    </div>
                  </div>
                  <span className="nace-nums tabular">
                    {row.paid}% Paid / {row.unpaid}% Unpaid
                  </span>
                </div>
              ))}
            </div>

            <p className="citation-note" style={{ marginTop: '1.1rem' }}>
              Source: NACE 2023 Student Survey (Class of 2023 graduating bachelor&apos;s students who
              completed internships, not all college students).
            </p>
          </div>

          <blockquote className="poster-quote-inline">
            “Opportunity shouldn&apos;t depend on who can afford it. Review unpaid positions, expand
            paid research, and disclose how resources are distributed.”
          </blockquote>
        </div>

        {/* Chapter 3: Institutional Accountability */}
        <div className="factsheet-chapter">
          <div className="chapter-head">
            <h3 className="chapter-title">
              3. Institutional accountability: Do leaders understand the problem?
            </h3>
            <span className="mono-label" style={{ color: '#55524d' }}>
              Deloitte, June 2024
            </span>
          </div>

          <div className="gap-compare">
            <div className="gap-box">
              <span className="mono-label">Leadership Perception (Executives)</span>
              <div className="kpi-number tabular" style={{ marginTop: '0.6rem' }}>
                <span className="approx-tilde">~</span>90%
              </div>
              <div className="gap-meter" aria-hidden="true">
                <div
                  className="gap-meter-fill"
                  style={{ width: '90%', backgroundColor: 'var(--bg-ink)' }}
                />
              </div>
              <p className="kpi-desc">
                Executives who believed employment positively affected aspects of workers&apos;
                lives, including inclusion and belonging, skills development, and advancement.
              </p>
            </div>

            <div className="gap-box">
              <span className="mono-label" style={{ color: 'var(--accent-vermilion)' }}>
                Lived Experience (Workers)
              </span>
              <div
                className="kpi-number kpi-number--vermilion tabular"
                style={{ marginTop: '0.6rem' }}
              >
                ≤60%
              </div>
              <div className="gap-meter" aria-hidden="true">
                <div
                  className="gap-meter-fill"
                  style={{ width: '60%', backgroundColor: 'var(--accent-vermilion)' }}
                />
              </div>
              <p className="kpi-desc">
                Workers sharing that same positive assessment—highlighting why institutions must use
                surveys, focus groups, interviews, and outcome tracking rather than leadership
                perception alone.
              </p>
            </div>
          </div>

          <p className="citation-note" style={{ marginTop: '0.85rem' }}>
            Source: Deloitte Workplace Well-being Survey, June 2024 (n = 3,150 executives, managers,
            and workers across four countries; multi-dimensional summary rather than one isolated
            belonging item).
          </p>

          <blockquote className="poster-quote-inline">
            “Your institution thinks it&apos;s inclusive. Have you asked the people inside it?”
          </blockquote>
        </div>

        {/* Chapter 4: Workplace Context Table */}
        <div className="factsheet-chapter">
          <div className="chapter-head">
            <h3 className="chapter-title">
              4. Additional institutional context: inclusion, discrimination, and access differ
            </h3>
            <span className="mono-label" style={{ color: '#55524d' }}>
              EY (2023) &amp; SHRM (2024)
            </span>
          </div>

          <table className="facts-table">
            <thead>
              <tr>
                <th scope="col">Figure</th>
                <th scope="col">Finding</th>
                <th scope="col">Source &amp; Scope</th>
              </tr>
            </thead>
            <tbody>
              {WORKPLACE_CONTEXT_ROWS.map((row) => (
                <tr key={row.finding}>
                  <td className="tabular">{row.stat}</td>
                  <td>{row.finding}</td>
                  <td className="citation-note">{row.source}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="citation-note" style={{ marginTop: '0.85rem' }}>
            Takeaway: Feeling included, experiencing exclusion, and receiving fair access to
            opportunities are distinct institutional outcomes that must be measured separately.
          </p>
        </div>

        {/* Chapter 5: Three Typographic Posters + Thesis */}
        <div className="factsheet-chapter">
          <div className="chapter-head">
            <h3 className="chapter-title">
              5. Three campaign posters grounded in the evidence
            </h3>
            <span className="mono-label" style={{ color: '#55524d' }}>
              Typographic Poster Series
            </span>
          </div>

          <div className="posters-grid">
            {CAMPAIGN_POSTERS.map((poster) => {
              const cardClass =
                poster.theme === 'acid'
                  ? 'poster-card poster-card--acid'
                  : poster.theme === 'vermilion'
                    ? 'poster-card poster-card--vermilion'
                    : 'poster-card';

              return (
                <article key={poster.id} className={cardClass}>
                  <div>
                    <span className="mono-label">{poster.tag}</span>
                    <div className="poster-stat tabular">
                      {poster.stat.startsWith('~') ? (
                        <>
                          <span className="approx-tilde">~</span>
                          {poster.stat.slice(1)}
                        </>
                      ) : (
                        poster.stat
                      )}
                    </div>
                    <p className="poster-headline">{poster.headline}</p>
                  </div>
                  <p
                    className="citation-note"
                    style={{
                      marginTop: '1.5rem',
                      color: poster.theme === 'ink' ? '#c5c2ba' : 'inherit',
                      opacity: poster.theme === 'ink' ? 1 : 0.85,
                    }}
                  >
                    {poster.citation}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="thesis-banner">
            <span className="mono-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
              Unifying Campaign Thesis
            </span>
            <p>
              Diversity is who gets in. Inclusion is whose experience matters. Equity is who gets
              the opportunity to succeed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
