'use client';
import { useState } from 'react';
import type { BtStats, Timeframe } from '@/lib/types';
import { isStrategyId, STRATEGIES, STRATEGY_LABELS, strategyAvailable, type QuantBacktest, type StrategyId } from '@/lib/technical';
import { f2 } from './fmt';
import { fmtIST } from '@/lib/time';

type Resp = { symbol: string; tf: Timeframe; strategy: StrategyId; bars: number; from: number | null; to: number | null; all?: BtStats; signals?: BtStats; quant?: QuantBacktest;
  recent?: { t: number; side: 'bull' | 'bear'; entry: number; sl: number; p: number; hit1R: boolean; r2: number; bars: number }[];
  model?: { fitted: boolean; trainedAt: string | null; samples: number; oos: { auc: number; brier: number; baseRate: number; samples: number } | null };
  costPctPerSide: number };

const P = (x: number) => `${(x * 100).toFixed(1)}%`;

function StatGrid({ s }: { s: BtStats }) {
  return (
    <div className="kv">
      <div><small>Trades</small><b>{s.trades}</b></div>
      <div><small>TP1 reached</small><b>{P(s.hitRate1R)}</b></div>
      <div><small>TP2 reached</small><b>{P(s.hitRate2R)}</b></div>
      <div><small>TP3 reached</small><b>{P(s.hitRate3R)}</b></div>
      <div><small>Profitable trades</small><b>{P(s.winRate2R)}</b></div>
      <div><small>Expectancy</small><b className={s.expectancy2R >= 0 ? 'bull' : 'bear'}>{s.expectancy2R.toFixed(3)} R</b></div>
      <div><small>Profit factor</small><b>{s.profitFactor.toFixed(2)}</b></div>
      <div><small>Max drawdown</small><b>{s.maxDrawdownR.toFixed(1)} R</b></div>
      <div><small>Average MFE / MAE</small><b title="Maximum favorable excursion / maximum adverse excursion">{s.avgMfeR.toFixed(2)} / {s.avgMaeR.toFixed(2)} R</b></div>
      <div><small>Average trading cost</small><b>{s.costR.toFixed(3)} R</b></div>
    </div>
  );
}

