import Link from 'next/link';
import LiveSetup from '@/components/LiveSetup';
import MarketGlobe from '@/components/three/MarketGlobe';
import TiltCard from '@/components/three/TiltCard';
import { LivePulse, LiveLeaders } from '@/components/home/HomeLive';
import ScanProvider from '@/components/ScanSeed';
import ScrollReveal from '@/components/ScrollReveal';
import { initialScan, initialTop } from '@/lib/snapshot';

const Check = () => <i aria-hidden="true">✓</i>;
const products = [
  { title: 'Liquidity Board', href: '/board', items: ['Ranked bullish and bearish setups, refreshed during market sessions', 'Entry, stop-loss and target levels for each valid order block', 'Range-bound securities and F&O-ban stocks are excluded from ranked lists'] },
  { title: 'Watchlist', href: '/watchlist', items: ['Save up to 30 active NSE F&O stocks in this browser', 'See live prices beside timeframe-specific market structure', 'Compare order-block distance, trade levels and market context'] },
  { title: 'Order Block Charts', href: '/chart', items: ['Order blocks, fair value gaps and liquidity sweeps', 'Options open-interest walls, max pain and support/resistance levels', '2D and interactive 3D charts across seven timeframes: 1m, 5m, 15m, 30m, 1h, 4h and 1d'] },
  { title: 'Trade Plans', href: '/plans', items: ['Entry, stop loss and TP1–TP3 for every valid setup', 'Exit rules for partial profit-taking and trailing stops', 'Filter plans by direction, score or entry status'] },
  { title: 'Market X-Ray', href: '/xray', items: ['Every active NSE stock-futures symbol in one sortable table', 'Open-interest build-up, higher-timeframe trend and index regime', 'Filter and sort the full market universe'] }
];

const pipeline = [
  ['Scan', 'Every NSE stock with an active futures contract is analyzed using recent candles and quotes; futures open interest is retrieved for the strongest candidates.'],
  ['Detect', 'Market structure (BOS / CHoCH), order blocks, fair value gaps, liquidity pools and liquidity sweeps, without look-ahead bias.'],
  ['Score', 'A walk-forward logistic model can estimate the chance that the nearest order block holds to +1R. Until fitted, Stoclio uses prior weights that are not calibrated probabilities.'],
  ['Confirm', 'Futures open-interest build-up, higher-timeframe trend, NIFTY / BANK NIFTY market regime, India VIX and options open-interest walls adjust the score.'],
  ['Plan & rank', 'Each valid setup receives an entry, stop loss and TP1–TP3. Setups with the highest scores and greatest proximity to entry rank first.']
];

const modules = [
  ['01', 'Backtested score', 'Walk-forward backtest net of 0.06% costs per side. Calibration status is shown on every page.'],
  ['02', 'Futures open-interest build-up', 'Long build-up, short build-up, short covering or long unwinding compared with the previous session.'],
  ['03', 'Higher-timeframe agreement', 'Lower-timeframe blocks are weighted by the higher-timeframe trend, with a bonus when zones overlap.'],
  ['04', 'Index and VIX regime', 'Each stock is matched to NIFTY or BANK NIFTY by correlation; VIX spikes, F&O bans and upcoming results are flagged.'],
  ['05', 'Options open-interest walls', 'Highest call and put open-interest strikes, put-call ratio and max pain are shown on charts and considered as targets.']
];

const faq = [
  ['Which stocks does Stoclio cover?', 'NSE equities with an active stock-futures contract. The list refreshes automatically from the exchange instrument list to include additions and remove expired or inactive contracts.'],
  ['How frequently is market data updated?', 'During market hours (09:15–15:30 IST), Upstox V3 streams live prices for active F&O stocks, with shared REST quote polling as a fallback. Intraday scans target a refresh about every 45 seconds and daily scans about every three minutes; chart candles refresh every five seconds for 1-minute charts, every 15 seconds for other intraday charts, and every minute for daily charts. These are polling and cache targets, not guarantees; check the data-status badge for actual freshness. Outside market hours, the latest available session is shown.'],
  ['How are entry, stop loss and TP1–TP3 set?', 'Entry is set at the order-block edge, with the stop 0.2 ATR beyond the block. TP1, TP2 and TP3 are set at a minimum of 1R, 2R and 3R, respectively, and may align with nearby liquidity, swing levels or options open-interest walls. The plan allocates 50% at TP1, 30% at TP2 and 20% at TP3, moving the stop to entry after TP1. Plans are not shown for range-bound stocks.'],
  ['What does the score mean?', 'The score ranks setups using the model output, market context and distance to the order block. Prior weights are used until a model is fitted, and neither prior nor fitted outputs guarantee calibrated probabilities or future performance.'],
  ['Which timeframes are supported?', '1-minute, 5-minute, 15-minute, 30-minute, 1-hour, 4-hour and daily. Each timeframe is evaluated against higher timeframes before setups are ranked. One-minute candles use their own market-data history and can take longer on a cold scan.'],
  ['Do I need an account?', 'No. Stoclio is free to use and does not require an account or login. It does not use tracking cookies.'],
  ['Does Stoclio provide investment advice?', 'No. Stoclio is an analytics platform, not a SEBI-registered investment adviser. Its levels and scores are algorithmic and may be inaccurate. Trading derivatives involves a substantial risk of loss.']
];

