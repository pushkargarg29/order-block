import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="foot-grid">
          <div>
            <div className="logo" style={{ marginBottom: 14 }}><Logo /> <span className="logo-wordmark"><span className="logo-wordmark-main">Stoc</span><span className="logo-wordmark-accent">lio</span></span></div>
            <p className="muted" style={{ maxWidth: 420, lineHeight: 1.6 }}>
              Market-structure, order-block and liquidity analytics for active NSE stock-futures contracts. Available without registration.
            </p>
          </div>
          <div>
            <h4>Platform</h4>
            <Link href="/board">Liquidity Board</Link>
            <Link href="/watchlist">Watchlist</Link>
            <Link href="/plans">Trade Plans</Link>
            <Link href="/options">Option Chain</Link>
            <Link href="/chart">Order Block Charts</Link>
            <Link href="/xray">Market X-Ray</Link>
          </div>
          <div>
            <h4>Resources</h4>
            <a href="/methodology">Methodology</a>
            <Link href="/disclaimer">Disclaimer &amp; Risk</Link>
          </div>
        </div>
        <div className="foot-bottom">
          © {new Date().getFullYear()} Stoclio.
          <br />
          NSE market data. Stoclio is an analytics platform and is not a SEBI-registered investment adviser. Nothing on this site is investment advice. Trading in derivatives involves substantial risk of loss.
        </div>
      </div>
    </footer>
  );
}
