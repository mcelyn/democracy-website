import { AppRoute } from './HomePage';
import { Pillar } from '../types/proposal';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, options?: { pillar?: Pillar; anchor?: string }) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const isVermilionHeader =
    currentRoute === 'home' ||
    currentRoute === 'statistics' ||
    currentRoute === 'listen' ||
    currentRoute === 'measure' ||
    currentRoute === 'dismantle' ||
    currentRoute === 'submit' ||
    currentRoute === 'tracker';

  return (
    <header className={`site-header ${isVermilionHeader ? 'site-header--vermilion' : ''}`}>
      <div className="container header-inner">
        <a
          href="#/"
          className="brand-wordmark"
          aria-label="Present is not equal to Included, homepage"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <span>PRESENT ≠</span>
          <span>INCLUDED</span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          <a
            href="#/listen"
            className={`nav-link-serif ${currentRoute === 'listen' ? 'is-active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('listen');
            }}
          >
            Listen
          </a>
          <a
            href="#/measure"
            className={`nav-link-serif ${currentRoute === 'measure' ? 'is-active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('measure');
            }}
          >
            Measure
          </a>
          <a
            href="#/dismantle"
            className={`nav-link-serif ${currentRoute === 'dismantle' ? 'is-active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('dismantle');
            }}
          >
            Dismantle
          </a>
          <a
            href="#/statistics"
            className={`nav-link-serif ${currentRoute === 'statistics' ? 'is-active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('statistics');
            }}
          >
            Statistics
          </a>
          <a
            href="#/tracker"
            className={`nav-link-serif ${currentRoute === 'tracker' ? 'is-active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('tracker');
            }}
          >
            Tracker
          </a>

          <a
            href="#/submit"
            className="nav-cta-underlined"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('submit');
            }}
          >
            SHARE YOUR IDEA <span aria-hidden="true">→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
