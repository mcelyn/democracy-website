import { useState } from 'react';
import { Pillar, ProposalRecord, ProposalStatus } from '../types/proposal';

interface PublicTrackerProps {
  proposals: ProposalRecord[];
  highlightedId: string | null;
  endorsedIds: string[];
  onEndorse: (id: string) => void;
}

const STATUS_LABELS: Record<ProposalStatus, string> = {
  submitted: 'Submitted',
  under_review: 'Under Review',
  implemented: 'Implemented',
  declined: 'Declined',
};

export function PublicTracker({
  proposals,
  highlightedId,
  endorsedIds,
  onEndorse,
}: PublicTrackerProps) {
  const [statusFilter, setStatusFilter] = useState<ProposalStatus | 'all'>('all');
  const [pillarFilter, setPillarFilter] = useState<Pillar | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = {
    total: proposals.length,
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
    <section
      id="public-tracker"
      className="section-band section-band--alt"
      aria-labelledby="tracker-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="mono-label">04 / Public Accountability Tracker</span>
          </div>
          <div>
            <h2 id="tracker-heading" className="section-title">
              Every proposal tracked. Every institutional decision explained.
            </h2>
            <p className="section-lead">
              Closing the democratic gap means making leadership accountability visible: see what
              has been submitted, what is under review, and why proposals were implemented or
              declined.
            </p>
          </div>
        </div>

        <div className="tracker-stats-bar">
          <div className="tracker-stat-cell">
            <span className="mono-label">Total Logged</span>
            <div className="kpi-number tabular" style={{ fontSize: '2rem', marginTop: '0.35rem' }}>
              {counts.total}
            </div>
          </div>
          <div className="tracker-stat-cell">
            <span className="mono-label">Submitted</span>
            <div className="kpi-number tabular" style={{ fontSize: '2rem', marginTop: '0.35rem' }}>
              {counts.submitted}
            </div>
          </div>
          <div className="tracker-stat-cell">
            <span className="mono-label">Under Review</span>
            <div className="kpi-number tabular" style={{ fontSize: '2rem', marginTop: '0.35rem' }}>
              {counts.under_review}
            </div>
          </div>
          <div className="tracker-stat-cell">
            <span className="mono-label">Implemented</span>
            <div className="kpi-number tabular" style={{ fontSize: '2rem', marginTop: '0.35rem' }}>
              {counts.implemented}
            </div>
          </div>
          <div className="tracker-stat-cell">
            <span className="mono-label">Declined w/ Rationale</span>
            <div
              className="kpi-number kpi-number--vermilion tabular"
              style={{ fontSize: '2rem', marginTop: '0.35rem' }}
            >
              {counts.declined}
            </div>
          </div>
        </div>

        <div className="tracker-controls">
          <div className="tab-strip" role="group" aria-label="Filter by proposal status">
            {(['all', 'submitted', 'under_review', 'implemented', 'declined'] as const).map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  className={`tab-pill ${statusFilter === status ? 'is-active' : ''}`}
                  onClick={() => setStatusFilter(status)}
                >
                  {status === 'all' ? 'All Statuses' : STATUS_LABELS[status]}
                </button>
              )
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
            <select
              aria-label="Filter by framework pillar"
              className="field-control"
              style={{ width: 'auto', padding: '0.45rem 0.75rem', fontSize: '0.82rem' }}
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
              placeholder="Search proposals or offices..."
              className="field-control"
              style={{ width: '240px', padding: '0.45rem 0.75rem', fontSize: '0.85rem' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="tracker-list">
          {filtered.length === 0 ? (
            <div className="dossier-card">
              <p className="mono-label">No proposals match your current filters.</p>
            </div>
          ) : (
            filtered.map((item) => {
              const hasEndorsed = endorsedIds.includes(item.id);
              const isHighlighted = highlightedId === item.id;

              return (
                <article
                  key={item.id}
                  id={`proposal-${item.id}`}
                  className={`dossier-card ${isHighlighted ? 'is-highlighted' : ''}`}
                >
                  <div className="dossier-top">
                    <div className="badge-group">
                      <span className={`badge badge--${item.status}`}>
                        {STATUS_LABELS[item.status]}
                      </span>
                      <span className="badge badge--pillar">{item.pillar.toUpperCase()}</span>
                      <span className="mono-label" style={{ color: 'var(--text-muted)' }}>
                        {item.id}
                      </span>
                    </div>

                    <span className="citation-note">
                      Submitted {item.submittedAt} · {item.authorLabel}
                    </span>
                  </div>

                  <h3 className="chapter-title" style={{ fontSize: '1.28rem', marginBottom: '0.5rem' }}>
                    {item.title}
                  </h3>
                  <p className="mono-label" style={{ color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                    Target Office: {item.targetOffice}
                  </p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                      gap: '1rem',
                    }}
                  >
                    <div>
                      <span className="mono-label" style={{ color: 'var(--text-muted)' }}>
                        Barrier Observed
                      </span>
                      <p style={{ fontSize: '0.94rem', marginTop: '0.25rem' }}>
                        {item.barrierObserved}
                      </p>
                    </div>
                    <div>
                      <span className="mono-label" style={{ color: 'var(--text-muted)' }}>
                        Proposed Action
                      </span>
                      <p style={{ fontSize: '0.94rem', marginTop: '0.25rem' }}>
                        {item.proposedChange}
                      </p>
                    </div>
                  </div>

                  {item.leadershipResponse ? (
                    <div className="leadership-box">
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          marginBottom: '0.4rem',
                        }}
                      >
                        <span className="mono-label">
                          Leadership Explanation · {item.leadershipResponse.reviewingBody}
                        </span>
                        <span className="citation-note">
                          Updated {item.leadershipResponse.updatedAt}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.94rem' }}>{item.leadershipResponse.explanation}</p>
                      {item.leadershipResponse.outcomeDetail && (
                        <p className="citation-note" style={{ marginTop: '0.45rem', color: 'var(--text-ink)' }}>
                          Record: {item.leadershipResponse.outcomeDetail}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="leadership-box" style={{ borderLeftColor: 'var(--accent-lavender)' }}>
                      <span className="mono-label">Awaiting Initial Leadership Response</span>
                      <p style={{ fontSize: '0.9rem', marginTop: '0.25rem', color: 'var(--text-muted)' }}>
                        Logged in the public ledger. Under our accountability standard, leadership is
                        expected to assign a reviewing body and publish a formal rationale.
                      </p>
                    </div>
                  )}

                  <div className="dossier-footer">
                    <span className="citation-note">
                      Success Metric: {item.successMetric}
                    </span>
                    <button
                      type="button"
                      className={`tab-pill ${hasEndorsed ? 'is-active' : ''}`}
                      onClick={() => onEndorse(item.id)}
                      aria-pressed={hasEndorsed}
                    >
                      {hasEndorsed ? 'Co-Signed' : 'Co-Sign Proposal'} ·{' '}
                      <span className="tabular">{item.endorsements}</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
