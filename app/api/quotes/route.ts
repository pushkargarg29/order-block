import { NextRequest } from 'next/server';
import { errorResponse, guard, json, SYMBOL_RE } from '@/lib/guard';
import { getFnoUniverse } from '@/lib/instruments';
import { getQuotes } from '@/lib/upstox';
import { isMarketOpen } from '@/lib/time';
import { yahooQuotes } from '@/lib/yahoo';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const blocked = await guard(req); if (blocked) return blocked;
  const syms = (req.nextUrl.searchParams.get('symbols') ?? '').toUpperCase().split(',').filter(Boolean);
  if (!syms.length || syms.length > 100 || !syms.every(s => SYMBOL_RE.test(s))) return json({ error: 'Invalid symbols' }, 400);
  try {
    let uni: Awaited<ReturnType<typeof getFnoUniverse>> = [];
    try { uni = await getFnoUniverse(); } catch { uni = []; }
    // one shared, 4-second-cached request for the whole universe, regardless of how many visitors poll
    const marketOpen = isMarketOpen();
    let q = new Map<string, any>();
    if (uni.length) {
      try { q = await getQuotes(uni.map(u => u.key), marketOpen ? 1000 : 300000); } catch { q = new Map(); }
    }
    const bySym = new Map(uni.map(u => [u.symbol, u.key]));
    const out: Record<string, { ltp: number; changePct: number; providerTimestamp: number | null; receivedAt: number }> = {};
    for (const s of syms) {
      const k = bySym.get(s);
      const v = k ? q.get(k) : undefined;
      if (v) out[s] = { ltp: v.ltp, changePct: v.changePct, providerTimestamp: v.providerTimestamp ?? null, receivedAt: v.receivedAt };
    }
    const missing = syms.filter(symbol => !out[symbol]);
    if (missing.length) {
      const yahoo = await yahooQuotes(missing.map(symbol => `${symbol}.NS`));
      for (const symbol of missing) {
        const quote = yahoo.get(`${symbol}.NS`);
        if (quote) out[symbol] = { ltp: quote.ltp, changePct: quote.changePct, providerTimestamp: quote.providerTimestamp, receivedAt: quote.receivedAt };
      }
    }
    const at = Object.values(out).reduce<number | null>((oldest, quote) =>
      oldest == null ? quote.receivedAt : Math.min(oldest, quote.receivedAt), null);
    const coverage = syms.length ? Object.keys(out).length / syms.length : 0;
    return json({ at, coverage, quotes: out });
  } catch (e) {
    return errorResponse(e);
  }
}
