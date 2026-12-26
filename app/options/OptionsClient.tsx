'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import CandleChart from '@/components/CandleChart';
import LiveBadge from '@/components/LiveBadge';
import TfSwitch from '@/components/TfSwitch';
import { f2 } from '@/components/fmt';
import { applyLiveCandle } from '@/lib/upstox-feed';
import { fmtIST, isMarketOpen } from '@/lib/time';
import type { OptionChainRow, OptionChainMetrics, OptionRight, OptionSideQuote } from '@/lib/options';
import type { Candle, Timeframe } from '@/lib/types';

type Stock = { symbol: string; name: string };
type Snapshot = {
  symbol: string;
  name: string;
  expiry: string;
  expiries: string[];
  lotSize: number;
  spot: number | null;
  rows: OptionChainRow[];
  metrics: OptionChainMetrics;
  marketOpen: boolean;
  at: number;
};
type ChartSelection = { strike: number; right: OptionRight };
type OptionChart = {
  symbol: string;
  expiry: string;
  strike: number;
  right: OptionRight;
  timeframe: Timeframe;
  candles: Candle[];
  at: number;
};

const price = (value: number | null | undefined) => value == null ? '—' : f2(value);
const quantity = (value: number | null | undefined) => value == null ? '—' : Math.round(value).toLocaleString('en-IN');
const iv = (value: number | null | undefined) => value == null ? '—' : `${value.toFixed(2)}%`;

function shownPremium(side: OptionSideQuote | null, marketOpen: boolean): number | null {
  if (!side) return null;
  if (marketOpen) return side.ltp != null && side.ltp > 0 ? side.ltp : null;
  const last = side.close != null && side.close > 0 ? side.close : side.ltp;
  return last != null && last > 0 ? last : null;
}

function oiChange(side: OptionSideQuote | null): number | null {
  if (side?.oi == null || side.previousOi == null) return null;
  return side.oi - side.previousOi;
}

function OptionChartButton({ symbol, expiry, strike, right, onClick, active = false }: {
  symbol: string; expiry: string; strike: number; right: OptionRight; onClick: (selection: ChartSelection) => void; active?: boolean;
}) {
  return <button type="button" className={`option-chart-button${active ? ' active' : ''}`} onClick={() => onClick({ strike, right })}
    aria-label={`${active ? 'Showing' : 'Show'} chart for ${symbol} ${expiry} ${strike} ${right}`}>
    {active ? 'Chart selected' : 'Chart'}
  </button>;
}

