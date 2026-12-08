import 'server-only';
import { unstable_cache } from 'next/cache';
import { waitUntil } from '@vercel/functions';
import type { Analysis, Candle, ScanResult, ScanRow, Timeframe } from './types';
import { scan } from './scanner';
import { findNseSymbol, findSymbol } from './instruments';
import { analyzeSymbol } from './pipeline';
import { getCandles, getDailyHistory } from './upstox';
import { publicRegime } from './context';
import { modelInfo } from './model';

/**
 * Shared snapshots in the Next.js Data Cache: every server instance (including brand-new cold ones)
 * gets the latest result instantly; when it is older than `revalidate`, Next.js serves the stale copy
 * and recomputes in the background (stale-while-revalidate).
 */
const sleep = (ms: number) => new Promise<undefined>(r => setTimeout(() => r(undefined), ms));

async function viaCache<T>(key: string[], revalidate: number, fn: () => Promise<T>): Promise<T> {
  return unstable_cache(fn, ['stoclio-snap-v8', ...key], { revalidate })();
}

/** Resolve within `waitMs` or return null; unfinished work keeps running and lands in the cache. */
async function within<T>(p: Promise<T>, waitMs: number): Promise<T | null> {
  const safe = p.catch(() => null);
  const r = await Promise.race([safe, sleep(waitMs)]);
  if (r === undefined) { waitUntil(safe); return null; }
  return r;
}

// ---------- full scan ----------
export const getScan = (tf: Timeframe) => viaCache<ScanResult>(['scan', tf], tf === '1d' ? 120 : 30, () => scan(tf));
export const initialScan = (tf: Timeframe, waitMs = 450) => within(getScan(tf), waitMs);

// ---------- homepage hero (#1 setup + chart) ----------
export type Top = { tf: Timeframe; row: ScanRow | null; candles: Candle[]; analysis: Analysis | null; at: number };
export const getTop = (tf: Timeframe = '15m') => viaCache<Top>(['top', tf], tf === '1d' ? 120 : 30, async () => {
  const s = await getScan(tf);
  const row = s.rows.filter(x => x.bias !== 'neutral' && !x.choppy && x.zone && !x.ctx.flags.ban).sort((a, b) => b.rank - a.rank)[0] ?? null;
  if (!row) return { tf, row: null, candles: [], analysis: null, at: s.at };
  const inst = await findSymbol(row.symbol);
  let candles: Candle[] = [];
  if (inst) {
    const candleWork = getCandles(inst.key, tf).catch(error => {
      console.error('[stoclio] homepage chart candles unavailable', { symbol: row.symbol, tf, error });
      return [] as Candle[];
    });
    const result = await within(candleWork, 8000);
    if (result === null) console.error('[stoclio] homepage chart candles timed out', { symbol: row.symbol, tf });
    else candles = result.slice(-120);
  }
  return { tf, row, candles, analysis: null, at: s.at };
});
export const initialTop = (tf: Timeframe = '15m', waitMs = 450) => within(getTop(tf), waitMs);

// ---------- per-symbol chart ----------
export type ChartPayload = Awaited<ReturnType<typeof buildChart>>;
async function buildChart(symbol: string, tf: Timeframe) {
  const inst = await findNseSymbol(symbol);
  if (!inst) return null;
  const [r, dailyHistory] = await Promise.all([
    analyzeSymbol(inst, tf),
    tf === '1d' ? getDailyHistory(inst.key) : Promise.resolve(null)
  ]);
  const candles = dailyHistory
    ? Array.from(new Map([...dailyHistory, ...r.candles].map(c => [c.t, c])).values()).sort((a, b) => a.t - b.t).slice(-2600)
    : r.candles.slice(-600);
  return {
    symbol: inst.symbol, name: inst.name, lot: inst.lot, tf, candles,
    analysis: r.analysis ? { ...r.analysis, planLevels: [] } : null, ctx: r.ctx,
    quote: r.quote, regime: r.regime ? publicRegime(r.regime) : null, model: modelInfo(tf), at: Date.now()
  };
}
export const getChart = (symbol: string, tf: Timeframe) => viaCache([tf === '1d' ? 'chart-daily-10y-nse-v2' : 'chart-nse-v1', symbol, tf], tf === '1d' ? 60 : 5, () => buildChart(symbol, tf));
export const initialChart = (symbol: string, tf: Timeframe, waitMs = 600) => within(getChart(symbol, tf), waitMs);
