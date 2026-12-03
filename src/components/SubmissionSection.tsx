import { useEffect, useRef, useState } from 'react';
import { PROPOSAL_TEMPLATES, TARGET_OFFICES } from '../data/seedProposals';
import { AttributionMode, Pillar, ProposalRecord, ProposalTemplate } from '../types/proposal';

interface SubmissionSectionProps {
  selectedPillar: Pillar;
  onPillarChange: (pillar: Pillar) => void;
  onSubmitProposal: (proposal: ProposalRecord) => void;
  onInspectSubmitted: (proposalId: string) => void;
}

const CUSTOM_ADDRESSEE_OPTION = '__custom__';

function formatExampleLetter(tpl: ProposalTemplate): string {
  return [
    `TO: ${tpl.targetOffice}`,
    'FROM: Campus Community Member',
    `PILLAR: ${tpl.pillar.toUpperCase()}`,
    `PROPOSAL: ${tpl.title}`,
    '',
    'BARRIER:',
    tpl.barrierObserved,
    '',
    'PROPOSED FIX:',
    tpl.proposedChange,
  ].join('\n');
}

export function SubmissionSection({
  selectedPillar,
  onPillarChange,
  onSubmitProposal,
  onInspectSubmitted,
}: SubmissionSectionProps) {
  const [selectedAddressee, setSelectedAddressee] = useState<string>(TARGET_OFFICES[0]);
  const [customAddressee, setCustomAddressee] = useState('');
  const [sendToEmail, setSendToEmail] = useState('');
  const [title, setTitle] = useState('');
  const [barrierObserved, setBarrierObserved] = useState('');
  const [proposedChange, setProposedChange] = useState('');
  const [attributionMode, setAttributionMode] = useState<AttributionMode>('confidential');
  const [authorName, setAuthorName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<ProposalRecord | null>(null);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [activeExample, setActiveExample] = useState<ProposalTemplate | null>(null);

  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    setErrorMsg('');
  }, [title, barrierObserved, proposedChange, selectedAddressee, customAddressee]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeExample) {
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    } else if (dialog.open && typeof dialog.close === 'function') {
      dialog.close();
    }
  }, [activeExample]);

  const resolvedAddressee =
    selectedAddressee === CUSTOM_ADDRESSEE_OPTION
      ? customAddressee.trim() || '[Custom Addressee]'
      : selectedAddressee;

  const formattedAuthor =
    attributionMode === 'confidential'
      ? 'Confidential Channel (Protected Non-Retaliation)'
      : authorName.trim() || 'Campus Community Member';

  const toLine = sendToEmail.trim()
    ? `TO: ${resolvedAddressee} <${sendToEmail.trim()}>`
    : `TO: ${resolvedAddressee}`;

  const formalLetter = [
    toLine,
    `FROM: ${formattedAuthor}`,
    `PILLAR: ${selectedPillar.toUpperCase()}`,
    `PROPOSAL: ${title.trim() || '[Proposal headline]'}`,
    '',
    'BARRIER:',
    barrierObserved.trim() || '[What is in your way.]',
    '',
    'PROPOSED FIX:',
    proposedChange.trim() || '[Concrete policy or practice change.]',
  ].join('\n');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (
      selectedAddressee === CUSTOM_ADDRESSEE_OPTION &&
      !customAddressee.trim()
    ) {
      setErrorMsg('Please type a custom addressee or choose one from the dropdown.');
      return;
    }

    if (!title.trim() || !barrierObserved.trim() || !proposedChange.trim()) {
      setErrorMsg(
        'Please include a proposal headline, the barrier, and what would fix it.'
      );
      return;
    }

    const randomDigits = String(Math.floor(100 + Math.random() * 900));
    const newRecord: ProposalRecord = {
      id: `PNI-2026-${randomDigits}`,
      title: title.trim(),
      pillar: selectedPillar,
      targetOffice: resolvedAddressee,
      status: 'submitted',
      submittedAt: new Date().toISOString().slice(0, 10),
      authorLabel:
        attributionMode === 'confidential'
          ? 'Confidential Submission'
          : authorName.trim() || 'Campus Community Member',
      attributionMode,
      barrierObserved: barrierObserved.trim(),
      proposedChange: proposedChange.trim(),
      successMetric: 'Public leadership response and outcome tracking.',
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
    setAuthorName('');
    setCustomAddressee('');
    setSendToEmail('');
    setCopiedNotice(false);
  };

  const recipientEmail = encodeURIComponent(sendToEmail.trim());
  const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    `[Present ≠ Included] ${title.trim() || 'Institutional Proposal'}`
  )}&body=${encodeURIComponent(formalLetter)}`;

  const nextSteps = [
    {
      num: '1',
      title: 'IT GETS A CASE ID.',
      desc: 'Logged directly in the public accountability tracker.',
    },
    {
      num: '2',
      title: 'LEADERS ANSWER.',
      desc: 'Every decision calls for a written institutional response.',
    },
    {
      num: '3',
      title: 'YOU FOLLOW IT.',
      desc: 'Track it from submitted to implemented or declined.',
    },
  ];

  return (
    <>
      {/* Band 1: Vermilion Hero */}
      <section className="idea-hero-band" aria-labelledby="submit-hero-title">
        <div className="container">
          <h1 id="submit-hero-title" className="idea-hero-title">
            SHARE
            <br />
            YOUR IDEA.
          </h1>
          <p className="idea-hero-sub">
            Every idea receives a Case ID, enters the public accountability tracker, and calls for a
            written institutional response.
          </p>
        </div>
      </section>

      {/* Band 2: Off-White Form & Live Leadership Letter Preview */}
      <section className="idea-paper-band" aria-label="Proposal submission form">
        <div className="container">
          {submittedRecord ? (
            <div
              className="thank-you-panel"
              role="status"
              aria-live="polite"
              data-testid="thank-you-view"
            >
              <span className="mono-label" style={{ color: '#FFAA00' }}>
                Logged · Public Accountability Tracker
              </span>
              <h2 className="thank-you-title">Thank you for submitting.</h2>
              <p style={{ maxWidth: '38rem', fontSize: '1.08rem', color: '#EFEFE9' }}>
                <strong>“{submittedRecord.title}”</strong> is now live with a Case ID and calls for
                a written response from <strong>{submittedRecord.targetOffice}</strong>.
              </p>

              <div className="thank-you-meta mono-label">
                <span>Case ID: {submittedRecord.id}</span>
                <span>Pillar: {submittedRecord.pillar.toUpperCase()}</span>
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
                  {copiedNotice ? 'Letter Copied' : 'Copy Letter'}
                </button>
                <a href={mailtoHref} className="btn btn-outline-light">
                  Send via Email
                </a>
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={handleResetToNewDraft}
                >
                  Submit Another
                </button>
              </div>
            </div>
          ) : (
            <div className="idea-split-grid">
              <div>
                <div className="idea-templates-bar" role="group" aria-label="Proposal examples">
                  <span className="mono-label" style={{ color: 'var(--text-muted)' }}>
                    EXAMPLES:
                  </span>
                  {PROPOSAL_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      className="tab-pill"
                      onClick={() => setActiveExample(tpl)}
                    >
                      {tpl.pillar.toUpperCase()}
                    </button>
                  ))}
                </div>

                <form className="idea-form-table" onSubmit={handleSubmit} noValidate>
                  {/* 1. Pillar */}
                  <div className="idea-form-row">
                    <div className="idea-row-meta">
                      <span className="idea-row-label">WHERE DOES IT BELONG?</span>
                    </div>
                    <div
                      className="idea-underline-choices"
                      role="radiogroup"
                      aria-label="Framework pillar"
                    >
                      {(['listen', 'measure', 'dismantle'] as Pillar[]).map((p) => (
                        <button
                          key={p}
                          type="button"
                          role="radio"
                          aria-checked={selectedPillar === p}
                          className={`idea-choice-btn ${selectedPillar === p ? 'is-active' : ''}`}
                          onClick={() => onPillarChange(p)}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Addressee */}
                  <div className="idea-form-row">
                    <div className="idea-row-meta">
                      <label className="idea-row-label" htmlFor="target-addressee">
                        ADDRESSEE
                      </label>
                      <span className="idea-row-hint">Who should answer.</span>
                    </div>
                    <div>
                      <select
                        id="target-addressee"
                        className="idea-underline-select"
                        value={selectedAddressee}
                        onChange={(e) => setSelectedAddressee(e.target.value)}
                      >
                        {TARGET_OFFICES.map((office) => (
                          <option key={office} value={office}>
                            {office}
                          </option>
                        ))}
                        <option value={CUSTOM_ADDRESSEE_OPTION}>
                          Custom Addressee (Type your own)...
                        </option>
                      </select>

                      {selectedAddressee === CUSTOM_ADDRESSEE_OPTION && (
                        <div style={{ marginTop: '0.85rem' }}>
                          <label htmlFor="custom-addressee" className="sr-only">
                            Custom addressee
                          </label>
                          <input
                            id="custom-addressee"
                            type="text"
                            className="idea-underline-field"
                            placeholder="Type a custom addressee (e.g., Dean of Engineering)"
                            value={customAddressee}
                            onChange={(e) => setCustomAddressee(e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 3. Send-to Email */}
                  <div className="idea-form-row">
                    <div className="idea-row-meta">
                      <label className="idea-row-label" htmlFor="send-to-email">
                        SEND-TO EMAIL
                      </label>
                      <span className="idea-row-hint">Optional recipient email.</span>
                    </div>
                    <input
                      id="send-to-email"
                      type="email"
                      className="idea-underline-field"
                      placeholder="e.g., provost@university.edu"
                      value={sendToEmail}
                      onChange={(e) => setSendToEmail(e.target.value)}
                    />
                  </div>

                  {/* 4. Proposal Headline */}
                  <div className="idea-form-row">
                    <div className="idea-row-meta">
                      <label className="idea-row-label" htmlFor="proposal-title">
                        PROPOSAL HEADLINE
                      </label>
                      <span className="idea-row-hint">One clear sentence.</span>
                    </div>
                    <input
                      id="proposal-title"
                      type="text"
                      className="idea-underline-field"
                      placeholder="e.g., Pay undergraduate research assistants"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  {/* 5. Barrier */}
                  <div className="idea-form-row">
                    <div className="idea-row-meta">
                      <label className="idea-row-label" htmlFor="barrier-observed">
                        WHAT IS IN YOUR WAY?
                      </label>
                      <span className="idea-row-hint">
                        A rule, a room, a cost. Say it plainly.
                      </span>
                    </div>
                    <textarea
                      id="barrier-observed"
                      rows={2}
                      className="idea-underline-field"
                      placeholder="Tell us about the barrier."
                      value={barrierObserved}
                      onChange={(e) => setBarrierObserved(e.target.value)}
                      required
                    />
                  </div>

                  {/* 6. Proposed Fix */}
                  <div className="idea-form-row">
                    <div className="idea-row-meta">
                      <label className="idea-row-label" htmlFor="proposed-change">
                        WHAT WOULD FIX IT?
                      </label>
                      <span className="idea-row-hint">A concrete policy or practice change.</span>
                    </div>
                    <textarea
                      id="proposed-change"
                      rows={2}
                      className="idea-underline-field"
                      placeholder="Describe one thing that would help."
                      value={proposedChange}
                      onChange={(e) => setProposedChange(e.target.value)}
                      required
                    />
                  </div>

                  {/* 7. Attribution & Safety Mode */}
                  <div className="idea-form-row">
                    <div className="idea-row-meta">
                      <span className="idea-row-label">ATTRIBUTION &amp; SAFETY</span>
                      <span className="idea-row-hint">Protect your identity if needed.</span>
                    </div>
                    <div>
                      <div
                        className="idea-underline-choices"
                        role="radiogroup"
                        aria-label="Attribution and safety mode"
                      >
                        <button
                          type="button"
                          role="radio"
                          aria-checked={attributionMode === 'confidential'}
                          className={`idea-choice-btn ${attributionMode === 'confidential' ? 'is-active' : ''}`}
                          onClick={() => setAttributionMode('confidential')}
                        >
                          CONFIDENTIAL (SAFE MODE)
                        </button>
                        <button
                          type="button"
                          role="radio"
                          aria-checked={attributionMode === 'named'}
                          className={`idea-choice-btn ${attributionMode === 'named' ? 'is-active' : ''}`}
                          onClick={() => setAttributionMode('named')}
                        >
                          WITH MY NAME
                        </button>
                      </div>

                      {attributionMode === 'confidential' ? (
                        <p className="idea-safety-note">
                          Confidential mode omits your name from the public tracker to protect
                          against retaliation.
                        </p>
                      ) : (
                        <div style={{ marginTop: '0.85rem' }}>
                          <label htmlFor="author-name" className="sr-only">
                            Your name, role, or coalition
                          </label>
                          <input
                            id="author-name"
                            type="text"
                            className="idea-underline-field"
                            placeholder="Your name, role, or coalition"
                            value={authorName}
                            onChange={(e) => setAuthorName(e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      style={{
                        color: 'var(--bg-vermilion)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        marginTop: '1rem',
                      }}
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="idea-submit-wrap">
                    <button type="submit" className="idea-submit-link-btn">
                      SEND YOUR IDEA <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Right Column: Live Leadership Letter Preview */}
              <aside className="idea-letter-card" aria-label="Live leadership letter preview">
                <div className="idea-letter-card-head">
                  <span className="mono-label">Live Leadership Letter Preview</span>
                  <button type="button" className="tab-pill" onClick={handleCopyLetter}>
                    {copiedNotice ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <pre className="idea-letter-pre">{formalLetter}</pre>

                <div className="idea-letter-actions">
                  <a href={mailtoHref} className="hero-link-bold">
                    SEND VIA EMAIL <span aria-hidden="true">→</span>
                  </a>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>

      {/* Example Pop-up Card Modal */}
      <dialog
        ref={dialogRef}
        className="example-dialog"
        aria-labelledby="example-dialog-title"
        onClose={() => setActiveExample(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setActiveExample(null);
          }
        }}
      >
        {activeExample && (
          <div className="example-dialog-inner">
            <div className="example-dialog-head">
              <span id="example-dialog-title" className="mono-label">
                Example · {activeExample.pillar.toUpperCase()}
              </span>
              <button
                type="button"
                className="tab-pill"
                onClick={() => setActiveExample(null)}
              >
                Close
              </button>
            </div>

            <pre className="idea-letter-pre">{formatExampleLetter(activeExample)}</pre>
          </div>
        )}
      </dialog>

      {/* Band 3: Acid Lime — What Happens Next */}
      <section className="pillar-band-lime" aria-labelledby="what-happens-next-title">
        <div className="container">
          <h2 id="what-happens-next-title" className="pillar-section-heading">
            WHAT HAPPENS NEXT
          </h2>
          <div className="pillar-table-list">
            {nextSteps.map((step) => (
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
