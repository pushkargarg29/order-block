import { gunzipSync } from 'zlib';
import { memo } from './cache';
import { unstable_cache } from 'next/cache';

export type Instrument = { symbol: string; name: string; key: string; lot: number; futKey: string | null; futExpiry: number | null };
const URL = 'https://assets.upstox.com/market-quote/instruments/exchange/NSE.json.gz';

export const INDEX = { NIFTY: 'NSE_INDEX|Nifty 50', BANKNIFTY: 'NSE_INDEX|Nifty Bank', VIX: 'NSE_INDEX|India VIX' } as const;

async function load(): Promise<Instrument[]> {
  const res = await fetch(URL, { cache: 'no-store', signal: AbortSignal.timeout(25000) });
  if (!res.ok) throw new Error(`instrument list HTTP ${res.status}`);
  const rows: any[] = JSON.parse(gunzipSync(Buffer.from(await res.arrayBuffer())).toString('utf8'));
  // roll to next month when near-month expires within ~1 day (expiry-day OI collapses)
  const cutoff = Date.now() + 36 * 3600000;
  const fut = new Map<string, { symbol: string; lot: number; key: string; exp: number }>();
  for (const r of rows) {
    if (r.segment !== 'NSE_FO' || r.instrument_type !== 'FUT' || typeof r.underlying_key !== 'string' || !r.underlying_key.startsWith('NSE_EQ|')) continue;
    const exp = +r.expiry || 0;
    if (exp && exp < Date.now() - 86400000) continue;
    const cur = fut.get(r.underlying_key);
    const better = !cur || (exp >= cutoff && (cur.exp < cutoff || exp < cur.exp)) || (cur.exp < cutoff && exp > cur.exp);
    if (better) fut.set(r.underlying_key, { symbol: r.underlying_symbol || r.asset_symbol, lot: r.lot_size || 0, key: r.instrument_key, exp });
  }
  const list: Instrument[] = [];
  for (const r of rows) {
    if (r.segment !== 'NSE_EQ' || r.instrument_type !== 'EQ' || typeof r.instrument_key !== 'string' || !r.instrument_key.startsWith('NSE_EQ|')) continue;
    const symbol = typeof r.trading_symbol === 'string' ? r.trading_symbol.toUpperCase() : '';
    if (!symbol) continue;
    const future = fut.get(r.instrument_key);
    if (!future) continue;
    list.push({
      symbol, name: typeof r.name === 'string' && r.name ? r.name : symbol,
      key: r.instrument_key, lot: future.lot, futKey: future.key, futExpiry: future.exp
    });
  }
  list.sort((a, b) => a.symbol.localeCompare(b.symbol));
  if (list.length < 50) throw new Error('Unexpected instrument master format');
  return list;
}

/** NSE equities with active stock futures. Cached 6h. */
const loadShared = () => process.env.NEXT_RUNTIME === 'nodejs'
  ? unstable_cache(load, ['stoclio-fno-universe-v10'], { revalidate: 21600 })()
  : load();
export const getFnoUniverse = () => memo('universe', 6 * 3600000, loadShared);
export async function findSymbol(symbol: string) { return (await getFnoUniverse()).find(i => i.symbol === symbol.toUpperCase()); }
