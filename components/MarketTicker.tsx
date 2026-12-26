'use client';

import { useEffect, useMemo, useState } from 'react';
import type { ScanResult } from '@/lib/types';
import { useLiveQuotes, useScan } from './useScan';
import { useTimeframe } from './TimeframeProvider';

type IndexQuote = { ltp: number | null; changePct: number | null; providerTimestamp?: number | null; receivedAt?: number | null };
type IndexPayload = {
  nifty: IndexQuote;
  bank: IndexQuote;
  sensex: IndexQuote;
  gold: IndexQuote;
  silver: IndexQuote;
  crude: IndexQuote;
  marketStatus?: 'open' | 'closed';
  at?: number;
};

const unavailable: IndexQuote = { ltp: null, changePct: null, providerTimestamp: null, receivedAt: null };

function formatIndex(name: string, quote: IndexQuote) {
  const value = quote.ltp == null ? '—' : quote.ltp.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const change = quote.changePct == null ? null : `${quote.changePct >= 0 ? '+' : ''}${quote.changePct.toFixed(2)}%`;
  const timestamp = quote.providerTimestamp ?? quote.receivedAt ?? null;
  const ageMs = timestamp == null ? null : Math.max(0, Date.now() - timestamp);
  const freshness = timestamp == null ? 'No timestamp' : ageMs != null && ageMs > 120000 ? 'Delayed/stale' : quote.providerTimestamp ? 'Timestamped' : 'Provider sample';
  return { name, value, change, positive: (quote.changePct ?? 0) >= 0, quote, freshness };
}