export default async function Home() {
  const [scan, top] = await Promise.all([initialScan('15m'), initialTop()]);
  return (
    <ScanProvider data={scan}>
      <div className="hero-wrap">
        <div className="hero-3d" aria-hidden="true"><div className="floor" /><div className="orb o1" /><div className="orb o2" /></div>
        <section className="container hero">
          <div className="hero-copy">
            <span className="hero-eyebrow"><span className="live-dot" /> NSE EQUITY FUTURES <i /> LIVE MARKET INTELLIGENCE</span>
            <h1 className="hero-title">
              <span>Identify</span>
              <span className="hero-title-highlight"><span className="hl-box"><span className="grad">Order Blocks</span></span></span>
              <span className="grad">&amp; Liquidity</span>
            </h1>
            <p className="lead">Structured analysis of order blocks, liquidity pools and liquidity sweeps across the active NSE F&amp;O universe, supported by open-interest data and quantitative ranking.</p>
            <div className="hero-feature-grid" aria-label="Analysis capabilities">
              <div><span>01 / STRUCTURE</span><b>Order blocks</b><small>BOS · CHoCH · fair value gaps</small></div>
              <div><span>02 / LIQUIDITY</span><b>Market context</b><small>Sweeps · open interest · regime</small></div>
              <div><span>03 / EXECUTION</span><b>Trade plans</b><small>Entry · invalidation · targets</small></div>
            </div>
            <div className="cta-row">
              <Link href="/board" className="btn btn-primary">Explore the Liquidity Board <span aria-hidden="true">↗</span></Link>
              <a href="/methodology" className="btn">Explore methodology <span aria-hidden="true">→</span></a>
            </div>
            <p className="hero-footnote">7 timeframes <i /> Active NSE F&amp;O universe <i /> No account required</p>
          </div>
          <TiltCard max={4}>
            <div className="card glass hero-card">
              <div className="hero-card-head">
                <span className="pill neutp">MARKET SCANNER</span>
                <div><div className="hero-card-title">Leading setup</div><div className="muted">The highest-ranked qualifying order block.</div></div>
              </div>
              <LiveSetup initial={top} />
            </div>
          </TiltCard>
        </section>
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingBottom: 20 }}><LivePulse /></div>
      </div>

      <ScrollReveal className="container section">
        <span className="pill center-pill"><span className="live-dot" /> Market leaders · selected timeframe</span>
        <h2>Highest-ranked <span className="grad">NSE setups</span></h2>
        <p className="sub">Ranked by quantitative score and proximity to the order block. Select any security to open its detailed analysis.</p>
        <LiveLeaders />
        <div style={{ textAlign: 'center', marginTop: 24 }}><Link href="/board" className="btn">See the full Liquidity Board →</Link></div>
      </ScrollReveal>

      <ScrollReveal className="container section">
        <span className="pill center-pill"><span className="live-dot" /> NSE market globe · live scan</span>
        <h2>One live globe. <span className="grad">The whole market.</span></h2>
        <p className="sub">Each point represents an active NSE F&amp;O stock. Latitude tracks directional score, color shows bias, and point size reflects setup strength. Rotate, filter by direction and timeframe, or open a chart.</p>
        <div className="card glass market-globe-card"><MarketGlobe /></div>
      </ScrollReveal>

      <ScrollReveal className="container section">
        <span className="pill center-pill">How it works</span>
        <h2>Every active F&amp;O stock. <span className="grad">One consistent analysis.</span></h2>
        <p className="sub">Five steps run on every scan, using the same rules you can read on the methodology page.</p>
        <ol className="pipeline">
          {pipeline.map(([t, d], i) => (
            <li key={t} className="card glass"><span className="step">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </ScrollReveal>

      <ScrollReveal className="container section">
        <div className="grid4">
          {products.map(f => (
            <TiltCard key={f.title}><Link href={f.href} className="card feat glass" style={{ display: 'block', height: '100%' }}>
              <h3 className="grad">{f.title}</h3>
              {f.items.map(i => <div key={i} className="check"><Check />{i}</div>)}
            </Link></TiltCard>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal className="container section">
        <span className="pill center-pill">Market analysis engine</span>
        <h2>Five layers of <span className="grad">confirmation</span></h2>
        <p className="sub">Order blocks are evaluated alongside complementary market, volatility and derivatives data.</p>
        <div className="grid3">
          {modules.map(([n, t, d]) => (
            <TiltCard key={n}><div className="card mod glass" style={{ height: '100%' }}><span className="num">{n}</span><h3>{t}</h3><p>{d}</p></div></TiltCard>
          ))}
          <a href="/methodology" className="card mod glass mod-link">
            <span className="num">→</span><h3 className="grad">Read the full methodology</h3><p>Review the rules, model weights and known limitations.</p>
          </a>
        </div>
      </ScrollReveal>

      <ScrollReveal className="container section">
        <div className="vs">
          <div className="card" style={{ padding: 'var(--card-padding)' }}>
            <h3 className="vs-title dim">Without Stoclio</h3>
            {['Entries placed into institutional supply', 'No view of resting liquidity', 'Capital tied up in range-bound stocks'].map(t => <div key={t} className="xrow muted"><span className="x">✕</span>{t}</div>)}
          </div>
          <div className="vs-badge">Comparison</div>
          <div className="card with" style={{ padding: 'var(--card-padding)' }}>
            <h3 className="vs-title">With <span className="grad">Stoclio</span></h3>
            {['Entries aligned with institutional order blocks', 'Liquidity levels mapped on every chart', 'Only high-conviction setups, ranked'].map(t => <div key={t} className="xrow"><span className="v">✓</span>{t}</div>)}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="container section">
        <h2>Questions, <span className="grad">answered</span></h2>
        <div className="faq">
          {faq.map(([q, a]) => (
            <details key={q} className="card glass"><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal className="container section" style={{ textAlign: 'center' }}>
        <h2>Review the highest-ranked <span className="grad">NSE setups</span></h2>
        <p className="sub">NSE market data, documented methodology and no registration requirement.</p>
        <Link href="/board" className="btn btn-primary">Open Liquidity Board →</Link>
      </ScrollReveal>
    </ScanProvider>
  );
}
