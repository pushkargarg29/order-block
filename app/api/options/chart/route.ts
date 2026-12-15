import { NextRequest } from 'next/server';
import { errorResponse, guard, json, SYMBOL_RE } from '@/lib/guard';
import { findSymbol } from '@/lib/instruments';
import { getHistory } from '@/lib/upstox';
import { isTimeframe, type Timeframe } from '@/lib/types';
import { getOptionContracts } from '@/lib/upstox';
import { type OptionRight } from '@/lib/options';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const HISTORY: Record<Timeframe, { unit: 'minutes' | 'hours' | 'days'; interval: number; days: number }> = {
  '5m': { unit: 'minutes', interval: 5, days: 28 },
  '15m': { unit: 'minutes', interval: 15, days: 56 },
  '30m': { unit: 'minutes', interval: 30, days: 90 },
  '1h': { unit: 'hours', interval: 1, days: 120 },
  '4h': { unit: 'hours', interval: 4, days: 180 },
  '1d': { unit: 'days', interval: 1, days: 365 }
};

export async function GET(req: NextRequest) {
  const blocked = await guard(req);
  if (blocked) return blocked;

  const params = req.nextUrl.searchParams;
  const symbol = (params.get('symbol') ?? '').toUpperCase();
  const expiry = params.get('expiry') ?? '';
  const rightValue = params.get('right');
  const strike = Number(params.get('strike'));
  const tfValue = params.get('tf') ?? '5m';
  if (!SYMBOL_RE.test(symbol)) return json({ error: 'Invalid symbol' }, 400);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expiry)) return json({ error: 'Invalid expiry date' }, 400);
  if (rightValue !== 'CE' && rightValue !== 'PE') return json({ error: 'Option side must be CE or PE' }, 400);
  if (!Number.isFinite(strike) || strike <= 0) return json({ error: 'Invalid strike price' }, 400);
  if (!isTimeframe(tfValue)) return json({ error: 'Invalid timeframe' }, 400);
  const tf = tfValue;
  const right: OptionRight = rightValue;

  try {
    const underlying = await findSymbol(symbol);
    if (!underlying) return json({ error: 'Symbol is not an active NSE F&O stock' }, 404);
    const contract = (await getOptionContracts(underlying.key)).find(option =>
      option.expiry === expiry && option.right === right && option.strike === strike
    );
    if (!contract) return json({ error: 'This option contract is not active or is unavailable.' }, 404);

    const history = HISTORY[tf];
    const candles = await getHistory(contract.key, history.unit, history.interval, history.days);
    if (!candles.length) return json({ error: 'Historical candles are not available for this option contract.' }, 503);
    return json({
      symbol,
      expiry,
      strike,
      right,
      timeframe: tf,
      candles,
      at: Date.now()
    });
  } catch (error) {
    return errorResponse(error);
  }
}
