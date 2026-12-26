'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Analysis, Candle, Timeframe, Context, RegimeInfo } from '@/lib/types';
import CandleChart from '@/components/CandleChart';
import Chart3D from '@/components/three/Chart3D';
import TfSwitch from '@/components/TfSwitch';
import LiveBadge from '@/components/LiveBadge';
import { f2, pct } from '@/components/fmt';
import { isMarketOpen, fmtIST } from '@/lib/time';
import { cachedChart, prefetchChart, rememberChart } from '@/components/chartCache';
import { ScoreBreakdown, OiPanel, HtfPanel, RegimePanel, WallsPanel, CtxChips, RegimeBar, ModelBadge } from '@/components/Context';
import BacktestPanel from '@/components/BacktestPanel';
import { useTimeframe } from '@/components/TimeframeProvider';
import { planReadiness, planStatusMessage } from '@/lib/plan-status';
import { applyLiveCandle } from '@/lib/upstox-feed';
import { useLiveQuotes } from '@/components/useScan';
import { useMarketFeedStatus } from '@/components/marketFeedStore';
import { chartRefreshMs } from '@/lib/refresh-policy';
import { calculateTechnicalIndicators, isStrategyId, latestStrategySignal, STRATEGIES, STRATEGY_LABELS, strategyAvailable, type StrategyId } from '@/lib/technical';

type Resp = { symbol: string; name: string; lot: number; tf: Timeframe; candles: Candle[]; analysis: Analysis | null; ctx: Context | null; regime: RegimeInfo | null;
  model: { fitted: boolean; trainedAt: string | null }; quote: { ltp: number; changePct: number; receivedAt: number } | null; at: number };

const TRADING_STYLE_INDICATORS = {
  Scalping: ['VWAP', 'EMA 9 / 21', 'RSI 14', 'Stochastic RSI', 'MACD', 'Bollinger Bands', 'Supertrend', 'ATR', 'Opening Range', 'Volume'],
  Intraday: ['VWAP', 'EMA 20 / 50', 'RSI 14', 'MACD', 'Bollinger Bands', 'ATR', 'Supertrend', 'Stochastic', 'CCI', 'ADX'],
  Swing: ['SMA 50 / 200', 'EMA 20 / 50', 'RSI 14', 'MACD', 'Bollinger Bands', 'ATR', 'ADX', 'Stochastic RSI', 'Parabolic SAR', 'On-Balance Volume']
} as const;
type TradingStyle = keyof typeof TRADING_STYLE_INDICATORS;
const CHART_READY_INDICATORS = new Set(['VWAP', 'EMA 20 / 50', 'RSI 14', 'Stochastic RSI', 'MACD', 'Bollinger Bands', 'Supertrend', 'ATR', 'Volume']);

const indicatorOption: Record<string, 'vwap' | 'ema' | 'rsi' | 'stochasticRsi' | 'macd' | 'bollinger' | 'supertrend' | 'atr' | 'volume'> = {
  'VWAP': 'vwap',
  'EMA 20 / 50': 'ema',
  'RSI 14': 'rsi',
  'Stochastic RSI': 'stochasticRsi',
  'MACD': 'macd',
  'Bollinger Bands': 'bollinger',
  'Supertrend': 'supertrend',
  'ATR': 'atr',
  'Volume': 'volume'
};