export default function BacktestPanel({ symbol, tf, strategy, onStrategyChange }: { symbol: string; tf: Timeframe; strategy: StrategyId; onStrategyChange: (strategy: StrategyId) => void }) {
  const [d, setD] = useState<Resp | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true); setErr(null);
    try {
      const r = await fetch(`/api/backtest?symbol=${encodeURIComponent(symbol)}&tf=${tf}&strategy=${strategy}`, { cache: 'no-store' });
      const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Backtest failed'); setD(j);
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  };
  const stale = d && (d.symbol !== symbol || d.tf !== tf || d.strategy !== strategy);
  const available = strategyAvailable(strategy, tf);
  return (
    <div className="card" style={{ padding: 'var(--card-padding)', marginTop: 20 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 14 }}>
        <h3>Backtest — {symbol} · {tf.toUpperCase()}</h3>
        <span style={{ flex: 1 }} />
        <button className="btn btn-primary" onClick={run} disabled={busy || !available}>{busy ? 'Running…' : d && !stale ? 'Re-run' : 'Run backtest'}</button>
      </div>
      <label className="muted" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        Strategy
        <select value={strategy} onChange={event => {
          if (isStrategyId(event.target.value)) onStrategyChange(event.target.value);
        }} aria-label="Backtest strategy">
          {STRATEGIES.map(id => <option key={id} value={id} disabled={!strategyAvailable(id, tf)}>{STRATEGY_LABELS[id]}{!strategyAvailable(id, tf) ? ' — unavailable on this timeframe' : ''}</option>)}
        </select>
      </label>
      <p className="dim" style={{ fontSize: 13, marginBottom: 14 }}>
        {strategy === 'order-block'
          ? 'Walk-forward order-block retests with invalidated blocks skipped, a far-edge stop and a 50% / 30% / 20% exit ladder at 1R / 2R / 3R. Intraday trades square off at 15:15; daily trades close after 10 sessions if TP1 is not reached.'
          : `${STRATEGY_LABELS[strategy]} signals enter at the next candle open, use a 1.5 ATR stop and 2R target, and time-exit after 30 bars. Intraday trades are closed by session end. A stop is assumed first if stop and target occur in one candle.`}
        {' '}Estimated costs are 0.06% per side. These are transparent rule-based simulations, not calibrated predictions or institutional/proprietary systems.
      </p>
      {!available && <div className="notice">This strategy is not supported on {tf.toUpperCase()}. Opening-range breakout uses 5m or 15m candles; bar-based session VWAP pullback is limited to 5m, 15m and 30m.</div>}
      {err && <div className="notice err">⚠ {err}</div>}
      {d && !stale && (
        <>
          <p className="muted" style={{ marginBottom: 12, fontSize: 14 }}>{d.bars.toLocaleString('en-IN')} bars{d.from && d.to ? ` · ${fmtIST(d.from, true)} → ${fmtIST(d.to, true)}` : ''}</p>
          {d.strategy !== 'order-block' && d.quant ? <>
            <div className="kv">
              <div><small>Trades</small><b>{d.quant.trades}</b></div>
              <div><small>Win rate</small><b>{P(d.quant.winRate)}</b></div>
              <div><small>Expectancy</small><b className={d.quant.expectancyR >= 0 ? 'bull' : 'bear'}>{d.quant.expectancyR.toFixed(3)} R</b></div>
              <div><small>Profit factor</small><b>{d.quant.profitFactor == null ? '—' : d.quant.profitFactor.toFixed(2)}</b></div>
              <div><small>Max drawdown</small><b>{d.quant.maxDrawdownR.toFixed(1)} R</b></div>
            </div>
            <h4 style={{ margin: '20px 0 10px' }}>Recent simulated trades</h4>
            <div className="tbl-wrap" style={{ maxHeight: 280 }}>
              <table className="tbl"><thead><tr><th>Entry time</th><th>Side</th><th>Entry</th><th>Exit time</th><th>Exit</th><th>Reason</th><th>Net result</th></tr></thead>
                <tbody>{d.quant.recent.map(trade => <tr key={`${trade.signalTime}-${trade.direction}`}>
                  <td className="mono">{fmtIST(trade.entryTime, true)}</td><td className={trade.direction === 'long' ? 'bull' : 'bear'}>{trade.direction}</td>
                  <td className="mono">{f2(trade.entry)}</td><td className="mono">{fmtIST(trade.exitTime, true)}</td>
                  <td className="mono">{f2(trade.exit)}</td><td>{trade.exitReason}</td>
                  <td className={`mono ${trade.resultR >= 0 ? 'bull' : 'bear'}`}>{trade.resultR.toFixed(2)} R</td>
                </tr>)}</tbody></table>
            </div>
          </> : d.signals && d.all ? <>
          <div className="grid2">
            <div><h4 style={{ marginBottom: 10 }}>Stoclio-filtered signals <span className="dim" style={{ fontWeight: 400 }}>(directionally aligned; excludes range-bound conditions)</span></h4><StatGrid s={d.signals} /></div>
            <div><h4 style={{ marginBottom: 10 }}>All order-block retests</h4><StatGrid s={d.all} /></div>
          </div>
          <div className="grid2" style={{ marginTop: 20 }}>
            <div>
              <h4 style={{ marginBottom: 10 }}>Calibration — predicted vs. observed +1R outcomes</h4>
              {d.signals.reliability.filter(r => r.n > 0).map(r => (
                <div key={r.bucket} className="rel">
                  <span className="mono dim">{r.bucket} <small>({r.n})</small></span>
                  <span className="track"><span style={{ width: `${r.actual * 100}%`, background: 'linear-gradient(90deg,#f4f4f5,#a1a1aa)' }} /></span>
                  <span className="mono">{P(r.actual)}</span>
                </div>
              ))}
              <p className="dim" style={{ fontSize: 12, marginTop: 8 }}>
                {d.model?.fitted
                  ? `Weights fitted ${d.model.trainedAt?.slice(0, 10)} on ${d.model.samples.toLocaleString('en-IN')} trades${d.model.oos ? ` · out-of-sample AUC ${d.model.oos.auc.toFixed(3)}` : ''}. This does not guarantee probability calibration.`
                  : 'Scores currently use prior weights and are not calibrated probabilities.'}
                {d.signals.brier != null && ` Brier ${d.signals.brier.toFixed(3)} on this stock.`}
              </p>
            </div>
            <div>
              <h4 style={{ marginBottom: 10 }}>Recent backtest trades</h4>
              <div className="tbl-wrap" style={{ maxHeight: 280 }}>
                <table className="tbl"><thead><tr><th>Time</th><th>Side</th><th>Entry</th><th>Score</th><th>TP1</th><th>Result</th></tr></thead>
                  <tbody>{d.recent?.map(t => <tr key={t.t + t.side}>
                    <td className="mono">{fmtIST(t.t, true)}</td><td className={t.side === 'bull' ? 'bull' : 'bear'}>{t.side === 'bull' ? 'Long' : 'Short'}</td>
                    <td className="mono">{f2(t.entry)}</td><td className="mono">{Math.round(t.p * 100)}</td>
                    <td>{t.hit1R ? '✓' : '✕'}</td><td className={`mono ${t.r2 >= 0 ? 'bull' : 'bear'}`}>{t.r2.toFixed(2)} R</td>
                  </tr>)}</tbody></table>
              </div>
            </div>
          </div>
          <p className="dim" style={{ fontSize: 12, marginTop: 12 }}>Past performance on historical data does not guarantee future results. A single stock&apos;s sample is small — judge the model on the universe-wide report.</p>
          </> : null}
        </>
      )}
    </div>
  );
}
