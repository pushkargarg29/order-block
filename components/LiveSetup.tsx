'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Analysis, Candle, ScanRow } from '@/lib/types';
import CandleChart from './CandleChart';
import LiveBadge from './LiveBadge';
import { f2, pct } from './fmt';
import { isMarketOpen } from '@/lib/time';
import { useTimeframe } from './TimeframeProvider';
import type { Timeframe } from '@/lib/types';
import TfSwitch from './TfSwitch';
import { scanRefreshMs } from '@/lib/refresh-policy';
import Icon from './Icon';

export type Top = { tf: Timeframe; row: ScanRow | null; candles: Candle[]; analysis: Analysis | null; at: number };

/** Homepage hero: the current #1 ranked setup and its chart, delivered in a single edge-cached request. */
export default function LiveSetup({ initial = null }: { initial?: Top | null }) {
  const [tf, setTf, hydrated] = useTimeframe();
  const [d, setD] = useState<Top | null>(initial);
  const [err, setErr] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    let stop = false;
    let pending = false;
    let retryAt = 0;
    const load = async () => {
      if (pending || Date.now() < retryAt) return;
      pending = true;
      try {
        const r = await fetch(`/api/top?tf=${tf}`, { signal: AbortSignal.timeout(20000) });
        if (!r.ok) throw new Error('Homepage market data request failed.');
        const j = await r.json() as Top;
        if (j.tf !== tf) throw new Error('Hero scan timeframe mismatch.');
        if (!stop) { setD(j); setErr(false); }
      } catch {
        retryAt = Date.now() + 30000;
        if (!stop) setErr(true);
      } finally {
        pending = false;
      }
    };
    if (!initial || initial.tf !== tf || Date.now() - initial.at > scanRefreshMs(tf)) load();
    const id = setInterval(() => { if (isMarketOpen() && document.visibilityState === 'visible') load(); }, scanRefreshMs(tf));
    return () => { stop = true; clearInterval(id); };
  }, [initial, tf, hydrated]);

  const current = d?.tf === tf ? d : null;
  const row = current?.row ?? null, a = current?.analysis ?? null;
  const bull = row?.bias === 'bullish';
  const state = err && !current ? 'error' : !current ? 'loading' : !row ? 'empty' : 'ready';

  return (
    <>
      <div className="hero-setup-toolbar">
        <span>TIMEFRAME</span>
        <TfSwitch value={tf} onChange={setTf} />
      </div>
      <div className="setup-head">
        {row ? (
          <>
            <b className="setup-sym">{row.symbol}</b><span className="mono muted">{f2(row.ltp)}</span>
            <span className={`mono ${(row.changePct ?? 0) >= 0 ? 'bull' : 'bear'}`}>{pct(row.changePct)}</span>
            <span className="spacer" /><LiveBadge at={current?.at} sampleLabel="Scan updated" /><span className="pill neutp">{tf.toUpperCase()} scan</span>
            <span className={`pill ${bull ? 'bullp' : 'bearp'}`}>Rank 1 · {bull ? 'Bullish' : 'Bearish'} · Score {row.score}</span>
          </>
        ) : state === 'loading' ? <span className="muted">Loading current market data…</span> : null}
      </div>
      {state === 'ready' && row && d!.candles.length ? (
        <Link href={`/chart/${encodeURIComponent(row.symbol)}?tf=${tf}`} aria-label={`Open ${row.symbol} chart`}>
          <CandleChart candles={current!.candles} a={a} showFvg={false} showEma={false} showPlan={false} daily={tf === '1d'}
            walls={null} showWalls={false} initialCount={60} interactive={false} height={300} compact />
        </Link>
      ) : state === 'loading' ? <div className="skeleton" style={{ height: 300 }} />
        : <Link className="hero-preview-fallback" href={row ? `/chart/${encodeURIComponent(row.symbol)}?tf=${tf}` : `/board?tf=${tf}`}>
          <span className="hero-preview-icon"><Icon name="arrow-up-right" size={20} /></span>
          <span className="hero-preview-copy">
            <small>{row ? 'SETUP SELECTED' : state === 'empty' ? 'MARKET SCAN' : 'MARKET WORKSPACE'}</small>
            <b>{row ? `Explore ${row.symbol}` : state === 'empty' ? 'Review all ranked setups' : 'Explore the market'}</b>
            <span>{row ? 'Open the full chart and analysis.' : 'Browse ranked NSE setups and market context.'}</span>
          </span>
          <span className="hero-preview-arrow"><Icon name="arrow-right" size={20} /></span>
        </Link>}
      {row && (
        <div className="kv kv-3" style={{ marginTop: 14 }}>
          <div><small>Order block</small><b className={bull ? 'bull' : 'bear'}>{row.zone ? `${f2(row.zone.bottom)}–${f2(row.zone.top)}` : '—'}</b></div>
          <div><small>{bull ? 'Support' : 'Resistance'}</small><b>{f2(bull ? (a?.support ?? row.support) : (a?.resistance ?? row.resistance))}</b></div>
          <div><small>Liquidity</small><b className="gold">{f2(a?.liquidityLevel ?? row.liquidity)}</b></div>
        </div>
      )}
    </>
  );
}
