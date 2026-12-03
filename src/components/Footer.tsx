interface FooterProps {
  onResetDemoData: () => void;
}

export function Footer({ onResetDemoData }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div style={{ maxWidth: '34rem' }}>
          <div className="brand-mark" style={{ color: '#F2F2F0', marginBottom: '0.85rem' }}>
            <span>PRESENT</span>
            <span className="brand-neq" aria-hidden="true">
              ≠
            </span>
            <span>INCLUDED</span>
          </div>
          <p style={{ color: '#C5C2BA', fontSize: '0.95rem' }}>
            Empowering individuals beyond DEI through democracy: Listen, Measure, and Dismantle.
            Built to model participation, representation, transparency, and institutional
            accountability.
          </p>
          <p className="citation-note" style={{ color: '#8C8880', marginTop: '1rem' }}>
            Data sources cited on page: EAB (2024), Gallup–Lumina (2025), Inside Higher Ed /
            Generation Lab (2025), NACE (2023 &amp; 2024), EY (2023), Deloitte (June 2024), and SHRM
            (2024).
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
          <span className="mono-label" style={{ color: '#DDF02B' }}>
            Local Prototype Controls
          </span>
          <p style={{ fontSize: '0.86rem', color: '#C5C2BA', maxWidth: '20rem' }}>
            Submissions and co-signatures persist locally in your browser&apos;s storage.
          </p>
          <button
            type="button"
            className="btn btn-outline-light"
            onClick={onResetDemoData}
          >
            Reset Demo Tracker Data
          </button>
        </div>
      </div>
    </footer>
  );
}
