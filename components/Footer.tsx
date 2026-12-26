import Link from 'next/link';
import FooterClock from './FooterClock';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <section className="footer-brand" aria-label="About Stoclio">
            <Link href="/" className="footer-logo" aria-label="Stoclio home">
              <span className="logo-wordmark"><span className="logo-wordmark-main">Stoc</span><span className="logo-wordmark-accent">lio</span></span>
            </Link>
            <p>
              A structured market-analysis workspace for NSE F&amp;O stocks, designed to review market structure, liquidity, derivatives context and analytical plans.
            </p>
          </section>
          <nav className="footer-column" aria-label="Platform pages">
            <h4>Platform</h4>
            <Link href="/board">Liquidity Board</Link>
            <Link href="/chart">Order Block Charts</Link>
            <Link href="/plans">Trade Plans</Link>
            <Link href="/xray">Market X-Ray</Link>
          </nav>
          <nav className="footer-column" aria-label="Legal and resources">
            <h4>Resources</h4>
            <Link href="/disclaimer">Disclaimer &amp; Risk</Link>
            <Link href="/methodology">Data &amp; methodology</Link>
          </nav>
        </div>
        <div className="foot-bottom">
          <div className="footer-health-row">
            <p>© {new Date().getFullYear()} Stoclio.</p>
            <div className="footer-health-status">
              <FooterClock />
            </div>
          </div>
          <p className="footer-risk-note">
            Stoclio is not a SEBI-registered investment adviser or research analyst. Data and analytical outputs may be delayed, incomplete or unavailable. Nothing on this platform is investment advice or an order. Trading derivatives involves substantial risk.
          </p>
        </div>
      </div>
    </footer>
  );
}
