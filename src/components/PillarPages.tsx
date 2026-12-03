import { AppRoute } from './HomePage';
import { Pillar, ProposalRecord } from '../types/proposal';

interface PillarPageProps {
  onNavigate: (route: AppRoute, options?: { pillar?: Pillar }) => void;
}

interface MeasurePageProps extends PillarPageProps {
  proposals: ProposalRecord[];
}

export function ListenPage({ onNavigate }: PillarPageProps) {
  const steps = [
    {
      num: '1',
      title: 'ASK, THEN WAIT.',
      desc: 'Ask what would help. Then stay quiet.',
    },
    {
      num: '2',
      title: 'LISTEN TO UNDERSTAND.',
      desc: 'Repeat back what you heard.',
    },
    {
      num: '3',
      title: 'NOTICE WHO IS MISSING.',
      desc: 'Offer more than one way to speak.',
    },
    {
      num: '4',
      title: 'CLOSE THE LOOP.',
      desc: 'Tell people what changed.',
    },
  ];

  const actions = [
    {
      title: 'SUBMIT A SUGGESTION',
      desc: 'Tell us what would help.',
      route: 'submit' as const,
      pillar: 'listen' as const,
    },
    {
      title: 'JOIN A LISTENING SESSION',
      desc: 'Small conversations. Come as you are.',
      route: 'submit' as const,
      pillar: 'listen' as const,
    },
    {
      title: 'SEE WHAT WE HEARD',
      desc: 'Follow every idea from submitted to done.',
      route: 'tracker' as const,
    },
  ];

  const resources = [
    {
      name: 'STORYCORPS',
      desc: 'Record a conversation and practice really listening.',
      domain: 'storycorps.org',
      href: 'https://storycorps.org',
    },
    {
      name: 'GREATER GOOD IN ACTION',
      desc: 'Simple exercises for active listening.',
      domain: 'ggia.berkeley.edu',
      href: 'https://ggia.berkeley.edu',
    },
    {
      name: 'ESSENTIAL PARTNERS',
      desc: 'Guides for talking and listening across differences.',
      domain: 'whatisessential.org',
      href: 'https://whatisessential.org',
    },
  ];

  return (
    <>
      <section className="pillar-hero-band" aria-labelledby="listen-hero-title">
        <div className="container">
          <h1 id="listen-hero-title" className="pillar-hero-title">
            LISTEN.
          </h1>
          <p className="pillar-hero-subtitle">
            A voice becomes a say only when someone listens.
          </p>
        </div>
      </section>

      <section className="pillar-band-paper" aria-labelledby="how-to-listen-title">
        <div className="container">
          <h2 id="how-to-listen-title" className="pillar-section-heading">
            HOW TO LISTEN
          </h2>
          <div className="pillar-table-list">
            {steps.map((step) => (
              <div key={step.num} className="pillar-numbered-row">
                <span className="pillar-row-num tabular">{step.num}</span>
                <h3 className="pillar-row-heading">{step.title}</h3>
                <p className="pillar-row-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pillar-band-lime" aria-labelledby="share-what-you-need-title">
        <div className="container">
          <h2 id="share-what-you-need-title" className="pillar-section-heading">
            SHARE WHAT YOU NEED
          </h2>
          <div className="pillar-table-list">
            {actions.map((item) => (
              <a
                key={item.title}
                href={`#/${item.route}`}
                className="pillar-action-row"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(
                    item.route,
                    item.pillar ? { pillar: item.pillar } : undefined
                  );
                }}
              >
                <span className="pillar-row-heading">{item.title}</span>
                <span className="pillar-row-desc">{item.desc}</span>
                <span className="pillar-action-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="pillar-band-paper" aria-labelledby="learn-to-listen-title">
        <div className="container">
          <h2 id="learn-to-listen-title" className="pillar-section-heading">
            LEARN TO LISTEN BETTER
          </h2>
          <div className="pillar-table-list">
            {resources.map((res) => (
              <a
                key={res.name}
                href={res.href}
                target="_blank"
                rel="noreferrer"
                className="pillar-resource-row"
              >
                <span className="pillar-row-heading">{res.name}</span>
                <span className="pillar-row-desc">{res.desc}</span>
                <span className="pillar-resource-domain">{res.domain}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function MeasurePage({ proposals }: MeasurePageProps) {
  const totalIdeas = proposals.length;
  const changesOrResponses = proposals.filter((p) => p.status !== 'submitted').length;
  const barriersTakenDown = proposals.filter((p) => p.status === 'implemented').length;

  const pulseMetrics = [
    { label: 'FEEL THEY BELONG', pct: 68 },
    { label: 'FEEL SAFE TO SPEAK', pct: 54 },
    { label: 'SEE THEIR IDEAS ANSWERED', pct: 41 },
  ];

  const howWeMeasure = [
    {
      num: '1',
      title: 'COUNT WHO GETS IN.',
      desc: 'Who applies, who is admitted, who stays.',
    },
    {
      num: '2',
      title: 'ASK WHO BELONGS.',
      desc: 'Short surveys, in more than one language.',
    },
    {
      num: '3',
      title: 'SHARE THE NUMBERS.',
      desc: 'Every result is public, even the bad ones.',
    },
  ];

  return (
    <>
      <section className="pillar-hero-band" aria-labelledby="measure-hero-title">
        <div className="container">
          <h1 id="measure-hero-title" className="pillar-hero-title">
            MEASURE.
          </h1>
          <p className="pillar-hero-subtitle">
            What gets counted gets fixed. We count belonging, too.
          </p>
        </div>
      </section>

      <section className="pillar-band-paper" aria-labelledby="what-we-count-title">
        <div className="container">
          <h2 id="what-we-count-title" className="pillar-section-heading">
            WHAT WE COUNT
          </h2>
          <div className="stats-kpi-3">
            <article className="stats-kpi-item">
              <div className="stats-kpi-big tabular">{totalIdeas}</div>
              <p className="stats-kpi-caption">Ideas shared by members.</p>
            </article>
            <article className="stats-kpi-item">
              <div className="stats-kpi-big stats-kpi-big--vermilion tabular">
                {changesOrResponses}
              </div>
              <p className="stats-kpi-caption">Responses &amp; changes logged.</p>
            </article>
            <article className="stats-kpi-item">
              <div className="stats-kpi-big tabular">{barriersTakenDown}</div>
              <p className="stats-kpi-caption">Barriers taken down.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="pillar-band-lime" aria-labelledby="access-not-belonging-title">
        <div className="container">
          <h2 id="access-not-belonging-title" className="pillar-section-heading">
            ACCESS IS NOT BELONGING
          </h2>
          <p className="pillar-row-desc" style={{ maxWidth: '28rem' }}>
            We ask two questions. Who gets in? Who feels included once they are there?
          </p>

          <div className="measure-bars-list">
            {pulseMetrics.map((metric) => (
              <div key={metric.label} className="measure-bar-row">
                <span className="measure-bar-label">{metric.label}</span>
                <div
                  className="stats-bar-track stats-bar-track--lime"
                  aria-label={`${metric.label}: ${metric.pct}%`}
                >
                  <div
                    className="stats-bar-fill stats-bar-fill--ink"
                    style={{ width: `${metric.pct}%` }}
                  />
                </div>
                <span className="stats-bar-value tabular">{metric.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pillar-band-paper" aria-labelledby="how-we-measure-title">
        <div className="container">
          <h2 id="how-we-measure-title" className="pillar-section-heading">
            HOW WE MEASURE
          </h2>
          <div className="pillar-table-list">
            {howWeMeasure.map((step) => (
              <div key={step.num} className="pillar-numbered-row">
                <span className="pillar-row-num tabular">{step.num}</span>
                <h3 className="pillar-row-heading">{step.title}</h3>
                <p className="pillar-row-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function DismantlePage({ onNavigate }: PillarPageProps) {
  const barriers = [
    {
      title: 'HIDDEN RULES',
      desc: 'Write every rule down. Share it with everyone.',
    },
    {
      title: 'ONE WAY TO SPEAK',
      desc: 'Offer many ways: talk, write, draw, vote.',
    },
    {
      title: 'CLOSED ROOMS',
      desc: 'Open the table. Hold seats for who is missing.',
    },
    {
      title: 'IGNORED IDEAS',
      desc: 'Answer every idea. Show what changed.',
    },
  ];

  const actions = [
    {
      title: 'NAME A BARRIER',
      desc: 'Tell us what is in your way.',
      route: 'submit' as const,
      pillar: 'dismantle' as const,
    },
    {
      title: 'JOIN A WORKING GROUP',
      desc: 'Small teams. One barrier at a time.',
      route: 'submit' as const,
      pillar: 'dismantle' as const,
    },
    {
      title: 'TRACK THE PROGRESS',
      desc: 'See every barrier from named to gone.',
      route: 'tracker' as const,
    },
  ];

  return (
    <>
      <section className="pillar-hero-band" aria-labelledby="dismantle-hero-title">
        <div className="container">
          <h1 id="dismantle-hero-title" className="pillar-hero-title">
            DISMANTLE.
          </h1>
          <p className="pillar-hero-subtitle">
            A seat at the table is only the start. We remove what keeps people from using it.
          </p>
        </div>
      </section>

      <section className="pillar-band-paper" aria-labelledby="barriers-take-down-title">
        <div className="container">
          <h2 id="barriers-take-down-title" className="pillar-section-heading">
            BARRIERS WE TAKE DOWN
          </h2>
          <div className="pillar-table-list">
            {barriers.map((item) => (
              <div key={item.title} className="pillar-barrier-row">
                <h3 className="pillar-row-heading">{item.title}</h3>
                <p className="pillar-row-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pillar-band-lime" aria-labelledby="help-take-down-title">
        <div className="container">
          <h2 id="help-take-down-title" className="pillar-section-heading">
            HELP US TAKE THEM DOWN
          </h2>
          <div className="pillar-table-list">
            {actions.map((item) => (
              <a
                key={item.title}
                href={`#/${item.route}`}
                className="pillar-action-row"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(
                    item.route,
                    item.pillar ? { pillar: item.pillar } : undefined
                  );
                }}
              >
                <span className="pillar-row-heading">{item.title}</span>
                <span className="pillar-row-desc">{item.desc}</span>
                <span className="pillar-action-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="home-statement-band" aria-label="Dismantle closing statement">
        <div className="container">
          <h2 className="home-statement-title">
            BE ADMITTED. THEN
            <br />
            BELONG.
          </h2>
        </div>
      </section>
    </>
  );
}
