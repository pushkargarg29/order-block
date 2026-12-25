import Link from 'next/link';
import LiveSetup from '@/components/LiveSetup';
import MarketGlobe from '@/components/three/MarketGlobe';
import TiltCard from '@/components/three/TiltCard';
import Icon from '@/components/Icon';
import { LivePulse, LiveLeaders } from '@/components/home/HomeLive';
import ScanProvider from '@/components/ScanSeed';
import ScrollReveal from '@/components/ScrollReveal';
import StockSearch from '@/components/StockSearch';
import { initialScan, initialTop } from '@/lib/snapshot';

const products = [
  { title: 'Liquidity Board', href: '/board', description: 'Ranked setups across NSE F&O.' },
  { title: 'Watchlist', href: '/watchlist', description: 'Keep your key stocks in view.' },
  { title: 'Order Block Charts', href: '/chart', description: 'Explore market structure in 6 timeframes.' },
  { title: 'Trade Plans', href: '/plans', description: 'Clear entries, stops and targets.' },
  { title: 'Market X-Ray', href: '/xray', description: 'Scan the full F&O universe.' },
  { title: 'Option Chain', href: '/options', description: 'All strikes and expiries with contract charts.' }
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
  ['How frequently is market data updated?', 'During market hours (09:15–15:30 IST), live prices stream for active F&O stocks, with quote polling as a fallback. Full-universe intraday scans refresh about every three minutes; daily scans refresh about every five minutes. Chart snapshots refresh about once per minute, and daily charts about every five minutes. These are cache targets, not guarantees; cold scans depend on provider response and quota. Check the data-status badge for actual freshness. Outside market hours, the latest available session is shown.'],
  ['How are entry, stop loss and TP1–TP3 set?', 'Entry is set at the order-block edge, with the stop 0.2 ATR beyond the block. TP1, TP2 and TP3 are set at a minimum of 1R, 2R and 3R, respectively, and may align with nearby liquidity, swing levels or options open-interest walls. The plan allocates 50% at TP1, 30% at TP2 and 20% at TP3, moving the stop to entry after TP1. Plans are not shown for range-bound stocks.'],
  ['What does the score mean?', 'The score ranks setups using the model output, market context and distance to the order block. Prior weights are used until a model is fitted, and neither prior nor fitted outputs guarantee calibrated probabilities or future performance.'],
  ['Which timeframes are supported?', '5-minute, 15-minute, 30-minute, 1-hour, 4-hour and daily. Each timeframe is evaluated against higher timeframes before setups are ranked.'],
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
            <span className="hero-eyebrow"><span className="live-dot" /> NSE F&amp;O <i /> MARKET INTELLIGENCE</span>
            <h1 className="hero-title">
              <span>Understand</span>
              <span className="hero-title-highlight"><span className="hl-box"><span className="grad">the market</span></span></span>
              <span>before you act.</span>
            </h1>
            <p className="lead">Explore NSE F&amp;O stocks with market structure, liquidity, derivatives context and transparent analytical plans—then verify every result with the methodology and live-data status.</p>
            <div className="hero-symbol-search">
              <span className="hero-symbol-search-label">Analyze a symbol</span>
              <StockSearch className="hero-stock-search" placeholder="Search symbol or company…" label="Analyze an NSE F&O stock" />
            </div>
            <div className="cta-row">
              <Link href="/board" className="btn btn-primary">View market leaders <Icon name="arrow-up-right" /></Link>
              <a href="/methodology" className="btn">Why these results? <Icon name="arrow-right" /></a>
            </div>
            <p className="hero-footnote">Search a stock <i /> Review the evidence <i /> Check the risk</p>
          </div>
          <TiltCard max={4}>
            <div className="card glass hero-card">
              <div className="hero-card-head">
                <span className="pill neutp">MARKET SCANNER</span>
                <div><div className="hero-card-title">Leading setup</div><div className="muted">Ranked from the latest available scan.</div></div>
              </div>
              <LiveSetup initial={top} />
              {top?.row?.symbol && <div className="hero-setup-actions">
                <Link href={`/chart/${encodeURIComponent(top.row.symbol)}?tf=15m`}>Analyze symbol</Link>
                <Link href="/plans">View plan</Link>
                <Link href="/methodology">Why ranked?</Link>
              </div>}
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
        <div style={{ textAlign: 'center', marginTop: 24 }}><Link href="/board" className="btn">See the full Liquidity Board <Icon name="arrow-right" /></Link></div>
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
        <span className="pill center-pill">Why Stoclio</span>
        <h2>Built for <span className="grad">NSE market analysis</span>, not generic market noise.</h2>
        <p className="sub">Stoclio brings structure, liquidity and context into one review workflow—while keeping model and data limitations visible.</p>
        <div className="why-grid">
          <article className="card why-card"><span>01</span><h3>One consistent review workflow</h3><p>Move from universe scan to symbol chart, active levels and trade-plan review without switching analytical frameworks.</p></article>
          <article className="card why-card"><span>02</span><h3>Context, not just a signal</h3><p>Market structure is reviewed alongside higher timeframes, open-interest build-up, options walls, index regime and availability status.</p></article>
          <article className="card why-card"><span>03</span><h3>Transparent by design</h3><p>Scores, fitted/prior model states and fixed context adjustments are separated and explainable instead of presented as certainty.</p></article>
          <article className="card why-card"><span>04</span><h3>Built for India’s active F&amp;O universe</h3><p>Timeframes, NSE sessions, derivatives context and contract terminology are designed around Indian stock-futures and options data.</p></article>
          <article className="card why-card"><span>05</span><h3>Fast access, no account gate</h3><p>Explore public market analytics, methodology and symbol workflows without an account or subscription wall.</p></article>
          <article className="card why-card"><span>06</span><h3>Evidence before conviction</h3><p>Forming, confirmed, unavailable and stale states help users distinguish a live idea from a complete and actionable review.</p></article>
        </div>
      </ScrollReveal>

      <ScrollReveal className="container section product-section">
        <h2>Explore <span className="grad">Stoclio</span></h2>
        <div className="product-grid">
          {products.map(f => (
            <Link key={f.title} href={f.href} className="card glass product-card">
              <span className="product-card-icon"><Icon name="arrow-up-right" /></span>
              <div><h3>{f.title}</h3><p>{f.description}</p></div>
            </Link>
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
            <span className="num"><Icon name="arrow-right" /></span><h3 className="grad">Read the full methodology</h3><p>Review the rules, model weights and known limitations.</p>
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
        <Link href="/board" className="btn btn-primary">Open Liquidity Board <Icon name="arrow-right" /></Link>
      </ScrollReveal>
    </ScanProvider>
  );
}
