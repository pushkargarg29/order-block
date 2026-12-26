import 'server-only';
import type { Analysis, Candle, Context, OiInfo, OptionWalls, Timeframe, HtfSummary } from './types';
import type { Instrument } from './instruments';
import { analyze } from './smc';
import { getCandles, getOptionWalls, getPrevFutOi, getQuotes, patchLast, type Quote, UpstoxError } from './upstox';
import { applyContext, classifyOi, finalize, getRegime, htfCandles, htfSummary, stockRegime } from './context';
import { settleWithin } from './async';
import { yahooCandles, yahooQuote } from './yahoo';

export type Stage1 = { inst: Instrument; candles: Candle[]; a: Analysis; htf: HtfSummary | null; q?: Quote };

async function optionalWithin<T>(work: Promise<T>, timeoutMs: number, label: string): Promise<T | null> {
  const result = await settleWithin(work, timeoutMs);
  if (result.status === 'fulfilled') return result.value;
  if (result.status === 'timeout') console.error(`[stoclio] ${label} timed out`);
  else console.error(`[stoclio] ${label} failed`, result.error);
  return null;
}

/** Base analysis + higher-timeframe agreement (fed into the model as a feature). */
export async function stage1(inst: Instrument, tf: Timeframe, q?: Quote, baseCandles?: Candle[]): Promise<Stage1 | null> {
  const day = q ? { o: q.open, h: q.high, l: q.low, v: q.volume } : undefined;
  const candles = patchLast(baseCandles ?? await getCandles(inst.key, tf), q?.ltp, tf, day);
  const a0 = analyze(candles, { intraday: tf !== '1d', tf });
  if (!a0) return null;
  const frames = await optionalWithin(
    htfCandles(inst.key, tf, candles, q?.ltp, day),
    8000,
    `higher-timeframe analysis for ${inst.symbol} ${tf}`
  );
  const htf = frames ? htfSummary(frames, a0.biasScore >= 0 ? 'bull' : 'bear', a0.activeZone) : null;
  const a = htf ? analyze(candles, { intraday: tf !== '1d', tf, htfAlign: htf.align })! : a0;
  return { inst, candles, a, htf, q };
}

export async function oiFor(inst: Instrument, fq?: Quote): Promise<OiInfo | null> {
  if (!inst.futKey || !fq || !fq.oi) return null;
  const prev = await getPrevFutOi(inst.futKey);
  return prev ? classifyOi(fq.changePct, fq.oi, prev, inst.futKey) : null;
}

export async function stage2(s: Stage1, tf: Timeframe, regime: Awaited<ReturnType<typeof getRegime>> | null,
  extra: { oi?: OiInfo | null; walls?: OptionWalls | null }): Promise<{ a: Analysis; ctx: Context }> {
  const side = s.a.biasScore >= 0 ? 'bull' : 'bear';
  const reg = regime ? stockRegime(s.candles, regime, side) : null;
  const ctx = applyContext(s.a, { oi: extra.oi ?? null, htf: s.htf, regime: reg, walls: extra.walls ?? null, symbol: s.inst.symbol, regimeInfo: regime });
  return { a: finalize(s.a, ctx), ctx };
}

/** Full single-symbol pipeline (chart page): always includes OI and option walls. */
export async function analyzeSymbol(inst: Instrument, tf: Timeframe) {
  const keys = [inst.key, ...(inst.futKey ? [inst.futKey] : [])].filter(Boolean);
  const [candlesResult, quotesResult, regime] = await Promise.all([
    inst.key ? settleWithin(getCandles(inst.key, tf), 40000) : Promise.resolve({ status: 'rejected' as const, error: new Error('No provider instrument key') }),
    keys.length ? settleWithin(getQuotes(keys), 5000) : Promise.resolve({ status: 'rejected' as const, error: new Error('No provider instrument key') }),
    optionalWithin(getRegime(tf), 6000, `chart market regime for ${inst.symbol} ${tf}`)
  ]);
  let candles = candlesResult.status === 'fulfilled' ? candlesResult.value : [];
  if (!candles.length) candles = await yahooCandles(`${inst.symbol}.NS`, tf);
  if (candlesResult.status === 'timeout' && !candles.length) {
    console.error('[stoclio] chart candle request timed out', { symbol: inst.symbol, tf });
    throw new UpstoxError('Chart data is taking longer than expected. Please retry shortly.', 504);
  }
  if (candlesResult.status === 'rejected' && !candles.length) throw candlesResult.error;
  const quotes = quotesResult.status === 'fulfilled' ? quotesResult.value : new Map<string, Quote>();
  if (quotesResult.status !== 'fulfilled') {
    console.error(`[stoclio] chart quote request ${quotesResult.status === 'timeout' ? 'timed out' : 'failed'}`, {
      symbol: inst.symbol,
      ...(quotesResult.status === 'rejected' ? { error: quotesResult.error } : {})
    });
  }
  let q = quotes.get(inst.key);
  if (!q) {
    const fallback = await yahooQuote(`${inst.symbol}.NS`);
    if (fallback) q = {
      key: inst.key,
      ltp: fallback.ltp,
      change: 0,
      changePct: fallback.changePct,
      open: 0,
      high: 0,
      low: 0,
      prevClose: 0,
      volume: 0,
      oi: 0,
      receivedAt: fallback.receivedAt,
      providerTimestamp: fallback.providerTimestamp
    };
  }
  const stageResult = await settleWithin(stage1(inst, tf, q, candles), 10000);
  if (stageResult.status === 'timeout') {
    console.error('[stoclio] chart candle analysis timed out', { symbol: inst.symbol, tf });
    throw new UpstoxError('Chart data is taking longer than expected. Please retry shortly.', 504);
  }
  if (stageResult.status === 'rejected') throw stageResult.error;
  const s = stageResult.value;
  if (!s) return { candles: [] as Candle[], analysis: null, ctx: null, quote: q ?? null, regime };
  const [oi, walls] = await Promise.all([
    inst.futKey ? optionalWithin(oiFor(inst, quotes.get(inst.futKey)), 6000, `chart open-interest enrichment for ${inst.symbol}`) : Promise.resolve(null),
    inst.futKey ? optionalWithin(getOptionWalls(inst.key), 6000, `chart option-chain enrichment for ${inst.symbol}`) : Promise.resolve(null)
  ]);
  const { a, ctx } = await stage2(s, tf, regime, { oi, walls });
  return { candles: s.candles, analysis: a, ctx, quote: q ?? null, regime };
}
