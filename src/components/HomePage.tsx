import { useEffect, useRef, useState, type CSSProperties } from 'react';
import logoImg from '../assets/present-included-logo.png';
import { HERO_PILLARS } from '../data/researchStats';
import { Pillar, ProposalRecord } from '../types/proposal';

export type AppRoute =
  | 'home'
  | 'statistics'
  | 'listen'
  | 'measure'
  | 'dismantle'
  | 'submit'
  | 'tracker';

interface HomePageProps {
  proposals: ProposalRecord[];
  onNavigate: (route: AppRoute, options?: { pillar?: Pillar; anchor?: string }) => void;
}

const PILLAR_SUBTITLES: Record<Pillar, string> = {
  listen: "Don't just give us a voice. Give us a say.",
  measure: "Don't just count who's here. Count who's heard.",
  dismantle: "Don't just make room. Remove the barriers.",
};

function PillarIcon({ pillar }: { pillar: Pillar }) {
  if (pillar === 'listen') {
    return (
      <svg width="58" height="68" viewBox="0 0 58 68" fill="none" aria-hidden="true">
        <path
          d="M14 27C14 14.5 22.5 7 33.5 7C44.5 7 51 15.2 51 25.5C51 35.5 44 40.5 39.5 47.5C36.8 51.8 35.5 58 28.5 58C22 58 18.5 53 18.5 47"
          stroke="#151513"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M24.5 26.5C24.5 20.8 28.5 17.5 33.2 17.5C38.2 17.5 41 21 41 25.5C41 30.2 37.2 33 34.5 36.5C32.4 39.2 31.8 43.2 28.8 43.2"
          stroke="#151513"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M7 22C4.5 26 4.5 33 7 37"
          stroke="#151513"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (pillar === 'measure') {
    return (
      <svg width="82" height="58" viewBox="0 0 82 58" fill="none" aria-hidden="true">
        <g transform="rotate(-17 41 29)">
          <rect x="6" y="17" width="70" height="24" rx="2" fill="#151513" />
          <rect x="15" y="17" width="4" height="10" fill="#C8EB00" />
          <rect x="25" y="17" width="4" height="7" fill="#C8EB00" />
          <rect x="35" y="17" width="4" height="10" fill="#C8EB00" />
          <rect x="45" y="17" width="4" height="7" fill="#C8EB00" />
          <rect x="55" y="17" width="4" height="10" fill="#C8EB00" />
          <rect x="65" y="17" width="4" height="7" fill="#C8EB00" />
        </g>
      </svg>
    );
  }

  return (
    <svg width="78" height="72" viewBox="0 0 78 72" fill="none" aria-hidden="true">
      {/* Flying top brick & motion lines */}
      <path d="M12 12L17 20" stroke="#151513" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M23 7L24 17" stroke="#151513" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M34 10L31 19" stroke="#151513" strokeWidth="3.5" strokeLinecap="round" />
      <rect
        x="38"
        y="10"
        width="20"
        height="10"
        transform="rotate(24 38 10)"
        fill="#151513"
      />
      {/* Brick wall */}
      <rect x="8" y="34" width="22" height="9" fill="#151513" />
      <rect x="34" y="34" width="20" height="9" fill="#151513" />
      <rect x="8" y="47" width="14" height="9" fill="#151513" />
      <rect x="26" y="47" width="22" height="9" fill="#151513" />
      <rect x="52" y="47" width="16" height="9" fill="#151513" />
      <rect x="8" y="60" width="24" height="9" fill="#151513" />
      <rect x="36" y="60" width="20" height="9" fill="#151513" />
      <rect x="60" y="60" width="10" height="9" fill="#151513" />
    </svg>
  );
}

function GlobeMicGraphic() {
  return (
    <svg
      className="hero-mic-svg"
      viewBox="0 0 420 265"
      fill="none"
      aria-hidden="true"
    >
      {/* Globe Microphone Head */}
      <circle cx="242" cy="74" r="46" fill="#151513" />
      <ellipse
        cx="242"
        cy="74"
        rx="22"
        ry="46"
        stroke="#FF3300"
        strokeWidth="4.5"
      />
      <line x1="242" y1="28" x2="242" y2="120" stroke="#FF3300" strokeWidth="4.5" />
      <line x1="196" y1="74" x2="288" y2="74" stroke="#FF3300" strokeWidth="4.5" />
      <path
        d="M203 52C225 60 259 60 281 52"
        stroke="#FF3300"
        strokeWidth="4"
      />
      <path
        d="M203 96C225 88 259 88 281 96"
        stroke="#FF3300"
        strokeWidth="4"
      />

      {/* Microphone Handle */}
      <rect x="230" y="118" width="24" height="106" fill="#151513" />

      {/* Upper Left Arm & Fist */}
      <path d="M52 214L198 144L214 176L68 246L52 214Z" fill="#151513" />
      <rect x="148" y="160" width="6" height="44" transform="rotate(-25 148 160)" fill="#FF3300" />
      <rect x="210" y="132" width="44" height="42" rx="12" fill="#151513" stroke="#FF3300" strokeWidth="3.5" />
      <line x1="214" y1="146" x2="252" y2="146" stroke="#FF3300" strokeWidth="3" />
      <line x1="214" y1="158" x2="252" y2="158" stroke="#FF3300" strokeWidth="3" />

      {/* Lower Right Arm & Fist */}
      <path d="M266 178L416 244L402 265L252 208L266 178Z" fill="#151513" />
      <rect x="292" y="186" width="6" height="44" transform="rotate(24 292 186)" fill="#FF3300" />
      <rect x="214" y="178" width="46" height="42" rx="12" fill="#151513" stroke="#FF3300" strokeWidth="3.5" />
      <line x1="218" y1="192" x2="256" y2="192" stroke="#FF3300" strokeWidth="3" />
      <line x1="218" y1="204" x2="256" y2="204" stroke="#FF3300" strokeWidth="3" />
    </svg>
  );
}

export function HomePage({ proposals, onNavigate }: HomePageProps) {
  const [spinCounts, setSpinCounts] = useState<Record<Pillar, number>>({
    listen: 0,
    measure: 0,
    dismantle: 0,
  });
  const [expandedPillar, setExpandedPillar] = useState<Pillar | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const splashRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const splashHeight = splashRef.current?.offsetHeight || window.innerHeight || 720;
      const maxDistance = Math.max(260, splashHeight * 0.72);
      const next = Math.min(1, Math.max(0, window.scrollY / maxDistance));
      setScrollProgress(next);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePillarClick = (pillar: Pillar) => {
    setSpinCounts((prev) => ({ ...prev, [pillar]: prev[pillar] + 1 }));
    setExpandedPillar((prev) => (prev === pillar ? null : pillar));
  };

  const submittedCount = proposals.filter((p) => p.status === 'submitted').length;
  const underReviewCount = proposals.filter((p) => p.status === 'under_review').length;
  const implementedCount = proposals.filter((p) => p.status === 'implemented').length;

  const splashStageStyle: CSSProperties = {
    transform: `translate3d(0, ${(-scrollProgress * 160).toFixed(1)}px, 0) scale(${(
      1 -
      scrollProgress * 0.14
    ).toFixed(3)})`,
    opacity: Number((1 - scrollProgress * 0.88).toFixed(3)),
  };

  return (
    <>
      {/* Splash Screen (#FF3300) */}
      <section
        ref={splashRef}
        className="home-splash-band"
        aria-label="Present is not equal to Included welcome splash"
      >
        <div
          className="home-splash-logo-stage"
          style={splashStageStyle}
          data-testid="splash-logo-stage"
        >
          <div className="home-splash-logo-fade">
            <img
              src={logoImg}
              alt="Present ≠ Included"
              className="home-splash-logo-img"
            />
          </div>
        </div>

        <a
          href="#find-your-voice"
          className="home-splash-scroll-hint"
          style={{
            opacity: Math.max(0, Number((1 - scrollProgress * 2.8).toFixed(3))),
            pointerEvents: scrollProgress > 0.3 ? 'none' : 'auto',
          }}
          onClick={(e) => {
            e.preventDefault();
            const target = document.getElementById('find-your-voice');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="home-splash-scroll-hint-inner">Scroll ↓</span>
        </a>
      </section>

      {/* Band 1: Vermilion Hero */}
      <section
        id="find-your-voice"
        className="home-hero-band"
        aria-labelledby="home-hero-heading"
      >
        <div className="container">
          <h1 id="home-hero-heading" className="home-hero-headline">
            FIND YOUR
            <br />
            VOICE.
          </h1>

          <div className="home-hero-lower">
            <div className="home-hero-copy-col">
              <p className="home-hero-serif-copy">
                A seat at the table is only the start. We build spaces where everyone feels
                comfortable enough to speak, take part and truly belong.
              </p>

              <div className="home-hero-links">
                <a
                  href="#/submit"
                  className="hero-link-bold"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('submit');
                  }}
                >
                  TELL US WHAT WOULD HELP <span aria-hidden="true">→</span>
                </a>

                <a
                  href="#/tracker"
                  className="hero-link-serif"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('tracker');
                  }}
                >
                  See what&apos;s changing
                </a>
              </div>
            </div>

            <div className="home-hero-art-col">
              <GlobeMicGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Off-White Statement */}
      <section className="home-statement-band" aria-label="Campaign statement">
        <div className="container">
          <h2 className="home-statement-title">
            DON&apos;T JUST GIVE US
            <br />A VOICE. GIVE US A SAY.
          </h2>
        </div>
      </section>

      {/* Band 3: Acid Lime Three-Pillar Strip (with 3D spinning titles) */}
      <section
        id="listen-measure-dismantle"
        className="home-lime-band"
        aria-label="Listen, Measure, Dismantle framework"
      >
        <div className="container">
          <div className="lime-pillars-grid">
            {HERO_PILLARS.map((pillar) => {
              const spins = spinCounts[pillar.id];
              const isOpen = expandedPillar === pillar.id;
              const wordStyle: CSSProperties = {
                transform: `rotateX(${spins * 360}deg)`,
              };

              return (
                <article key={pillar.id} id={`pillar-${pillar.id}`} className="lime-pillar-item">
                  <div className="lime-pillar-icon">
                    <PillarIcon pillar={pillar.id} />
                  </div>

                  <button
                    type="button"
                    className="lime-pillar-spin-btn"
                    aria-expanded={isOpen}
                    onClick={() => handlePillarClick(pillar.id)}
                  >
                    <span className="lime-pillar-word-3d" style={wordStyle}>
                      {pillar.word}
                    </span>
                  </button>

                  <p className="lime-pillar-copy">{PILLAR_SUBTITLES[pillar.id]}</p>

                  {isOpen && (
                    <div className="lime-pillar-expanded">
                      <p>{pillar.description}</p>
                      <p style={{ marginTop: '0.6rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                        <a
                          href={`#/${pillar.id}`}
                          className="hero-link-bold"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(pillar.id);
                          }}
                        >
                          Open {pillar.word} page →
                        </a>
                        <a
                          href="#/submit"
                          className="hero-link-serif"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('submit', { pillar: pillar.id });
                          }}
                        >
                          Draft a {pillar.word} proposal
                        </a>
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4: Dark Split Band (ONLINE FORM | DASHBOARD) */}
      <section className="home-dark-band" aria-label="Online form and public dashboard">
        <div className="container">
          <div className="dark-split-grid">
            <div>
              <h2 className="dark-lime-title">
                ONLINE
                <br />
                FORM
              </h2>
              <p className="dark-serif-copy">
                Tell us what would make you feel welcome and able to take part. Every idea gets a
                number, a status and a public answer.
              </p>
              <a
                href="#/submit"
                className="dark-lime-cta"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('submit');
                }}
              >
                FIND YOUR VOICE <span aria-hidden="true">→</span>
              </a>
            </div>

            <div>
              <h2 className="dark-lime-title">DASHBOARD</h2>
              <div className="dashboard-ledger-rows">
                <a
                  href="#/tracker"
                  className="dashboard-ledger-row"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('tracker');
                  }}
                >
                  <span className="dashboard-row-label">Submitted</span>
                  <span className="dashboard-row-count tabular">{submittedCount}</span>
                </a>
                <a
                  href="#/tracker"
                  className="dashboard-ledger-row"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('tracker');
                  }}
                >
                  <span className="dashboard-row-label">Under review</span>
                  <span className="dashboard-row-count tabular">{underReviewCount}</span>
                </a>
                <a
                  href="#/tracker"
                  className="dashboard-ledger-row"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('tracker');
                  }}
                >
                  <span className="dashboard-row-label">Implemented</span>
                  <span className="dashboard-row-count tabular">{implementedCount}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
