import { useState } from 'react';
import { AppRoute } from './HomePage';
import { Pillar, ProposalRecord, ProposalStatus } from '../types/proposal';

interface PublicTrackerProps {
  proposals: ProposalRecord[];
  highlightedId: string | null;
  endorsedIds: string[];
  onEndorse: (id: string) => void;
  onNavigate: (route: AppRoute) => void;
}

const STATUS_LABELS: Record<ProposalStatus, string> = {
  submitted: 'Submitted',
  under_review: 'Under review',
  implemented: 'Implemented',
  declined: 'Declined',
};

export function PublicTracker({
  proposals,
  highlightedId,
  endorsedIds,
  onEndorse,
  onNavigate,
}: PublicTrackerProps) {
  const [statusFilter, setStatusFilter] = useState<ProposalStatus | 'all'>('all');
  const [pillarFilter, setPillarFilter] = useState<Pillar | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = {
    submitted: proposals.filter((p) => p.status === 'submitted').length,
    under_review: proposals.filter((p) => p.status === 'under_review').length,
    implemented: proposals.filter((p) => p.status === 'implemented').length,
    declined: proposals.filter((p) => p.status === 'declined').length,
  };

  const filtered = proposals.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (pillarFilter !== 'all' && item.pillar !== pillarFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${item.id} ${item.title} ${item.targetOffice} ${item.barrierObserved} ${item.proposedChange} ${item.leadershipResponse?.explanation ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <>
      {/* Band 1: Vermilion Hero */}
      <section className="tracker-hero-band" aria-labelledby="tracker-hero-title">
        <div className="container">
          <h1 id="tracker-hero-title" className="tracker-hero-title">
            EVERY PROPOSAL
            <br />
            TRACKED. EVERY
            <br />
            DECISION
            <br />
            EXPLAINED.
          </h1>
        </div>
      </section>

      {/* Band 2: Off-White Ledger */}
      <section className="tracker-paper-band" aria-label="Public proposal tracker">
        <div className="container">
          <div className="tracker-kpi-4" role="group" aria-label="Filter by proposal status">
            <button
              type="button"
              className={`tracker-kpi-btn ${statusFilter === 'submitted' ? 'is-active' : ''}`}
              onClick={() =>
                setStatusFilter((prev) => (prev === 'submitted' ? 'all' : 'submitted'))
              }
            >
              <span className="stats-kpi-big tabular">{counts.submitted}</span>
              <span className="stats-kpi-caption">Submitted</span>
            </button>

            <button
              type="button"
              className={`tracker-kpi-btn ${statusFilter === 'under_review' ? 'is-active' : ''}`}
              onClick={() =>
                setStatusFilter((prev) => (prev === 'under_review' ? 'all' : 'under_review'))
              }
            >
              <span className="stats-kpi-big tabular">{counts.under_review}</span>
              <span className="stats-kpi-caption">Under review</span>
            </button>

            <button
              type="button"
              className={`tracker-kpi-btn ${statusFilter === 'implemented' ? 'is-active' : ''}`}
              onClick={() =>
                setStatusFilter((prev) => (prev === 'implemented' ? 'all' : 'implemented'))
              }
            >
              <span className="stats-kpi-big tabular">{counts.implemented}</span>
              <span className="stats-kpi-caption">Implemented</span>
            </button>

            <button
              type="button"
              className={`tracker-kpi-btn ${statusFilter === 'declined' ? 'is-active' : ''}`}
              onClick={() =>
                setStatusFilter((prev) => (prev === 'declined' ? 'all' : 'declined'))
              }
            >
              <span className="stats-kpi-big stats-kpi-big--vermilion tabular">
                {counts.declined}
              </span>
              <span className="stats-kpi-caption">Declined with a reason</span>
            </button>
          </div>

          <div className="tracker-filter-bar">
            <div className="tab-strip" role="group" aria-label="Status filter pills">
              {(['all', 'submitted', 'under_review', 'implemented', 'declined'] as const).map(
                (status) => (
                  <button
                    key={status}
                    type="button"
                    className={`tab-pill ${statusFilter === status ? 'is-active' : ''}`}
                    onClick={() => setStatusFilter(status)}
                  >
                    {status === 'all' ? 'All' : STATUS_LABELS[status]}
                  </button>
                )
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
              <select
                aria-label="Filter by framework pillar"
                className="field-control"
                style={{ width: 'auto', padding: '0.38rem 0.7rem', fontSize: '0.8rem' }}
                value={pillarFilter}
                onChange={(e) => setPillarFilter(e.target.value as Pillar | 'all')}
              >
                <option value="all">All Pillars</option>
                <option value="listen">Listen</option>
                <option value="measure">Measure</option>
                <option value="dismantle">Dismantle</option>
              </select>

              <input
                type="search"
                aria-label="Search proposals"
                placeholder="Search proposals..."
                className="field-control"
                style={{ width: '210px', padding: '0.38rem 0.7rem', fontSize: '0.82rem' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div id="tracker-proposal-list" className="tracker-ledger-table">
            {filtered.length === 0 ? (
              <div className="tracker-ledger-row">
                <span className="tracker-pillar-sub">NONE</span>
                <p className="tracker-proposal-title">No proposals match your current filters.</p>
                <div />
              </div>
            ) : (
              filtered.map((item) => {
                const hasEndorsed = endorsedIds.includes(item.id);
                const isHighlighted = highlightedId === item.id;

                return (
                  <article
                    key={item.id}
                    id={`proposal-${item.id}`}
                    className={`tracker-ledger-row ${isHighlighted ? 'is-highlighted' : ''}`}
                  >
                    <div className="tracker-status-col">
                      <span className={`tracker-status-tag tracker-status-tag--${item.status}`}>
                        {STATUS_LABELS[item.status]}
                      </span>
                      <span className="tracker-pillar-sub">{item.pillar}</span>
                    </div>

                    <div>
                      <h2 className="tracker-proposal-title">{item.title}</h2>
                    </div>

                    <div className="tracker-response-col">
                      <p className="tracker-response-serif">
                        {item.leadershipResponse
                          ? item.leadershipResponse.explanation
                          : 'Awaiting leadership response.'}
                      </p>

                      <button
                        type="button"
                        className={`tracker-cosign-btn ${hasEndorsed ? 'is-endorsed' : ''}`}
                        onClick={() => onEndorse(item.id)}
                        aria-pressed={hasEndorsed}
                      >
                        {hasEndorsed ? 'CO-SIGNED' : 'CO-SIGN'} ·{' '}
                        <span className="tabular">{item.endorsements}</span>{' '}
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Band 3: Acid Lime Action Band */}
      <section className="pillar-band-lime" aria-labelledby="move-forward-title">
        <div className="container">
          <h2 id="move-forward-title" className="pillar-section-heading">
            HELP MOVE THEM FORWARD
          </h2>

          <div className="pillar-table-list">
            <a
              href="#tracker-proposal-list"
              className="pillar-action-row"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('tracker-proposal-list');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="pillar-row-heading">CO-SIGN A PROPOSAL</span>
              <span className="pillar-row-desc">
                Add your name so leaders see who is asking.
              </span>
              <span className="pillar-action-arrow" aria-hidden="true">
                →
              </span>
            </a>

            <a
              href="#/submit"
              className="pillar-action-row"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('submit');
              }}
            >
              <span className="pillar-row-heading">SUBMIT A PROPOSAL</span>
              <span className="pillar-row-desc">Name a barrier. Suggest the fix.</span>
              <span className="pillar-action-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
