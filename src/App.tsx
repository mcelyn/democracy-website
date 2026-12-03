import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { AppRoute, HomePage } from './components/HomePage';
import { StatisticsPage } from './components/StatisticsPage';
import { DismantlePage, ListenPage, MeasurePage } from './components/PillarPages';
import { SubmissionSection } from './components/SubmissionSection';
import { PublicTracker } from './components/PublicTracker';
import { Footer } from './components/Footer';
import { SEED_PROPOSALS } from './data/seedProposals';
import { Pillar, ProposalRecord } from './types/proposal';

const STORAGE_PROPOSALS_KEY = 'pni_proposals_v1';
const STORAGE_ENDORSED_KEY = 'pni_endorsed_v1';

function parseRouteFromHash(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === '/statistics' || hash === 'statistics') return 'statistics';
  if (hash === '/listen' || hash === 'listen') return 'listen';
  if (hash === '/measure' || hash === 'measure') return 'measure';
  if (hash === '/dismantle' || hash === 'dismantle') return 'dismantle';
  if (hash === '/submit' || hash === 'submit') return 'submit';
  if (
    hash === '/tracker' ||
    hash === 'tracker' ||
    hash === '/dashboard' ||
    hash === 'dashboard'
  ) {
    return 'tracker';
  }
  return 'home';
}

function loadInitialProposals(): ProposalRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_PROPOSALS_KEY);
    if (!raw) return SEED_PROPOSALS;
    const parsed = JSON.parse(raw) as ProposalRecord[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_PROPOSALS;
  } catch {
    return SEED_PROPOSALS;
  }
}

function loadEndorsedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_ENDORSED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(parseRouteFromHash);
  const [selectedPillar, setSelectedPillar] = useState<Pillar>('listen');
  const [proposals, setProposals] = useState<ProposalRecord[]>(loadInitialProposals);
  const [endorsedIds, setEndorsedIds] = useState<string[]>(loadEndorsedIds);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PROPOSALS_KEY, JSON.stringify(proposals));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [proposals]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ENDORSED_KEY, JSON.stringify(endorsedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [endorsedIds]);

  const handleNavigate = (
    nextRoute: AppRoute,
    options?: { pillar?: Pillar; anchor?: string }
  ) => {
    if (options?.pillar) {
      setSelectedPillar(options.pillar);
    }

    const hashTarget = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== hashTarget) {
      window.location.hash = hashTarget;
    }
    setRoute(nextRoute);

    if (options?.anchor) {
      setTimeout(() => {
        const el = document.getElementById(options.anchor!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleSubmitProposal = (newProposal: ProposalRecord) => {
    setProposals((prev) => [newProposal, ...prev]);
    setEndorsedIds((prev) => [...prev, newProposal.id]);
    setHighlightedId(newProposal.id);
  };

  const handleInspectSubmitted = (proposalId: string) => {
    setHighlightedId(proposalId);
    handleNavigate('tracker');
  };

  const handleEndorse = (id: string) => {
    const alreadyEndorsed = endorsedIds.includes(id);
    setEndorsedIds((prev) =>
      alreadyEndorsed ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setProposals((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              endorsements: Math.max(0, item.endorsements + (alreadyEndorsed ? -1 : 1)),
            }
          : item
      )
    );
  };

  const handleResetDemoData = () => {
    setProposals(SEED_PROPOSALS);
    setEndorsedIds([]);
    setHighlightedId(null);
    try {
      window.localStorage.removeItem(STORAGE_PROPOSALS_KEY);
      window.localStorage.removeItem(STORAGE_ENDORSED_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <>
      <Header currentRoute={route} onNavigate={handleNavigate} />
      <main>
        {route === 'home' && <HomePage proposals={proposals} onNavigate={handleNavigate} />}

        {route === 'statistics' && <StatisticsPage />}

        {route === 'listen' && <ListenPage onNavigate={handleNavigate} />}

        {route === 'measure' && (
          <MeasurePage proposals={proposals} onNavigate={handleNavigate} />
        )}

        {route === 'dismantle' && <DismantlePage onNavigate={handleNavigate} />}

        {route === 'submit' && (
          <>
            <section className="subpage-banner" aria-labelledby="submit-page-banner">
              <div className="container">
                <span className="mono-label" style={{ color: '#C8EB00' }}>
                  Online Form · Find Your Voice
                </span>
                <h1 id="submit-page-banner" className="subpage-banner-title">
                  Share Your Idea With Leadership
                </h1>
                <p className="subpage-banner-lead">
                  Every idea receives a Case ID, enters the public accountability dashboard, and
                  calls for a written institutional response.
                </p>
              </div>
            </section>
            <SubmissionSection
              selectedPillar={selectedPillar}
              onPillarChange={setSelectedPillar}
              onSubmitProposal={handleSubmitProposal}
              onInspectSubmitted={handleInspectSubmitted}
            />
          </>
        )}

        {route === 'tracker' && (
          <PublicTracker
            proposals={proposals}
            highlightedId={highlightedId}
            endorsedIds={endorsedIds}
            onEndorse={handleEndorse}
            onNavigate={handleNavigate}
          />
        )}
      </main>
      <Footer currentRoute={route} onNavigate={handleNavigate} onResetDemoData={handleResetDemoData} />
    </>
  );
}

export default App;