export default function ChartClient({ symbol, initialTf, syncTimeframe, initial = null }: { symbol: string; initialTf: Timeframe; syncTimeframe: boolean; initial?: Resp | null }) {
  const [selectedTf, setTf, hydrated] = useTimeframe();
  const tf = hydrated ? selectedTf : initialTf;
  const [d, setD] = useState<Resp | null>(initial);
  const [err, setErr] = useState<string | null>(null);
  const [opt, setOpt] = useState({ fvg: true, ema: true, plan: true, walls: true, vwap: false, bollinger: false, supertrend: false, rsi: false, stochasticRsi: false, macd: false, atr: false, volume: false });
  const [selectedStrategy, setSelectedStrategy] = useState<StrategyId>('order-block');
  const [tradingStyle, setTradingStyle] = useState<TradingStyle>('Intraday');
  const [selectedIndicator, setSelectedIndicator] = useState<string>(TRADING_STYLE_INDICATORS.Intraday[0]);
  const [view3d, setView3d] = useState(false);
  const router = useRouter();
  const liveQuotes = useLiveQuotes([symbol]);
  const live = liveQuotes[symbol];
  const feedStatus = useMarketFeedStatus();
  const liveIsFresh = !!live && Date.now() - live.receivedAt < 60000;
  const chartCandles = useMemo(() => {
    if (!d || d.tf === '1d' || !liveIsFresh || !live) return d?.candles ?? [];
    return applyLiveCandle(d.candles, d.tf, { ltp: live.ltp, at: live.tradeAt ?? live.receivedAt });
  }, [d, live, liveIsFresh]);
  const currentQuote = liveIsFresh ? live : d?.quote;
  const strategy = strategyAvailable(selectedStrategy, tf) ? selectedStrategy : 'order-block';
  const technical = useMemo(() => calculateTechnicalIndicators(chartCandles), [chartCandles]);
  const latestIndex = chartCandles.length - 1;
  const strategySignal = useMemo(
    () => strategy === 'order-block' ? null : latestStrategySignal(chartCandles, tf, strategy),
    [chartCandles, strategy, tf]
  );
  const valueAt = (values: (number | null)[]) => {
    const value = values[latestIndex];
    return value == null || !Number.isFinite(value) ? '—' : f2(value);
  };

  useEffect(() => {
    const option = indicatorOption[selectedIndicator];
    if (!option) return;
    setOpt(current => ({ ...current, [option]: true }));
  }, [selectedIndicator]);

  useEffect(() => { if (syncTimeframe) setTf(initialTf); }, [initialTf, syncTimeframe, setTf]);

  useEffect(() => {
    if (!hydrated) return;
    let stop = false;
    const show = (j: Resp) => { if (!stop) { setD(j); setErr(null); rememberChart(symbol, tf, j, j.at); } };
    const load = async (preferCache: boolean) => {
      try {
        const hit = preferCache ? cachedChart<Resp>(symbol, tf) : null;
        const payload = await (preferCache && hit ? hit : prefetchChart(symbol, tf, !preferCache).then(x => x as Resp));
        if (payload.tf !== tf || payload.symbol !== symbol) throw new Error('Chart response did not match the selected symbol and timeframe.');
        show(payload);
      } catch (e) { if (!stop) setErr((e as Error).message); }
    };
    const fromServer = initial && initial.symbol === symbol && initial.tf === tf;
    if (fromServer) show(initial);
    if (!fromServer) {
      const hit = cachedChart<Resp>(symbol, tf, 120000);
      if (!hit) setD(prev => (prev && prev.symbol === symbol ? prev : null)); // keep the old chart visible while switching timeframe
    }
    // Refresh server-seeded payloads too; provider/fallback snapshots can change.
    // Use the network for seeded payloads so stale seed context cannot suppress
    // the browser/session refresh.
    load(!fromServer);
    const id = setInterval(() => { if (isMarketOpen() && document.visibilityState === 'visible') load(false); }, chartRefreshMs(tf));
    return () => { stop = true; clearInterval(id); };
  }, [symbol, tf, hydrated]); // eslint-disable-line react-hooks/exhaustive-deps

  const a = d?.analysis ?? null;
  const biasPill = a ? (a.bias === 'bullish' ? 'bullp' : a.bias === 'bearish' ? 'bearp' : 'neutp') : 'neutp';
  const planState = a?.plan ? planReadiness(a.plan, currentQuote?.ltp ?? a.last) : null;
  const entryStatus = a?.plan ? planStatusMessage(a.plan, currentQuote?.ltp ?? a.last) : '';

  return (
    <div className="container">
      <div className="page-head">
        <div className="symbol-header">
          <div className="symbol-title-row">
            <h1>{symbol}</h1>
            {currentQuote && <span className="symbol-ltp mono">{f2(currentQuote.ltp)} <small className={currentQuote.changePct >= 0 ? 'bull' : 'bear'}>{pct(currentQuote.changePct)}</small></span>}
            {a && <span className={`pill symbol-bias ${biasPill}`}>{a.bias.toUpperCase()} · Score {a.score}</span>}
            {d && <ModelBadge fitted={d.model.fitted} trainedAt={d.model.trainedAt} />}
          </div>
          <p className="symbol-meta muted">{d?.name ?? 'Order-block chart'}{d?.lot ? ` · Lot ${d.lot}` : ''}</p>
          {d?.ctx && <div className="symbol-context"><CtxChips c={d.ctx} max={8} /></div>}
        </div>
        <div className="symbol-toolbar">
          <TfSwitch value={tf} onIntent={t => { if (t !== tf) prefetchChart(symbol, t).catch(() => {}); }} onChange={t => { setTf(t); router.replace(`/chart/${encodeURIComponent(symbol)}?tf=${t}`, { scroll: false }); }} />
        </div>
      </div>

      {err && <div className="notice err" style={{ marginBottom: 16 }}>⚠ {err}{d ? ' Showing the last available chart data.' : ''}</div>}
      <RegimeBar r={d?.regime ?? null} />
      {d?.ctx?.flags.ban && <div className="notice err" style={{ marginBottom: 16 }}>⚠ {symbol} is in the F&amp;O ban period — no fresh derivative positions allowed.</div>}

      <div className="card trading-toolbox">
        <div className="trading-toolbox-head">
          <div>
            <h3>Trading style & indicators</h3>
            <p className="muted">Choose a style and indicator, then verify whether it is chart-ready.</p>
          </div>
          <label>Trading style
            <select value={tradingStyle} onChange={e => {
              const style = e.target.value as TradingStyle;
              setTradingStyle(style);
              setSelectedIndicator(TRADING_STYLE_INDICATORS[style][0]);
            }} aria-label="Trading style">
              {Object.keys(TRADING_STYLE_INDICATORS).map(style => <option key={style}>{style}</option>)}
            </select>
          </label>
        </div>
        <div className="indicator-catalog" aria-label={`${tradingStyle} indicator choices`}>
          {TRADING_STYLE_INDICATORS[tradingStyle].map(indicator => (
            <button type="button" key={indicator} className={selectedIndicator === indicator ? 'on' : ''} onClick={() => setSelectedIndicator(indicator)}>
              <span>{indicator}</span>
              <small>{CHART_READY_INDICATORS.has(indicator) ? 'Chart-ready' : 'Values/catalog only'}</small>
            </button>
          ))}
        </div>
        <p className="indicator-selection">
          <b>{selectedIndicator}</b>
          {CHART_READY_INDICATORS.has(selectedIndicator)
            ? ' is available in the chart controls or quantitative-indicator values. Enable the matching overlay/pane before interpreting it.'
            : ' is catalogued for this style but is not yet fully plotted. Do not treat a catalog entry as an active chart signal.'}
        </p>
      </div>

      <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
        <div className="chart-controls">
          <LiveBadge at={currentQuote ? currentQuote.receivedAt ?? d?.at : null} coverage={d ? (currentQuote ? 1 : 0) : undefined} coverageScope="this symbol" sampleLabel="Quote sampled" />
          <span className="dim" title="Live market-price stream">{feedStatus === 'connected' ? 'WebSocket live' : feedStatus === 'connecting' ? 'Connecting live feed…' : feedStatus === 'reconnecting' ? 'Reconnecting live feed…' : 'Live stream off-hours'}</span>
          <div className="seg" role="tablist" aria-label="Chart view">
            <button type="button" className={!view3d ? 'on' : ''} onClick={() => setView3d(false)} aria-selected={!view3d} role="tab">2D</button>
            <button type="button" className={view3d ? 'on' : ''} onClick={() => setView3d(true)} aria-selected={view3d} role="tab">3D</button>
          </div>
          <span style={{ flex: 1 }} />
          {!view3d && <>
            {(['fvg', 'ema', 'plan', 'walls', 'vwap', 'bollinger', 'supertrend', 'rsi', 'stochasticRsi', 'macd', 'atr', 'volume'] as const).map(k => (
              <label key={k} className="muted" style={{ fontSize: 13, display: 'flex', gap: 6, alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={k === 'vwap' ? opt.vwap && strategyAvailable('vwap-pullback', tf) : opt[k]} disabled={k === 'vwap' && !strategyAvailable('vwap-pullback', tf)} onChange={e => setOpt(o => ({ ...o, [k]: e.target.checked }))} />
                {k === 'fvg' ? 'Fair value gaps' : k === 'ema' ? 'EMA 20/50' : k === 'plan' ? 'Trade plan' : k === 'walls' ? 'Option OI walls' : k === 'vwap' ? 'Session VWAP (5m–30m)' : k === 'bollinger' ? 'Bollinger Bands' : k === 'supertrend' ? 'Supertrend' : k === 'rsi' ? 'RSI 14 pane' : k === 'stochasticRsi' ? 'Stochastic RSI' : k === 'macd' ? 'MACD pane' : k === 'atr' ? 'ATR 14' : k === 'volume' ? 'Volume' : k}
              </label>
            ))}
          </>}
        </div>
        {d && view3d ? <Chart3D candles={chartCandles} a={a} walls={opt.walls ? d.ctx?.walls ?? null : null} /> : d ? <CandleChart candles={chartCandles} a={a} showFvg={opt.fvg} showEma={opt.ema} showPlan={opt.plan} showVwap={opt.vwap && strategyAvailable('vwap-pullback', d.tf)} showBollinger={opt.bollinger} showSupertrend={opt.supertrend} showRsi={opt.rsi} showStochasticRsi={opt.stochasticRsi} showAtr={opt.atr} showVolume={opt.volume} showMacd={opt.macd} signal={strategySignal} rangeKey={d.tf} daily={d.tf === '1d'} walls={d.ctx?.walls ?? null} showWalls={opt.walls} /> : <div className="skeleton chart-skel" style={{ borderRadius: 0 }} />}
        {view3d && <p className="dim" style={{ padding: '8px 16px', margin: 0, fontSize: 12 }}>3D view focuses on candles, volume and market structure. Switch to 2D for indicator overlays and strategy markers.</p>}
        <div className="legend">
          <span><i style={{ background: 'rgba(52,211,153,.35)', border: '1px solid #34d399' }} />Bullish order block</span>
          <span><i style={{ background: 'rgba(248,113,113,.35)', border: '1px solid #f87171' }} />Bearish order block</span>
          {!view3d && opt.ema && <><span><i style={{ background: '#d4d4d8' }} />EMA 20</span><span><i style={{ background: '#a78bfa' }} />EMA 50</span></>}
          <span><i style={{ background: '#fbbf24' }} />Liquidity level or sweep</span>
          <span><i style={{ background: 'rgba(52,211,153,.22)' }} />Bullish fair value gap</span>
          <span><i style={{ background: 'rgba(251,146,60,.22)' }} />Bearish fair value gap</span>
          <span><i style={{ background: '#f87171' }} />Call open-interest wall</span><span><i style={{ background: '#34d399' }} />Put open-interest wall</span><span><i style={{ background: '#a78bfa' }} />Maximum pain</span>
          {!view3d && opt.vwap && strategyAvailable('vwap-pullback', tf) && <span><i style={{ background: '#fbbf24' }} />Session VWAP</span>}
          {!view3d && opt.bollinger && <span><i style={{ background: '#60a5fa' }} />Bollinger Bands (20, 2)</span>}
          {!view3d && opt.supertrend && <span><i style={{ background: '#fb923c' }} />Supertrend (10, 3)</span>}
          {!view3d && opt.rsi && <span><i style={{ background: '#38bdf8' }} />RSI 14 pane · 30/70 levels</span>}
          {!view3d && opt.macd && <span><i style={{ background: '#a78bfa' }} />MACD 12/26/9 pane</span>}
          {!view3d && strategySignal && <span><i style={{ background: strategySignal.direction === 'long' ? '#34d399' : '#f87171' }} />Latest strategy signal</span>}
          <span className="dim">Scroll to zoom · drag to pan · double-click to reset</span>
        </div>
      </div>

      {d && <div className="card" style={{ padding: 'var(--card-padding)', marginTop: 20 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 10 }}>
          <h3>Strategy signal</h3>
          <span style={{ flex: 1 }} />
          <label className="muted" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            Strategy
            <select value={strategy} onChange={event => {
              if (isStrategyId(event.target.value)) setSelectedStrategy(event.target.value);
            }} aria-label="Chart strategy">
              {STRATEGIES.map(id => <option key={id} value={id} disabled={!strategyAvailable(id, tf)}>{STRATEGY_LABELS[id]}{!strategyAvailable(id, tf) ? ' — unavailable on this timeframe' : ''}</option>)}
            </select>
          </label>
        </div>
        {strategy === 'order-block'
          ? <p className="muted">{a?.plan ? `${a.plan.side === 'bull' ? 'Bullish' : 'Bearish'} order-block plan · ${a.plan.validity}` : 'No active order-block trade plan for the latest chart data.'} This is an algorithmic setup, not an order or recommendation.</p>
          : strategySignal
            ? <div>
              <p className={strategySignal.direction === 'long' ? 'bull' : 'bear'} style={{ fontWeight: 700 }}>
                {strategySignal.direction.toUpperCase()} · {strategySignal.status === 'forming' ? 'FORMING — unconfirmed' : 'CONFIRMED ON LATEST CANDLE'}
              </p>
              <p className="muted" style={{ marginTop: 6 }}>{strategySignal.reason}</p>
              <div className="kv" style={{ marginTop: 10 }}>
                <div><small>Signal close</small><b>{f2(strategySignal.entry)}</b></div>
                <div><small>Indicative stop (1.5 ATR)</small><b className="bear">{f2(strategySignal.stop)}</b></div>
                <div><small>Indicative target (2R)</small><b className="bull">{f2(strategySignal.target)}</b></div>
              </div>
              <p className="dim" style={{ fontSize: 12, marginTop: 8 }}>Rule-based technical signal only. Forming signals can disappear before candle close; this is not a prediction or trade recommendation.</p>
            </div>
            : <p className="muted">No new {STRATEGY_LABELS[strategy].toLowerCase()} signal on the latest candle.</p>}
      </div>}

      {a && (
        <div className="grid3" style={{ marginTop: 20 }}>
          <div className="card" style={{ padding: 'var(--card-padding)' }}>
            <h3 style={{ marginBottom: 14 }}>Key levels</h3>
            <div className="kv">
              <div><small>Resistance</small><b>{f2(a.resistance)}</b></div>
              <div><small>Support</small><b>{f2(a.support)}</b></div>
              <div><small>Liquidity</small><b className="gold">{f2(a.liquidityLevel)}</b></div>
              <div><small>Active order block</small><b>{a.activeZone ? `${f2(a.activeZone.bottom)}–${f2(a.activeZone.top)}` : '—'}</b></div>
            </div>
          </div>
          <div className="card" style={{ padding: 'var(--card-padding)' }}>
            <div className="plan-card-heading">
              <h3>Trade plan</h3>
              {a.plan && <span className={`pill pill-sm plan-lifecycle ${planState}`}>{planState === 'entry-level-reached' ? 'At entry' : planState === 'invalidation-breached' ? 'Invalidated' : planState === 'stop-breached' ? 'Stop breached' : 'Awaiting entry'}</span>}
            </div>
            {a.plan ? <>
              <div className="kv">
                <div><small>{a.plan.side === 'bull' ? 'Long entry' : 'Short entry'}</small><b className="grad">{f2(a.plan.entry)}</b></div>
                <div><small>Stop loss</small><b className="bear">{f2(a.plan.sl)}</b></div>
                <div><small>Risk per trade</small><b>{a.plan.riskPct.toFixed(2)}%</b></div>
                <div><small>Entry status</small><b style={{ color: planState === 'entry-level-reached' ? 'var(--sky)' : planState === 'stop-breached' || planState === 'invalidation-breached' ? 'var(--bear)' : undefined }}>{entryStatus}</b></div>
              </div>
              <div className="tp-grid">{a.plan.tps.map((t, i) => <div key={i}><small>Take profit {i + 1} (TP{i + 1})</small><b>{f2(t.price)}</b><span>{t.r.toFixed(2)}R · {t.source}</span></div>)}</div>
              <ol className="exit-rules">{a.plan.exitRules.map(x => <li key={x}>{x}</li>)}</ol>
              <p className="dim" style={{ fontSize: 12, marginTop: 8 }}>Entry status compares the latest quote with the planned level; it does not confirm an order fill.</p>
              <p className="dim" style={{ fontSize: 12, marginTop: 8 }}>{a.plan.validity}. Algorithmic plan, not a recommendation.</p>
            </> : <p className="muted">No trade plan: price is range-bound with low directional conviction.</p>}
          </div>
          <div className="card" style={{ padding: 'var(--card-padding)' }}>
            <h3 style={{ marginBottom: 14 }}>Quantitative indicators</h3>
            <div className="kv">
              <div><small>Bias score</small><b>{a.biasScore.toFixed(2)}</b></div>
              <div><small>Efficiency</small><b>{a.er.toFixed(2)}</b></div>
              <div><small>RSI 14</small><b>{valueAt(technical.rsi)}</b></div>
              <div><small>Stochastic RSI 14 (14, 3)</small><b>{technical.stochasticRsi.k[latestIndex] == null ? '—' : technical.stochasticRsi.k[latestIndex]!.toFixed(2)} / {technical.stochasticRsi.d[latestIndex] == null ? '—' : technical.stochasticRsi.d[latestIndex]!.toFixed(2)} (K/D)</b></div>
              <div><small>Relative volume</small><b>{a.rvol.toFixed(2)}×</b></div>
              <div><small>Average true range (14)</small><b>{valueAt(technical.atr)}</b></div>
              <div><small>Session VWAP</small><b>{strategyAvailable('vwap-pullback', tf) ? valueAt(technical.vwap) : '— (5m–30m only)'}</b></div>
              <div><small>EMA 20 / 50</small><b>{valueAt(technical.ema20)} / {valueAt(technical.ema50)}</b></div>
              <div><small>Bollinger lower / upper (20, 2)</small><b>{valueAt(technical.bollinger.lower)} / {valueAt(technical.bollinger.upper)}</b></div>
              <div><small>Supertrend (10, 3)</small><b>{valueAt(technical.supertrend.value)} · {technical.supertrend.direction[latestIndex] === 1 ? 'Bullish' : technical.supertrend.direction[latestIndex] === -1 ? 'Bearish' : '—'}</b></div>
              <div><small>MACD / signal / histogram (12, 26, 9)</small><b>{valueAt(technical.macd.value)} / {valueAt(technical.macd.signal)} / {valueAt(technical.macd.histogram)}</b></div>
            </div>
          </div>
        </div>
      )}
      {a && (
        <div className="grid2" style={{ marginTop: 20 }}>
          <div className="card" style={{ padding: 'var(--card-padding)' }}><h3 style={{ marginBottom: 14 }}>Score breakdown</h3><ScoreBreakdown p={a.pModel} score={a.score} ctx={d?.ctx ?? null} fitted={!!d?.model.fitted} /></div>
          <div className="card" style={{ padding: 'var(--card-padding)' }}><h3 style={{ marginBottom: 14 }}>Futures open-interest build-up</h3><OiPanel c={d?.ctx ?? null} /></div>
          <div className="card" style={{ padding: 'var(--card-padding)' }}><h3 style={{ marginBottom: 14 }}>Higher-timeframe agreement</h3><HtfPanel c={d?.ctx ?? null} /></div>
          <div className="card" style={{ padding: 'var(--card-padding)' }}><h3 style={{ marginBottom: 14 }}>Index and India VIX regime</h3><RegimePanel c={d?.ctx ?? null} /></div>
          <div className="card options-walls-card" style={{ padding: 'var(--card-padding)', gridColumn: '1/-1' }}>
            <div className="options-walls-heading">
              <h3>Options-chain open-interest walls</h3>
              <Link className="btn options-full-chain-link" href={`/options?symbol=${encodeURIComponent(symbol)}`}>All expiries &amp; strikes</Link>
            </div>
            <WallsPanel c={d?.ctx ?? null} />
          </div>
        </div>
      )}
      <BacktestPanel symbol={symbol} tf={tf} strategy={strategy} onStrategyChange={setSelectedStrategy} />
      {a && a.events.length > 0 && (
        <div className="card" style={{ padding: 'var(--card-padding)', marginTop: 20 }}>
          <h3 style={{ marginBottom: 12 }}>Market-structure event log</h3>
          <div className="tbl-wrap" style={{ maxHeight: 300 }}>
            <table className="tbl"><thead><tr><th>Time (IST)</th><th>Event</th><th>Direction</th><th>Level</th></tr></thead>
              <tbody>{[...a.events].reverse().map(e => <tr key={e.t + e.kind + e.dir}><td className="mono">{fmtIST(e.t, true)}</td><td>{e.kind}</td><td className={e.dir === 'bull' ? 'bull' : 'bear'}>{e.dir === 'bull' ? 'Bullish' : 'Bearish'}</td><td className="mono">{f2(e.level)}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
