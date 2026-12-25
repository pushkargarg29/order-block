'use client';

import { useEffect, useMemo, useState } from 'react';
import type { ScanResult } from '@/lib/types';
import { useScan } from './useScan';
import { useTimeframe } from './TimeframeProvider';

type IndexQuote = { ltp: number | null; changePct: number | null };
type IndexPayload = {
  nifty: IndexQuote;
  bank: IndexQuote;
  sensex: IndexQuote;
};

const unavailable: IndexQuote = { ltp: null, changePct: null };

function formatIndex(name: string, quote: IndexQuote) {
  const value = quote.ltp == null ? '—' : quote.ltp.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const change = quote.changePct == null ? null : `${quote.changePct >= 0 ? '+' : ''}${quote.changePct.toFixed(2)}%`;
  return { name, value, change, positive: (quote.changePct ?? 0) >= 0 };
}

export default function MarketTicker() {
  const [tf] = useTimeframe();
  const { data } = useScan(tf);
  const [indices, setIndices] = useState<IndexPayload>({
    nifty: unavailable,
    bank: unavailable,
    sensex: unavailable
  });

  useEffect(() => {
    let active = true;
    fetch('/api/indices', { cache: 'no-store' })
      .then(async response => {
        if (!response.ok) return;
        const payload = await response.json() as Partial<IndexPayload>;
        if (active) setIndices({
          nifty: payload.nifty ?? unavailable,
          bank: payload.bank ?? unavailable,
          sensex: payload.sensex ?? unavailable
        });
      })
      .catch(() => {});
    const timer = window.setInterval(() => {
      fetch('/api/indices', { cache: 'no-store' })
        .then(response => response.ok ? response.json() : null)
        .then((payload: Partial<IndexPayload> | null) => {
          if (!active || !payload) return;
          setIndices({
            nifty: payload.nifty ?? unavailable,
            bank: payload.bank ?? unavailable,
            sensex: payload.sensex ?? unavailable
          });
        })
        .catch(() => {});
    }, 30000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  const movers = useMemo(() => {
    const rows = (data?.rows ?? []).filter(row => row.changePct != null && Number.isFinite(row.changePct));
    const gainers = [...rows].sort((a, b) => (b.changePct ?? -Infinity) - (a.changePct ?? -Infinity)).slice(0, 3);
    const losers = [...rows].sort((a, b) => (a.changePct ?? Infinity) - (b.changePct ?? Infinity)).slice(0, 3);
    return { gainers, losers };
  }, [data]);

  const indexItems = [
    formatIndex('NIFTY', indices.nifty),
    formatIndex('SENSEX', indices.sensex),
    formatIndex('BANK NIFTY', indices.bank)
  ];
  const moverText = [
    ...movers.gainers.map(row => `▲ ${row.symbol} ${(row.changePct ?? 0) >= 0 ? '+' : ''}${(row.changePct ?? 0).toFixed(2)}%`),
    ...movers.losers.map(row => `▼ ${row.symbol} ${(row.changePct ?? 0) >= 0 ? '+' : ''}${(row.changePct ?? 0).toFixed(2)}%`)
  ];

  return (
    <aside className="market-ticker" aria-label="Live market ticker">
      <div className="market-ticker-track">
        <div className="market-ticker-group market-ticker-indices">
          {indexItems.map(item => (
            <span className="ticker-item" key={item.name}>
              <b>{item.name}</b>
              <strong className="mono">{item.value}</strong>
              {item.change != null
                ? <em className={item.positive ? 'bull' : 'bear'}>{item.change}</em>
                : <em className="ticker-unavailable">Unavailable</em>}
            </span>
          ))}
        </div>
        <div className="market-ticker-label">
          <span className="ticker-pulse" />
          NSE F&amp;O
        </div>
        <div className="market-ticker-group market-ticker-movers" aria-label="Top three F&O gainers and losers">
          <span className="ticker-side-label gainers">TOP GAINERS</span>
          {movers.gainers.map(row => (
            <span className="ticker-mover" key={`gain-${row.symbol}`}><b>{row.symbol}</b><em className="bull">+{(row.changePct ?? 0).toFixed(2)}%</em></span>
          ))}
          <span className="ticker-side-label losers">TOP LOSERS</span>
          {movers.losers.map(row => (
            <span className="ticker-mover" key={`lose-${row.symbol}`}><b>{row.symbol}</b><em className={(row.changePct ?? 0) >= 0 ? 'bull' : 'bear'}>{(row.changePct ?? 0) >= 0 ? '+' : ''}{(row.changePct ?? 0).toFixed(2)}%</em></span>
          ))}
        </div>
        {moverText.length === 0 && <span className="ticker-no-movers">Gainer/loser quotes unavailable</span>}
      </div>
    </aside>
  );
}
