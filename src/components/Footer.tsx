import { AppRoute } from './HomePage';

interface FooterProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, options?: { anchor?: string }) => void;
  onResetDemoData: () => void;
}

export function Footer({ currentRoute, onNavigate, onResetDemoData }: FooterProps) {
  const isStatistics = currentRoute === 'statistics';
  const isCompactPillar =
    currentRoute === 'listen' ||
    currentRoute === 'measure' ||
    currentRoute === 'dismantle' ||
    currentRoute === 'submit' ||
    currentRoute === 'tracker';

  if (isCompactPillar) {
    return (
      <footer className="compact-dark-footer">
        <div className="container compact-dark-footer-inner">
          <span>© 2026 Present ≠ Included</span>
          <nav className="compact-dark-footer-links" aria-label="Footer navigation">
            <a
              href="#/statistics"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('statistics');
              }}
            >
              Statistics
            </a>
            <a
              href="#/listen"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('listen');
              }}
            >
              Listen
            </a>
            <a
              href="#/measure"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('measure');
              }}
            >
              Measure
            </a>
            <a
              href="#/dismantle"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('dismantle');
              }}
            >
              Dismantle
            </a>
            <a
              href="#/tracker"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('tracker');
              }}
            >
              Tracker
            </a>
          </nav>
        </div>
      </footer>
    );
  }

  return (
    <footer className="home-footer">
      <div className="container">
        <div className="footer-top-grid">
          <div>
            {isStatistics ? (
              <p className="footer-sources-serif">
                Sources: EAB First-Year Experience Survey 2024; Gallup–Lumina 2025; Inside Higher
                Ed Student Voice 2025; NACE Student Survey 2023–24; EY Global Survey 2023.
              </p>
            ) : (
              <p className="footer-serif-note">Access is not belonging. We work for both.</p>
            )}
          </div>

          <div className="footer-links-cols">
            <ul className="footer-col-list">
              <li>
                <a
                  href="#/listen"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('listen');
                  }}
                >
                  Listen
                </a>
              </li>
              <li>
                <a
                  href="#/measure"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('measure');
                  }}
                >
                  Measure
                </a>
              </li>
              <li>
                <a
                  href="#/dismantle"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('dismantle');
                  }}
                >
                  Dismantle
                </a>
              </li>
              <li>
                <a
                  href="#/tracker"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('tracker');
                  }}
                >
                  Tracker
                </a>
              </li>
            </ul>

            <ul className="footer-col-list">
              <li>
                <a
                  href="#/statistics"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('statistics');
                  }}
                >
                  Statistics
                </a>
              </li>
              <li>
                <a
                  href="#/submit"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('submit');
                  }}
                >
                  Online Form
                </a>
              </li>
              <li>
                <a
                  href="#/submit"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('submit');
                  }}
                >
                  Share Your Idea
                </a>
              </li>
            </ul>

            <ul className="footer-col-list">
              <li>
                <a
                  href="#/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                >
                  Homepage
                </a>
              </li>
              <li>
                <button type="button" onClick={onResetDemoData}>
                  Reset Demo Data
                </button>
              </li>
            </ul>
          </div>
        </div>

        {!isStatistics && (
          <div className="footer-giant-wordmark" aria-hidden="true">
            FIND YOUR VOICE
          </div>
        )}

        <div className="footer-bottom-meta">
          <span>© 2026 Present ≠ Included</span>
          <span>Empowering individuals beyond DEI through democracy</span>
        </div>
      </div>
    </footer>
  );
}
