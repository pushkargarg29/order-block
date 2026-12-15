import { NextRequest } from 'next/server';
import { errorResponse, guard, json, SYMBOL_RE } from '@/lib/guard';
import { findSymbol } from '@/lib/instruments';
import { getHistory } from '@/lib/upstox';
import { runBacktest, summarize, isSignal, BT_HISTORY as HISTORY } from '@/lib/backtest';
import { modelInfo } from '@/lib/model';
import { memo } from '@/lib/cache';
import { isTimeframe } from '@/lib/types';
import { backtestQuantStrategy, isStrategyId, MIN_QUANT_HISTORY_BARS, strategyAvailable, type StrategyId } from '@/lib/technical';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 120;


export async function GET(req: NextRequest) {
  const blocked = await guard(req); if (blocked) return blocked;
  const sp = req.nextUrl.searchParams;
  const symbol = (sp.get('symbol') ?? '').toUpperCase();
  const tf = sp.get('tf') ?? '15m';
  const strategyValue = sp.get('strategy') ?? 'order-block';
  if (!SYMBOL_RE.test(symbol)) return json({ error: 'Invalid symbol' }, 400);
  if (!isTimeframe(tf)) return json({ error: 'Invalid timeframe' }, 400);
  if (!isStrategyId(strategyValue)) return json({ error: 'Invalid strategy' }, 400);
  const strategy: StrategyId = strategyValue;
  if (!strategyAvailable(strategy, tf)) return json({ error: `${strategy} is not available on ${tf.toUpperCase()}.` }, 400);
  try {
    const inst = await findSymbol(symbol);
    if (!inst) return json({ error: 'Symbol is not an active F&O stock' }, 404);
    const res = await memo(`bt:${strategy}:${symbol}:${tf}:${tf === '1d' ? 'daily-10y' : 'v1'}`, 6 * 3600000, async () => {
      const h = HISTORY[tf];
      const candles = await getHistory(inst.key, h.unit, h.interval, h.days);
      if (strategy !== 'order-block') {
        return {
          symbol, tf, strategy, bars: candles.length,
          from: candles[0]?.t ?? null, to: candles[candles.length - 1]?.t ?? null,
          quant: backtestQuantStrategy(candles, tf, strategy)
        };
      }
      const trades = runBacktest(candles, tf);
      const signals = trades.filter(isSignal);
      return {
        symbol, tf, strategy, bars: candles.length, from: candles[0]?.t ?? null, to: candles[candles.length - 1]?.t ?? null,
        all: summarize(trades), signals: summarize(signals),
        recent: signals.slice(-40).reverse().map(({ features, exitT, ...t }) => t)
      };
    });
    if (strategy !== 'order-block' && res.bars < MIN_QUANT_HISTORY_BARS) {
      return json({ error: `Not enough historical candles to test this strategy (${res.bars} available; ${MIN_QUANT_HISTORY_BARS} required).` }, 503);
    }
    return json({ ...res, model: modelInfo(tf), costPctPerSide: 0.06 });
  } catch (e) {
    return errorResponse(e);
  }
}