export default function OptionsClient({ initialSymbol = 'RELIANCE' }: { initialSymbol?: string }) {
  const [universe, setUniverse] = useState<Stock[]>([]);
  const [universeError, setUniverseError] = useState('');
  const [input, setInput] = useState(initialSymbol);
  const [symbol, setSymbol] = useState(initialSymbol);
  const [expiry, setExpiry] = useState('');
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [strikeFilter, setStrikeFilter] = useState('');
  const [selection, setSelection] = useState<ChartSelection | null>(null);
  const [chartTf, setChartTf] = useState<Timeframe>('5m');
  const [optionChart, setOptionChart] = useState<OptionChart | null>(null);
  const [chartLoading, setChartLoading] = useState(false);
  const [chartError, setChartError] = useState('');
  const chartRef = useRef<HTMLDivElement>(null);
  const active = snapshot?.symbol === symbol && (!expiry || snapshot.expiry === expiry) ? snapshot : null;
  const selectedExpiry = expiry || active?.expiry || '';

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/universe', { cache: 'no-store', signal: controller.signal })
      .then(async response => {
        const result = await response.json() as { symbols?: Stock[]; error?: string };
        if (!response.ok) throw new Error(result.error || 'The F&O stock directory could not be loaded.');
        if (!Array.isArray(result.symbols)) throw new Error('The F&O stock directory response was invalid.');
        setUniverse(result.symbols);
        setUniverseError('');
      })
      .catch(cause => {
        if (cause instanceof DOMException && cause.name === 'AbortError') return;
        setUniverseError(cause instanceof Error ? cause.message : 'The F&O stock directory could not be loaded.');
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    let disposed = false;
    let pending = false;
    let firstRequest = true;
    let lastRequest = 0;
    let controller: AbortController | null = null;

    const load = async () => {
      if (pending) return;
      pending = true;
      lastRequest = Date.now();
      controller = new AbortController();
      try {
        const params = new URLSearchParams({ symbol });
        if (expiry) params.set('expiry', expiry);
        const response = await fetch(`/api/options?${params}`, { cache: 'no-store', signal: controller.signal });
        const result = await response.json() as Snapshot & { error?: string };
        if (!response.ok) throw new Error(result.error || 'The option chain could not be loaded.');
        if (!disposed) {
          setSnapshot(result);
          setError('');
        }
      } catch (cause) {
        if (cause instanceof DOMException && cause.name === 'AbortError') return;
        if (!disposed) setError(cause instanceof Error ? cause.message : 'The option chain could not be loaded.');
      } finally {
        pending = false;
        if (firstRequest) {
          firstRequest = false;
          if (!disposed) setLoading(false);
        }
      }
    };

    setLoading(true);
    setError('');
    void load();
    const timer = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const minimumRefresh = isMarketOpen() ? 10_000 : 60_000;
      if (Date.now() - lastRequest >= minimumRefresh) void load();
    }, 5000);
    return () => {
      disposed = true;
      clearInterval(timer);
      controller?.abort();
    };
  }, [symbol, expiry]);

  useEffect(() => {
    if (!selection || !selectedExpiry) {
      setOptionChart(null);
      setChartError('');
      setChartLoading(false);
      return;
    }

    const controller = new AbortController();
    let disposed = false;
    const loadChart = async () => {
      setChartLoading(true);
      setChartError('');
      try {
        const params = new URLSearchParams({
          symbol, expiry: selectedExpiry, strike: String(selection.strike), right: selection.right, tf: chartTf
        });
        const response = await fetch(`/api/options/chart?${params}`, { cache: 'no-store', signal: controller.signal });
        const result = await response.json() as OptionChart & { error?: string };
        if (!response.ok) throw new Error(result.error || 'The option contract chart could not be loaded.');
        if (!disposed) setOptionChart(result);
      } catch (cause) {
        if (cause instanceof DOMException && cause.name === 'AbortError') return;
        if (!disposed) {
          setOptionChart(null);
          setChartError(cause instanceof Error ? cause.message : 'The option contract chart could not be loaded.');
        }
      } finally {
        if (!disposed) setChartLoading(false);
      }
    };
    void loadChart();
    return () => {
      disposed = true;
      controller.abort();
    };
  }, [chartTf, selectedExpiry, selection, symbol]);

  const visibleRows = useMemo(() => {
    if (!active || !strikeFilter) return active?.rows ?? [];
    const query = Number(strikeFilter);
    return Number.isFinite(query) ? active.rows.filter(row => String(row.strike).includes(strikeFilter) || row.strike === query) : active.rows;
  }, [active, strikeFilter]);

  const selectedSide = selection
    ? active?.rows.find(row => row.strike === selection.strike)?.[selection.right === 'CE' ? 'call' : 'put'] ?? null
    : null;
  const chartCandles = useMemo(() => {
    const candles = optionChart?.candles ?? [];
    const ltp = selectedSide?.ltp;
    if (!active?.marketOpen || chartTf === '1d' || ltp == null || ltp <= 0) return candles;
    return applyLiveCandle(candles, chartTf, { ltp, at: active.at });
  }, [active?.at, active?.marketOpen, chartTf, optionChart, selectedSide?.ltp]);

  const chooseStock = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = input.trim().toUpperCase();
    if (!next) return;
    setSymbol(next);
    setInput(next);
    setExpiry('');
    setSelection(null);
    setOptionChart(null);
    setStrikeFilter('');
  };
  const chooseChart = (next: ChartSelection) => {
    setSelection(next);
    requestAnimationFrame(() => chartRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <div className="container options-page">
      <div className="page-head">
        <div>
          <h1><span className="grad">Options Chain</span></h1>
          <p className="muted" style={{ marginTop: 6 }}>Browse active F&amp;O stocks, then choose any provider-listed expiry to view its full chain and available strikes.</p>
        </div>
      </div>

      <section className="card options-controls" aria-label="Option chain controls">
        <form className="options-symbol-form" onSubmit={chooseStock}>
          <label htmlFor="options-symbol">F&amp;O stock{universe.length ? ` · ${universe.length} active` : ''}</label>
          <input id="options-symbol" className="input" list="options-symbol-list" value={input} onChange={event => setInput(event.target.value.toUpperCase())}
            autoComplete="off" placeholder="Search symbol, e.g. RELIANCE" />
          <datalist id="options-symbol-list">
            {universe.map(stock => <option key={stock.symbol} value={stock.symbol}>{stock.name}</option>)}
          </datalist>
          <button className="btn btn-primary" type="submit" disabled={!input.trim()}>Load chain</button>
        </form>
        {universeError && <p className="notice err" role="alert">{universeError}</p>}
        <div className="options-select-row">
          <label>
            Expiry
            <select value={selectedExpiry} disabled={!active?.expiries.length} onChange={event => {
              setExpiry(event.target.value);
              setSelection(null);
              setOptionChart(null);
            }}>
              {active?.expiries.map(date => <option key={date} value={date}>{date}</option>)}
              {!active && <option value="">Loading expiries…</option>}
            </select>
          </label>
          {active && <div className="options-contract-note">Full chain · {active.rows.length} strikes · lot size {active.lotSize || '—'}</div>}
        </div>
      </section>

      {loading && !active && <div className="skeleton options-skeleton" />}
      {error && <div className="notice err options-notice" role="alert">{error}{active ? ' Showing the last available option-chain snapshot.' : ''}</div>}
      {active && <>
        <div className="options-status-row">
          <LiveBadge at={active.at} sampleLabel={active.marketOpen ? 'Chain snapshot' : 'Last option data'} />
          <span className="dim">Snapshot {fmtIST(active.at, true)} IST</span>
          <span className="dim">{active.marketOpen ? 'Timestamped provider-session prices; refreshed on the available cadence.' : 'Market closed; showing the provider-reported last close.'}</span>
        </div>

        <div className="grid4 options-summary">
          <div className="card"><small>{active.marketOpen ? 'Underlying spot' : 'Last underlying spot'}</small><b className="mono">{price(active.spot)}</b><span>{active.symbol} · {active.expiry}</span></div>
          <div className="card"><small>Total call open interest</small><b className="mono">{quantity(active.metrics.callOi)}</b><span>All strikes for this expiry</span></div>
          <div className="card"><small>Total put open interest</small><b className="mono">{quantity(active.metrics.putOi)}</b><span>All strikes for this expiry</span></div>
          <div className="card"><small>Put / call OI · max pain</small><b className="mono">{active.metrics.pcr == null ? '—' : active.metrics.pcr.toFixed(2)} · {price(active.metrics.maxPain)}</b><span>ATM strike {price(active.metrics.atmStrike)}</span></div>
        </div>

        <div className="options-chain-heading">
          <div><h2>{active.symbol} option chain</h2><p className="dim">{active.expiry} expiry · all available strikes</p></div>
          <label className="options-strike-search">Filter strike
            <input className="input" value={strikeFilter} inputMode="decimal" onChange={event => setStrikeFilter(event.target.value.replace(/[^\d.]/g, ''))} placeholder="Any strike" />
          </label>
        </div>

        <div className="card options-table-card">
          <div className="options-chain-wrap">
            <table className="tbl options-chain-table">
              <thead><tr>
                <th colSpan={5} className="option-call-heading">CALLS</th><th className="option-strike-heading">STRIKE</th><th colSpan={5} className="option-put-heading">PUTS</th>
              </tr><tr>
                <th>{active.marketOpen ? 'LTP' : 'LAST CLOSE'}</th><th>OI</th><th>OI CHANGE</th><th>IV</th><th>CHART</th><th>PRICE</th><th>IV</th><th>OI CHANGE</th><th>OI</th><th>{active.marketOpen ? 'LTP' : 'LAST CLOSE'}</th><th>CHART</th>
              </tr></thead>
              <tbody>{visibleRows.map(row => {
                const atm = active.metrics.atmStrike === row.strike;
                const callChange = oiChange(row.call), putChange = oiChange(row.put);
                return <tr key={row.strike} className={atm ? 'option-atm-row' : ''}>
                  <td className="mono">{price(shownPremium(row.call, active.marketOpen))}</td>
                  <td className="mono">{quantity(row.call?.oi)}</td>
                  <td className={`mono ${(callChange ?? 0) >= 0 ? 'bull' : 'bear'}`}>{callChange == null ? '—' : quantity(callChange)}</td>
                  <td className="mono">{iv(row.call?.iv)}</td>
                  <td><OptionChartButton symbol={active.symbol} expiry={active.expiry} strike={row.strike} right="CE" onClick={chooseChart} active={selection?.strike === row.strike && selection.right === 'CE'} /></td>
                  <td className="mono option-strike-cell">{price(row.strike)}{atm && <span className="option-atm-badge">ATM</span>}</td>
                  <td className="mono">{iv(row.put?.iv)}</td>
                  <td className={`mono ${(putChange ?? 0) >= 0 ? 'bull' : 'bear'}`}>{putChange == null ? '—' : quantity(putChange)}</td>
                  <td className="mono">{quantity(row.put?.oi)}</td>
                  <td className="mono">{price(shownPremium(row.put, active.marketOpen))}</td>
                  <td><OptionChartButton symbol={active.symbol} expiry={active.expiry} strike={row.strike} right="PE" onClick={chooseChart} active={selection?.strike === row.strike && selection.right === 'PE'} /></td>
                </tr>;
              })}</tbody>
            </table>
          </div>
          <div className="options-chain-mobile">
            {visibleRows.map(row => {
              const atm = active.metrics.atmStrike === row.strike;
              return <article className={`option-mobile-row${atm ? ' atm' : ''}`} key={row.strike}>
                <div className="option-mobile-strike">{price(row.strike)}{atm && <span className="option-atm-badge">ATM</span>}</div>
                <div className="option-mobile-sides">
                  {(['CE', 'PE'] as const).map(right => {
                    const side = right === 'CE' ? row.call : row.put;
                    const change = oiChange(side);
                    return <section className={`option-mobile-side ${right === 'CE' ? 'call' : 'put'}`} key={right}>
                      <div className="option-mobile-side-title">{right === 'CE' ? 'CALL' : 'PUT'}</div>
                      <div className="option-mobile-premium"><span>{active.marketOpen ? 'LTP' : 'LAST CLOSE'}</span><b className="mono">{price(shownPremium(side, active.marketOpen))}</b></div>
                      <small>OI {quantity(side?.oi)}</small>
                      <small>OI Δ <span className={(change ?? 0) >= 0 ? 'bull' : 'bear'}>{change == null ? '—' : quantity(change)}</span></small>
                      <small>IV {iv(side?.iv)}</small>
                      <OptionChartButton symbol={active.symbol} expiry={active.expiry} strike={row.strike} right={right} onClick={chooseChart} active={selection?.strike === row.strike && selection.right === right} />
                    </section>;
                  })}
                </div>
              </article>;
            })}
          </div>
          {!visibleRows.length && <p className="muted options-empty">No strikes match this filter.</p>}
        </div>

        <section className="card options-chart-card" id="selected-option-chart" ref={chartRef}>
          <div className="options-chart-head">
            <div>
              <h2>{selection ? `${active.symbol} ${active.expiry} ${selection.strike} ${selection.right}` : 'Option contract chart'}</h2>
              <p className="dim">{selection ? `Premium history · ${chartTf.toUpperCase()}` : 'Choose Chart on any call or put to load its premium history.'}</p>
            </div>
            {selection && <div className="options-chart-timeframe"><small>TIMEFRAME</small><TfSwitch value={chartTf} onChange={setChartTf} /></div>}
          </div>
          {chartError && <div className="notice err" role="alert">{chartError}</div>}
          {chartLoading ? <div className="skeleton options-chart-skeleton" />
            : optionChart && chartCandles.length ? <CandleChart candles={chartCandles} a={null} showFvg={false} showEma={false} showPlan={false} daily={chartTf === '1d'}
              height={360} initialCount={100} rangeKey={`${symbol}:${selectedExpiry}:${selection?.strike}:${selection?.right}:${chartTf}`} />
              : !selection ? <p className="options-chart-placeholder">Select any strike&apos;s CE or PE chart to view the contract independently.</p>
                : <p className="options-chart-placeholder">Option premium history is not available for this contract yet.</p>}
          {optionChart && <p className="dim options-chart-time">Historical series checked {fmtIST(optionChart.at, true)} IST{selectedSide ? ` · current ${active.marketOpen ? 'LTP' : 'last close'} ${price(shownPremium(selectedSide, active.marketOpen))}` : ''}</p>}
        </section>

        <p className="dim options-disclaimer">Chain quotes, open interest and Greeks are provider data and can be delayed or unavailable. Charts load on demand for the selected contract to keep data requests bounded. This is market information, not investment advice.</p>
      </>}
    </div>
  );
}