export default function MarketTicker() {
  const [tf] = useTimeframe();
  const { data } = useScan(tf);
  const [snapshotAt, setSnapshotAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const [indices, setIndices] = useState<IndexPayload>({
    nifty: unavailable,
    bank: unavailable,
    sensex: unavailable,
    gold: unavailable,
    silver: unavailable,
    crude: unavailable,
    marketStatus: 'closed'
  });

  useEffect(() => {
    let active = true;
    let timer = 0;
    const refresh = async () => {
      try {
        const response = await fetch('/api/indices', { cache: 'no-store' });
        if (!active || !response.ok) return;
        const payload = await response.json() as Partial<IndexPayload>;
        setIndices({
          nifty: payload.nifty ?? unavailable,
          bank: payload.bank ?? unavailable,
          sensex: payload.sensex ?? unavailable,
          gold: payload.gold ?? unavailable,
          silver: payload.silver ?? unavailable,
          crude: payload.crude ?? unavailable,
          marketStatus: payload.marketStatus ?? 'closed'
        });
        setSnapshotAt(typeof payload.at === 'number' ? payload.at : null);
      } catch {
        // Keep the last successful close/live snapshot visible.
      } finally {
        if (active) timer = window.setTimeout(refresh, indices.marketStatus === 'open' ? 1000 : 60000);
      }
    };
    void refresh();
    return () => { active = false; window.clearTimeout(timer); };
  }, [indices.marketStatus]);

  const scanRows = data?.rows ?? [];
  const liveQuotes = useLiveQuotes(scanRows.map(row => row.symbol));
  const movers = useMemo(() => {
    const rows = scanRows.map(row => ({
      ...row,
      liveChangePct: liveQuotes[row.symbol]?.changePct ?? row.changePct
    })).filter(row => row.liveChangePct != null && Number.isFinite(row.liveChangePct));
    const gainers = [...rows].sort((a, b) => (b.liveChangePct ?? -Infinity) - (a.liveChangePct ?? -Infinity)).slice(0, 3);
    const losers = [...rows].sort((a, b) => (a.liveChangePct ?? Infinity) - (b.liveChangePct ?? Infinity)).slice(0, 3);
    return { gainers, losers };
  }, [data, liveQuotes]);

  const indexItems = [
    formatIndex('NIFTY', indices.nifty),
    formatIndex('SENSEX', indices.sensex),
    formatIndex('BANK NIFTY', indices.bank),
    formatIndex('GOLD', indices.gold),
    formatIndex('SILVER', indices.silver),
    formatIndex('CRUDE OIL', indices.crude)
  ];
  const moverText = [
    ...movers.gainers.map(row => `▲ ${row.symbol} ${(row.liveChangePct ?? 0) >= 0 ? '+' : ''}${(row.liveChangePct ?? 0).toFixed(2)}%`),
    ...movers.losers.map(row => `▼ ${row.symbol} ${(row.liveChangePct ?? 0) >= 0 ? '+' : ''}${(row.liveChangePct ?? 0).toFixed(2)}%`)
  ];
  const snapshotAge = snapshotAt == null ? null : Math.max(0, now - snapshotAt);
  const snapshotAgeLabel = snapshotAge == null ? 'Snapshot timestamp unavailable'
    : snapshotAge < 60000 ? `Refreshed ${Math.floor(snapshotAge / 1000)}s ago`
      : `Refreshed ${Math.floor(snapshotAge / 60000)}m ago`;

  return (
    <aside className="market-ticker" aria-label="Market ticker">
      <div className="market-ticker-track">
        <div className="market-ticker-sequence">
        <div className="market-ticker-group market-ticker-indices">
          {indexItems.map(item => (
            <span className="ticker-item" key={item.name}>
              <b>{item.name}</b>
              <strong className="mono">{item.value}</strong>
              {item.change != null
                ? <em className={item.positive ? 'bull' : 'bear'}>{item.change}</em>
                : <em className="ticker-unavailable">Unavailable</em>}
              <small className="ticker-freshness" title={`Provider/exchange-reported timestamp: ${item.quote.providerTimestamp ? new Date(item.quote.providerTimestamp).toISOString() : 'not provided'} · received: ${item.quote.receivedAt ? new Date(item.quote.receivedAt).toISOString() : 'not provided'} · Not independently exchange-verified`}>
                {item.freshness}
              </small>
            </span>
          ))}
        </div>
        <div className="market-ticker-label">
          <span className="ticker-pulse" />
          {indices.marketStatus === 'open' ? 'MARKET AVAILABLE' : 'MARKET CLOSED'} · {snapshotAgeLabel}
        </div>
        <div className="market-ticker-group market-ticker-movers" aria-label="Top three F&O gainers and losers">
          <span className="ticker-side-label gainers">TOP GAINERS</span>
          {movers.gainers.map(row => (
            <span className="ticker-mover" key={`gain-${row.symbol}`}><b>{row.symbol}</b><em className="bull">+{(row.liveChangePct ?? 0).toFixed(2)}%</em></span>
          ))}
          <span className="ticker-side-label losers">TOP LOSERS</span>
          {movers.losers.map(row => (
            <span className="ticker-mover" key={`lose-${row.symbol}`}><b>{row.symbol}</b><em className={(row.liveChangePct ?? 0) >= 0 ? 'bull' : 'bear'}>{(row.liveChangePct ?? 0) >= 0 ? '+' : ''}{(row.liveChangePct ?? 0).toFixed(2)}%</em></span>
          ))}
        </div>
        {moverText.length === 0 && <span className="ticker-no-movers">Gainer/loser quotes unavailable</span>}
        </div>
        <div className="market-ticker-sequence market-ticker-sequence-copy" aria-hidden="true">
          <div className="market-ticker-group market-ticker-indices">
            {indexItems.map(item => (
              <span className="ticker-item" key={`copy-${item.name}`}>
                <b>{item.name}</b>
                <strong className="mono">{item.value}</strong>
                {item.change != null
                  ? <em className={item.positive ? 'bull' : 'bear'}>{item.change}</em>
                  : <em className="ticker-unavailable">Unavailable</em>}
              </span>
            ))}
          </div>
          <div className="market-ticker-label"><span className="ticker-pulse" />{indices.marketStatus === 'open' ? 'MARKET AVAILABLE' : 'MARKET CLOSED'} · {snapshotAgeLabel}</div>
          <div className="market-ticker-group market-ticker-movers">
            <span className="ticker-side-label gainers">TOP GAINERS</span>
            {movers.gainers.map(row => <span className="ticker-mover" key={`copy-gain-${row.symbol}`}><b>{row.symbol}</b><em className="bull">+{(row.liveChangePct ?? 0).toFixed(2)}%</em></span>)}
            <span className="ticker-side-label losers">TOP LOSERS</span>
            {movers.losers.map(row => <span className="ticker-mover" key={`copy-lose-${row.symbol}`}><b>{row.symbol}</b><em className={(row.liveChangePct ?? 0) >= 0 ? 'bull' : 'bear'}>{(row.liveChangePct ?? 0) >= 0 ? '+' : ''}{(row.liveChangePct ?? 0).toFixed(2)}%</em></span>)}
          </div>
        </div>
      </div>
    </aside>
  );
}
