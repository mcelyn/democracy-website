import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero3DType } from './components/Hero3DType';
import { FactsheetSection } from './components/FactsheetSection';
import { FrameworkSection } from './components/FrameworkSection';
import { SubmissionSection } from './components/SubmissionSection';
import { PublicTracker } from './components/PublicTracker';
import { Footer } from './components/Footer';
import { SEED_PROPOSALS } from './data/seedProposals';
import { Pillar, ProposalRecord } from './types/proposal';

const STORAGE_PROPOSALS_KEY = 'pni_proposals_v1';
const STORAGE_ENDORSED_KEY = 'pni_endorsed_v1';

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
  const [selectedPillar, setSelectedPillar] = useState<Pillar>('listen');
  const [proposals, setProposals] = useState<ProposalRecord[]>(loadInitialProposals);
  const [endorsedIds, setEndorsedIds] = useState<string[]>(loadEndorsedIds);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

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

  const handleSubmitProposal = (newProposal: ProposalRecord) => {
    setProposals((prev) => [newProposal, ...prev]);
    setEndorsedIds((prev) => [...prev, newProposal.id]);
    setHighlightedId(newProposal.id);
  };

  const handleInspectSubmitted = (proposalId: string) => {
    setHighlightedId(proposalId);
    const el = document.getElementById('public-tracker');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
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
      <Header />
      <main>
        <Hero3DType onSelectPillarForDraft={(pillar) => setSelectedPillar(pillar)} />
        <FactsheetSection />
        <FrameworkSection />
        <SubmissionSection
          selectedPillar={selectedPillar}
          onPillarChange={setSelectedPillar}
          onSubmitProposal={handleSubmitProposal}
          onInspectSubmitted={handleInspectSubmitted}
        />
        <PublicTracker
          proposals={proposals}
          highlightedId={highlightedId}
          endorsedIds={endorsedIds}
          onEndorse={handleEndorse}
        />
      </main>
      <Footer onResetDemoData={handleResetDemoData} />
    </>
  );
}

export default App;
