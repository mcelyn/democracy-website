import { useEffect, useState } from 'react';
import { PROPOSAL_TEMPLATES, TARGET_OFFICES } from '../data/seedProposals';
import { AttributionMode, Pillar, ProposalRecord } from '../types/proposal';

interface SubmissionSectionProps {
  selectedPillar: Pillar;
  onPillarChange: (pillar: Pillar) => void;
  onSubmitProposal: (proposal: ProposalRecord) => void;
  onInspectSubmitted: (proposalId: string) => void;
}

export function SubmissionSection({
  selectedPillar,
  onPillarChange,
  onSubmitProposal,
  onInspectSubmitted,
}: SubmissionSectionProps) {
  const [targetOffice, setTargetOffice] = useState<string>(TARGET_OFFICES[0]);
  const [title, setTitle] = useState('');
  const [barrierObserved, setBarrierObserved] = useState('');
  const [proposedChange, setProposedChange] = useState('');
  const [successMetric, setSuccessMetric] = useState('');
  const [attributionMode, setAttributionMode] = useState<AttributionMode>('named');
  const [authorName, setAuthorName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<ProposalRecord | null>(null);
  const [copiedNotice, setCopiedNotice] = useState(false);

  useEffect(() => {
    setErrorMsg('');
  }, [title, barrierObserved, proposedChange]);

  const applyTemplate = (templateId: string) => {
    const found = PROPOSAL_TEMPLATES.find((t) => t.id === templateId);
    if (!found) return;
    onPillarChange(found.pillar);
    setTargetOffice(found.targetOffice);
    setTitle(found.title);
    setBarrierObserved(found.barrierObserved);
    setProposedChange(found.proposedChange);
    setSuccessMetric(found.successMetric);
  };

  const formattedAuthor =
    attributionMode === 'confidential'
      ? 'Confidential Submission (Protected Non-Retaliation Channel)'
      : authorName.trim() || 'Campus Community Member';

  const formalLetter = [
    `TO: ${targetOffice}`,
    `FROM: ${formattedAuthor}`,
    `FRAMEWORK PILLAR: ${selectedPillar.toUpperCase()}`,
    `SUBJECT: ${title.trim() || '[Proposal Title]'}`,
    '',
    '1. OBSERVED BARRIER / LIVED EXPERIENCE:',
    barrierObserved.trim() || '[Describe who is affected or excluded and what current practice falls short.]',
    '',
    '2. PROPOSED INSTITUTIONAL CHANGE:',
    proposedChange.trim() || '[Specify the policy, funding, or procedural change leadership should adopt.]',
    '',
    '3. HOW SUCCESS SHOULD BE MEASURED & EXPLAINED:',
    successMetric.trim() ||
      '[Define measurable outcomes and request a published institutional rationale in the public tracker.]',
  ].join('\n');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!title.trim() || !barrierObserved.trim() || !proposedChange.trim()) {
      setErrorMsg(
        'Please complete the proposal title, observed barrier, and proposed institutional change before submitting.'
      );
      return;
    }

    const randomDigits = String(Math.floor(100 + Math.random() * 900));
    const newRecord: ProposalRecord = {
      id: `PNI-2026-${randomDigits}`,
      title: title.trim(),
      pillar: selectedPillar,
      targetOffice,
      status: 'submitted',
      submittedAt: new Date().toISOString().slice(0, 10),
      authorLabel:
        attributionMode === 'confidential'
          ? 'Confidential Submission'
          : authorName.trim() || 'Campus Community Member',
      attributionMode,
      barrierObserved: barrierObserved.trim(),
      proposedChange: proposedChange.trim(),
      successMetric:
        successMetric.trim() ||
        'Publish measurable access/belonging outcomes and leadership decision rationale.',
      endorsements: 1,
      leadershipResponse: null,
    };

    onSubmitProposal(newRecord);
    setSubmittedRecord(newRecord);
  };

  const handleCopyLetter = async () => {
    try {
      await navigator.clipboard.writeText(formalLetter);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2500);
    } catch {
      setCopiedNotice(false);
    }
  };

  const handleResetToNewDraft = () => {
    setSubmittedRecord(null);
    setTitle('');
    setBarrierObserved('');
    setProposedChange('');
    setSuccessMetric('');
    setAuthorName('');
    setCopiedNotice(false);
  };

  const mailtoHref = `mailto:?subject=${encodeURIComponent(
    `[Present ≠ Included] ${title.trim() || 'Institutional Accountability Proposal'}`
  )}&body=${encodeURIComponent(formalLetter)}`;

  return (
    <section
      id="submit-proposal"
      className="section-band"
      aria-labelledby="submit-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="mono-label">03 / Find Your Voice</span>
          </div>
          <div>
            <h2 id="submit-heading" className="section-title">
              Draft &amp; submit a proposal to institutional leadership.
            </h2>
            <p className="section-lead">
              Translate lived experience into a structured policy proposal. Submissions enter the
              public accountability ledger below so leadership responses remain visible to everyone.
            </p>
          </div>
        </div>

        {submittedRecord ? (
          <div
            className="thank-you-panel"
            role="status"
            aria-live="polite"
            data-testid="thank-you-view"
          >
            <span className="mono-label" style={{ color: '#FFAA00' }}>
              Submission Recorded · Public Accountability Ledger
            </span>
            <h3 className="thank-you-title">Thank you for submitting.</h3>
            <p style={{ maxWidth: '42rem', fontSize: '1.08rem', color: '#E6E4DD' }}>
              Your proposal—<strong>“{submittedRecord.title}”</strong>—has been logged in the
              public tracking system under <strong>Submitted</strong> status. Democratic
              accountability requires that leadership publicly acknowledge, review, and explain its
              decision.
            </p>

            <div className="thank-you-meta mono-label">
              <span>Case ID: {submittedRecord.id}</span>
              <span>Pillar: {submittedRecord.pillar.toUpperCase()}</span>
              <span>Office: {submittedRecord.targetOffice}</span>
              <span>Date: {submittedRecord.submittedAt}</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <button
                type="button"
                className="btn btn-vermilion"
                onClick={() => onInspectSubmitted(submittedRecord.id)}
              >
                View in Public Tracker →
              </button>
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={handleCopyLetter}
              >
                {copiedNotice ? 'Letter Copied' : 'Copy Formal Letter'}
              </button>
              <a href={mailtoHref} className="btn btn-outline-light">
                Open in Email Client
              </a>
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={handleResetToNewDraft}
              >
                Submit Another Proposal
              </button>
            </div>
          </div>
        ) : (
          <div className="submission-grid">
            <form className="form-panel" onSubmit={handleSubmit} noValidate>
              <div className="field-group">
                <span className="field-label">Quick-Start Policy Templates (Optional)</span>
                <div className="tab-strip">
                  {PROPOSAL_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      className="tab-pill"
                      onClick={() => applyTemplate(tpl.id)}
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <span className="field-label">1. Framework Pillar</span>
                <div className="radio-row" role="radiogroup" aria-label="Framework pillar">
                  {(['listen', 'measure', 'dismantle'] as Pillar[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      role="radio"
                      aria-checked={selectedPillar === p}
                      className={`choice-chip ${selectedPillar === p ? 'is-selected' : ''}`}
                      onClick={() => onPillarChange(p)}
                    >
                      {p.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="target-office">
                  2. Target Institutional Office
                </label>
                <select
                  id="target-office"
                  className="field-control"
                  value={targetOffice}
                  onChange={(e) => setTargetOffice(e.target.value)}
                >
                  {TARGET_OFFICES.map((office) => (
                    <option key={office} value={office}>
                      {office}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="proposal-title">
                  3. Proposal Headline
                </label>
                <input
                  id="proposal-title"
                  type="text"
                  className="field-control"
                  placeholder="e.g., Guarantee paid stipends for all campus-hosted research roles"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="barrier-observed">
                  4. Observed Barrier or Exclusion
                </label>
                <textarea
                  id="barrier-observed"
                  rows={3}
                  className="field-control"
                  placeholder="Describe who is currently excluded, unheard, or facing financial/structural barriers..."
                  value={barrierObserved}
                  onChange={(e) => setBarrierObserved(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="proposed-change">
                  5. Concrete Policy or Practice Change
                </label>
                <textarea
                  id="proposed-change"
                  rows={3}
                  className="field-control"
                  placeholder="What specific decision, rule revision, or resource shift should leadership enact?"
                  value={proposedChange}
                  onChange={(e) => setProposedChange(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="success-metric">
                  6. How Success Should Be Measured (Optional)
                </label>
                <input
                  id="success-metric"
                  type="text"
                  className="field-control"
                  placeholder="e.g., Annual disaggregated access report + student belonging survey"
                  value={successMetric}
                  onChange={(e) => setSuccessMetric(e.target.value)}
                />
              </div>

              <div className="field-group">
                <span className="field-label">7. Attribution &amp; Safety Mode</span>
                <div className="radio-row" role="radiogroup" aria-label="Attribution mode">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={attributionMode === 'named'}
                    className={`choice-chip ${attributionMode === 'named' ? 'is-selected' : ''}`}
                    onClick={() => setAttributionMode('named')}
                  >
                    Publicly Named
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={attributionMode === 'confidential'}
                    className={`choice-chip ${attributionMode === 'confidential' ? 'is-selected' : ''}`}
                    onClick={() => setAttributionMode('confidential')}
                  >
                    Confidential Channel
                  </button>
                </div>
              </div>

              {attributionMode === 'named' ? (
                <div className="field-group">
                  <label className="field-label" htmlFor="author-name">
                    Your Name, Role, or Coalition
                  </label>
                  <input
                    id="author-name"
                    type="text"
                    className="field-control"
                    placeholder="e.g., First-Gen Student Coalition or Maya R., '27"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                  />
                </div>
              ) : (
                <p
                  className="citation-note"
                  style={{
                    padding: '0.8rem 0.95rem',
                    backgroundColor: 'var(--accent-lavender)',
                    color: 'var(--text-ink)',
                    marginBottom: '1.25rem',
                    border: '1px solid var(--border-ink)',
                  }}
                >
                  Confidential mode omits your identity from the public tracker so students and
                  staff can report exclusion without fear of retaliation.
                </p>
              )}

              {errorMsg && (
                <p
                  role="alert"
                  style={{
                    color: 'var(--accent-vermilion)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    marginBottom: '1rem',
                  }}
                >
                  {errorMsg}
                </p>
              )}

              <button type="submit" className="btn btn-vermilion" style={{ width: '100%' }}>
                Submit Proposal to Public Tracker →
              </button>
            </form>

            <aside className="letter-preview" aria-label="Live formatted letter preview">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span className="mono-label">Live Leadership Letter Preview</span>
                <button
                  type="button"
                  className="tab-pill"
                  onClick={handleCopyLetter}
                >
                  {copiedNotice ? 'Copied' : 'Copy Text'}
                </button>
              </div>
              <pre className="letter-body">{formalLetter}</pre>
              <div style={{ marginTop: '1rem', display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <a href={mailtoHref} className="btn btn-outline-ink">
                  Send via Email Client
                </a>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
