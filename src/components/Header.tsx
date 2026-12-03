export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark" aria-label="Present is not equal to Included, home">
          <span>PRESENT</span>
          <span className="brand-neq" aria-hidden="true">
            ≠
          </span>
          <span>INCLUDED</span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#why-this-matters">Statistics</a>
          <a href="#framework">Framework</a>
          <a href="#submit-proposal">Submit</a>
          <a href="#public-tracker" className="header-cta">
            Public Tracker
          </a>
        </nav>
      </div>
    </header>
  );
}
