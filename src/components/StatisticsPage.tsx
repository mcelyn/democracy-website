import { useState } from 'react';
import { NACE_PAID_ROWS } from '../data/researchStats';

type PaidTab = 'headline' | 'race' | 'equity' | 'lgbtq';

export function StatisticsPage() {
  const [paidTab, setPaidTab] = useState<PaidTab>('headline');

  const paidRows = (() => {
    if (paidTab === 'race') {
      return NACE_PAID_ROWS.filter((r) => r.category === 'Race').map((r) => ({
        label: `${r.group} students`,
        pct: r.paid,
      }));
    }
    if (paidTab === 'equity') {
      return NACE_PAID_ROWS.filter(
        (r) => r.category === 'Pell' || r.category === 'First-Gen'
      ).map((r) => ({
        label: r.group,
        pct: r.paid,
      }));
    }
    if (paidTab === 'lgbtq') {
      return NACE_PAID_ROWS.filter((r) => r.category === 'LGBTQ+').map((r) => ({
        label: r.group,
        pct: r.paid,
      }));
    }
    return [
      { label: 'Men', pct: 76.4 },
      { label: 'Women', pct: 51.5 },
      { label: 'Black students', pct: 50.6 },
    ];
  })();

  return (
    <>
      {/* Band 1: Vermilion Intro */}
      <section className="stats-hero-band" aria-labelledby="stats-hero-heading">
        <div className="container">
          <h1 id="stats-hero-heading" className="stats-hero-headline">
            BEYOND ACCESS.
            <br />
            BELONGING.
          </h1>
          <p className="stats-hero-serif-copy">
            Present ≠ Included believes being let in is only the start. We listen to the people
            closest to the problem, measure who is actually heard, and remove the barriers that
            keep people quiet, so everyone feels comfortable enough to speak, take part and belong.
          </p>
        </div>
      </section>

      {/* Band 2: Off-White — Do People Feel Accepted? */}
      <section className="stats-paper-band" aria-labelledby="accepted-heading">
        <div className="container">
          <h2 id="accepted-heading" className="stats-section-title">
            DO PEOPLE FEEL ACCEPTED?
          </h2>

          <div className="stats-kpi-3">
            <article className="stats-kpi-item">
              <div className="stats-kpi-big stats-kpi-big--vermilion tabular">1 IN 3</div>
              <p className="stats-kpi-caption">
                students experienced identity-based exclusion or targeting.
              </p>
            </article>

            <article className="stats-kpi-item">
              <div className="stats-kpi-big tabular">70%</div>
              <p className="stats-kpi-caption">
                of bachelor&apos;s students felt they belonged at their institution.
              </p>
            </article>

            <article className="stats-kpi-item">
              <div className="stats-kpi-big tabular">25%</div>
              <p className="stats-kpi-caption">
                of Black students rated their social belonging above average or excellent.
              </p>
            </article>
          </div>

          <div className="stats-bars-block">
            <h3 className="stats-bars-heading">WHO IS EXCLUDED MOST?</h3>
            <div className="stats-bar-list">
              {[
                { label: 'Nonbinary students', pct: 51 },
                { label: 'Black students', pct: 34 },
                { label: 'Women', pct: 33 },
              ].map((row) => (
                <div className="stats-bar-row" key={row.label}>
                  <span className="stats-bar-label">{row.label}</span>
                  <div
                    className="stats-bar-track stats-bar-track--paper"
                    aria-label={`${row.label}: ${row.pct}%`}
                  >
                    <div
                      className="stats-bar-fill stats-bar-fill--vermilion"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="stats-bar-value tabular">{row.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Acid Lime — Is Access Equal? */}
      <section className="stats-lime-band" aria-labelledby="access-heading">
        <div className="container">
          <h2 id="access-heading" className="stats-section-title">
            IS ACCESS EQUAL?
          </h2>

          <div className="stats-kpi-3">
            <article className="stats-kpi-item">
              <div className="stats-kpi-big tabular">24.3%</div>
              <p className="stats-kpi-caption">
                of students said unpaid internships kept them from taking one.
              </p>
            </article>

            <article className="stats-kpi-item">
              <div className="stats-kpi-big tabular">38.9%</div>
              <p className="stats-kpi-caption">
                said needing to keep their current job was a barrier.
              </p>
            </article>

            <article className="stats-kpi-item">
              <div className="stats-kpi-big tabular">66%</div>
              <p className="stats-kpi-caption">
                of workers saw barriers to advancement at their company.
              </p>
            </article>
          </div>

          <div className="stats-bars-block">
            <div className="stats-bars-top">
              <h3 className="stats-bars-heading">WHO GETS PAID FOR THEIR FIRST STEP?</h3>
              <div className="tab-strip" role="group" aria-label="Filter paid internship breakdown">
                {(
                  [
                    { id: 'headline', label: 'Headline' },
                    { id: 'race', label: 'Race' },
                    { id: 'equity', label: 'Pell & First-Gen' },
                    { id: 'lgbtq', label: 'LGBTQ+' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`lime-tab-pill ${paidTab === tab.id ? 'is-active' : ''}`}
                    onClick={() => setPaidTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="stats-bar-list">
              {paidRows.map((row) => (
                <div className="stats-bar-row" key={row.label}>
                  <span className="stats-bar-label">{row.label}</span>
                  <div
                    className="stats-bar-track stats-bar-track--lime"
                    aria-label={`${row.label}: ${row.pct}% paid internships`}
                  >
                    <div
                      className="stats-bar-fill stats-bar-fill--ink"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="stats-bar-value tabular">
                    {paidTab === 'headline' ? `${Math.round(row.pct)}%` : `${row.pct}%`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Dark Quote Band */}
      <section className="stats-quote-band" aria-label="Core insight">
        <div className="container">
          <p className="stats-quote-serif">
            Being admitted isn&apos;t the same as belonging.{' '}
            <span className="stats-quote-highlight">
              Count who gets in, then ask who feels included.
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
