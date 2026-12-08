/** Upstox REST client: rate-limited, cached. Token is read server-side only. */
import { createHash } from 'node:crypto';
import { INTRADAY_MINUTES, type Candle, type Timeframe, type OptionWalls } from './types';
import { hasMarketSessionStartedToday, istDate, istDateMinus, istDayNum, isMarketOpen } from './time';
import { acquire } from './ratelimit';
import { memo } from './cache';
import { unstable_cache } from 'next/cache';
import { intradayBucket, resample } from './indicators';

const BASE = 'https://api.upstox.com';
export class UpstoxError extends Error { constructor(message: string, public status = 502) { super(message); } }

function sharedData<T>(key: string, revalidate: number, load: () => Promise<T>): Promise<T> {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return load();
  return unstable_cache(load, ['stoclio-v6', key], { revalidate })();
}

function token(): string {
  const t = process.env.UPSTOX_ACCESS_TOKEN;
  if (!t) throw new UpstoxError('Live market data is not configured on the server.', 503);
  return t;
}

export async function get(bucket: string, path: string, attempt = 0): Promise<any> {
  await acquire(bucket);
  const res = await fetch(BASE + path, { headers: { Authorization: `Bearer ${token()}`, Accept: 'application/json' }, cache: 'no-store', signal: AbortSignal.timeout(15000) });
  if (res.status === 429 && attempt < 3) {
    const header = res.headers.get('retry-after');
    const seconds = header ? Number(header) : NaN;
    const date = header && !Number.isFinite(seconds) ? Date.parse(header) : NaN;
    const retryAfter = Number.isFinite(seconds) ? seconds * 1000 : Number.isFinite(date) ? Math.max(0, date - Date.now()) : 0;
    const backoff = Math.max(retryAfter, 1000 * (2 ** attempt)) + Math.random() * 250;
    await new Promise(r => setTimeout(r, backoff));
    return get(bucket, path, attempt + 1);
  }
  if (!res.ok) {
    if (res.status === 401) { console.error('[stoclio] data provider rejected the access token (401)'); throw new UpstoxError('Live market data connection needs to be renewed.', 503); }
    console.error(`[stoclio] data provider HTTP ${res.status} for ${path.split('?')[0]}`);
    throw new UpstoxError('Live market data is temporarily unavailable. Please retry shortly.', 502);
  }
  return res.json();
}

function parse(raw: any): Candle[] {
  const arr: any[] = raw?.data?.candles ?? [];
  return arr.map(r => ({ t: Date.parse(r[0]), o: +r[1], h: +r[2], l: +r[3], c: +r[4], v: +r[5] || 0, oi: r[6] != null ? +r[6] : undefined }))
    .filter(c => Number.isFinite(c.t) && c.t > 0 && [c.o, c.h, c.l, c.c].every(p => Number.isFinite(p) && p > 0) &&
      c.h >= Math.max(c.o, c.c, c.l) && c.l <= Math.min(c.o, c.c, c.h)).sort((a, b) => a.t - b.t);
}

const enc = encodeURIComponent;
/** Raw range fetch from the historical API, windowed to Upstox's per-request limits. */
export async function getHistory(key: string, unit: 'minutes' | 'hours' | 'days', interval: number, days: number): Promise<Candle[]> {
  const win = unit === 'days' ? 3600 : unit === 'hours' ? 85 : interval <= 15 ? 28 : 85;
  const out = new Map<number, Candle>();
  let end = Date.now();
  let remaining = days;
  while (remaining > 0) {
    const span = Math.min(win, remaining);
    const raw = await get('historical', `/v3/historical-candle/${enc(key)}/${unit}/${interval}/${istDate(new Date(end))}/${istDateMinus(span - 1, end)}`);
    for (const c of parse(raw)) out.set(c.t, c);
    end -= span * 86400000; remaining -= span;
  }
  return Array.from(out.values()).sort((a, b) => a.t - b.t);
}

/** History up to yesterday: cached for the whole IST day (1 request per stock per day). */
function dayHistory(key: string, unit: 'minutes' | 'days', interval: number, days: number) {
  const id = `hist:${key}:${unit}:${interval}:${days}:${istDate()}`;
  const load = async () => {
    const today = istDayNum(Date.now());
    return (await getHistory(key, unit, interval, days)).filter(c => istDayNum(c.t) < today);
  };
  return memo(id, 20 * 3600000, () => sharedData(id, 72000, load));
}

/** Today's 1-minute candles, shared by 1m scans and charts. */
export function getToday1m(key: string): Promise<Candle[]> {
  if (!hasMarketSessionStartedToday()) return Promise.resolve([]);
  const id = `intra1:${key}:${istDate()}`;
  const cacheTtl = isMarketOpen() ? 15000 : 1800000;
  return memo(id, cacheTtl, () => sharedData(id, Math.ceil(cacheTtl / 1000), async () =>
    parse(await get('intraday', `/v3/historical-candle/intraday/${enc(key)}/minutes/1`))));
}

/** Today's 5-minute candles: one shared request per stock serves 5m and larger resampled frames. */
export function getToday5m(key: string, ttl = 240000): Promise<Candle[]> {
  if (!hasMarketSessionStartedToday()) return Promise.resolve([]);
  const id = `intra5:${key}:${istDate()}`;
  const cacheTtl = isMarketOpen() ? Math.min(ttl, 60000) : 1800000;
  return memo(id, cacheTtl, () => sharedData(id, Math.ceil(cacheTtl / 1000), async () =>
    parse(await get('intraday', `/v3/historical-candle/intraday/${enc(key)}/minutes/5`))));
}

/** Daily candles (420d) — history cached per day; today's bar is appended from a live quote by the caller. */
export const getDaily = (key: string) => dayHistory(key, 'days', 1, 420);

/** Deep daily history for single-symbol charts; keep universe scans on the shorter getDaily window. */
export const getDailyHistory = (key: string) => dayHistory(key, 'days', 1, 3650);

/** Intraday series: 1m uses native candles; larger frames resample cached 5m candles. */
export async function getCandles(key: string, tf: Timeframe, todayTtl?: number): Promise<Candle[]> {
  if (tf === '1d') return getDaily(key);
  if (tf === '1m') {
    const [hist, today] = await Promise.all([
      dayHistory(key, 'minutes', 1, 28),
      getToday1m(key).catch(error => {
        console.error('[stoclio] 1-minute intraday candles unavailable', { key, error });
        return [] as Candle[];
      })
    ]);
    const m = new Map<number, Candle>(); for (const c of hist) m.set(c.t, c); for (const c of today) m.set(c.t, c);
    return Array.from(m.values()).sort((a, b) => a.t - b.t).slice(-6000);
  }
  const historyDays = tf === '4h' ? 56 : 28;
  const [hist, today] = await Promise.all([
    dayHistory(key, 'minutes', 5, historyDays),
    getToday5m(key, todayTtl).catch(error => {
      console.error('[stoclio] 5-minute intraday candles unavailable', { key, error });
      return [] as Candle[];
    })
  ]);
  const m = new Map<number, Candle>(); for (const c of hist) m.set(c.t, c); for (const c of today) m.set(c.t, c);
  const five = Array.from(m.values()).sort((a, b) => a.t - b.t);
  if (tf === '5m') return five.slice(-1200);
  return resample(five, intradayBucket(INTRADAY_MINUTES[tf] * 60000));
}

/** Patch the forming bar with the latest traded price (keeps analysis live between candle refreshes). */
export function patchLast(c: Candle[], ltp: number | undefined, tf: Timeframe, dayOhlc?: { o: number; h: number; l: number; v: number }, now = Date.now()): Candle[] {
  if (!ltp || !c.length) return c;
  const out = c.slice();
  if (tf === '1d') {
    if (!hasMarketSessionStartedToday(new Date(now))) return out;
    const last = out[out.length - 1];
    const today = istDayNum(now);
    if (istDayNum(last.t) < today && dayOhlc && dayOhlc.o > 0) out.push({ t: Date.parse(istDate(new Date(now)) + 'T00:00:00+05:30'), o: dayOhlc.o, h: Math.max(dayOhlc.h, ltp), l: Math.min(dayOhlc.l, ltp), c: ltp, v: dayOhlc.v });
    else if (istDayNum(last.t) === today) out[out.length - 1] = { ...last, c: ltp, h: Math.max(last.h, ltp), l: Math.min(last.l, ltp) };
    return out;
  }
  if (!isMarketOpen(new Date(now))) return out;
  const last = out[out.length - 1];
  const bucket = intradayBucket(INTRADAY_MINUTES[tf] * 60000);
  if (istDayNum(last.t) !== istDayNum(now) || bucket(last.t) !== bucket(now)) return out;
  out[out.length - 1] = { ...last, c: ltp, h: Math.max(last.h, ltp), l: Math.min(last.l, ltp) };
  return out;
}

export type Quote = { key: string; ltp: number; change: number; changePct: number; open: number; high: number; low: number; prevClose: number; volume: number; oi: number; receivedAt: number };
const nonNegative = (value: unknown) => { const n = Number(value); return Number.isFinite(n) && n > 0 ? n : 0; };

async function fetchQuotes(keys: string[]): Promise<Map<string, Quote>> {
  const out = new Map<string, Quote>();
  for (let i = 0; i < keys.length; i += 450) {
    const chunk = keys.slice(i, i + 450);
    const raw = await get('quotes', `/v2/market-quote/quotes?instrument_key=${chunk.map(enc).join(',')}`);
    const data = raw?.data ?? {};
    const receivedAt = Date.now();
    for (const k of Object.keys(data)) {
      const q = data[k]; const key: string = q.instrument_token ?? k;
      const ltp = Number(q.last_price), change = Number(q.net_change ?? 0), prev = ltp - change;
      if (!Number.isFinite(ltp) || ltp <= 0 || !Number.isFinite(change) || !Number.isFinite(prev) || prev <= 0) continue;
      out.set(key, { key, ltp, change, changePct: (change / prev) * 100, open: nonNegative(q.ohlc?.open), high: nonNegative(q.ohlc?.high),
        low: nonNegative(q.ohlc?.low), prevClose: prev, volume: nonNegative(q.volume), oi: nonNegative(q.oi), receivedAt });
    }
  }
  return out;
}

/** Quotes with a short shared cache: many browsers polling = one upstream request. */
export async function getQuotes(keys: string[], ttl = 4000): Promise<Map<string, Quote>> {
  const sorted = Array.from(new Set(keys)).sort();
  const id = `quotes:${createHash('sha256').update(sorted.join(',')).digest('hex')}`;
  return memo(id, ttl, async () => {
    const rows = await sharedData(id, Math.max(1, Math.ceil(ttl / 1000)), async () => Array.from((await fetchQuotes(sorted)).values()));
    return new Map(rows.map(quote => [quote.key, quote]));
  });
}

/** Short-lived authorized URL for the browser's Upstox V3 market-data connection. */
export async function getMarketFeedUrl(): Promise<string> {
  const raw = await get('marketfeed', '/v3/feed/market-data-feed/authorize');
  const value = raw?.data?.authorized_redirect_uri;
  if (typeof value !== 'string') throw new UpstoxError('Upstox did not return a market-feed URL.', 502);
  let url: URL;
  try { url = new URL(value); } catch { throw new UpstoxError('Upstox returned an invalid market-feed URL.', 502); }
  if (url.protocol !== 'wss:' || !/(^|\.)upstox\.com$/i.test(url.hostname)) {
    throw new UpstoxError('Upstox returned an untrusted market-feed URL.', 502);
  }
  return url.toString();
}

/** Monthly option chain → OI walls, PCR, max pain, ATM IV. Cached 10 min. */
export function getOptionWalls(underlyingKey: string): Promise<OptionWalls | null> {
  const id = `oc:${underlyingKey}`;
  return memo(id, 600000, () => sharedData(id, 600, async () => {
    const raw = await get('optionchain', `/v2/option/chain?instrument_key=${enc(underlyingKey)}&expiry_date=current_month`);
    const rows: any[] = raw?.data ?? [];
    if (!rows.length) return null;
    const spot = +rows[0].underlying_spot_price;
    const strikes = rows.map(r => ({
      k: +r.strike_price,
      cOi: +(r.call_options?.market_data?.oi ?? 0), cPrev: +(r.call_options?.market_data?.prev_oi ?? 0), cIv: +(r.call_options?.option_greeks?.iv ?? 0),
      pOi: +(r.put_options?.market_data?.oi ?? 0), pPrev: +(r.put_options?.market_data?.prev_oi ?? 0), pIv: +(r.put_options?.option_greeks?.iv ?? 0)
    })).filter(s => Number.isFinite(s.k)).sort((a, b) => a.k - b.k);
    const above = strikes.filter(s => s.k >= spot), below = strikes.filter(s => s.k <= spot);
    const cw = above.reduce<typeof strikes[0] | null>((m, s) => (!m || s.cOi > m.cOi ? s : m), null);
    const pw = below.reduce<typeof strikes[0] | null>((m, s) => (!m || s.pOi > m.pOi ? s : m), null);
    const tC = strikes.reduce((a, s) => a + s.cOi, 0), tP = strikes.reduce((a, s) => a + s.pOi, 0);
    let maxPain: number | null = null, best = Infinity;
    for (const K of strikes) {
      let pain = 0; for (const s of strikes) pain += s.cOi * Math.max(0, K.k - s.k) + s.pOi * Math.max(0, s.k - K.k);
      if (pain < best) { best = pain; maxPain = K.k; }
    }
    const atm = strikes.reduce((m, s) => (Math.abs(s.k - spot) < Math.abs(m.k - spot) ? s : m), strikes[0]);
    const ivs = [atm.cIv, atm.pIv].filter(v => v > 0);
    return {
      expiry: String(rows[0].expiry ?? ''), spot,
      callWall: cw && cw.cOi > 0 ? cw.k : null, callWallOi: cw?.cOi ?? 0, putWall: pw && pw.pOi > 0 ? pw.k : null, putWallOi: pw?.pOi ?? 0,
      pcr: tC ? tP / tC : null, maxPain, atmIv: ivs.length ? ivs.reduce((a, b) => a + b, 0) / ivs.length : null,
      topCalls: [...strikes].sort((a, b) => b.cOi - a.cOi).slice(0, 3).map(s => ({ strike: s.k, oi: s.cOi, chgOi: s.cOi - s.cPrev })),
      topPuts: [...strikes].sort((a, b) => b.pOi - a.pOi).slice(0, 3).map(s => ({ strike: s.k, oi: s.pOi, chgOi: s.pOi - s.pPrev }))
    };
  }));
}

/** Previous-session futures OI (from futures daily candles). Cached for the IST day. */
export function getPrevFutOi(futKey: string): Promise<number | null> {
  const id = `prevoi:${futKey}:${istDate()}`;
  return memo(id, 20 * 3600000, () => sharedData(id, 72000, async () => {
    const raw = await get('historical', `/v3/historical-candle/${enc(futKey)}/days/1/${istDate()}/${istDateMinus(12)}`);
    const today = istDayNum(Date.now());
    const prior = parse(raw).filter(c => istDayNum(c.t) < today && c.oi != null);
    return prior.length ? (prior[prior.length - 1].oi as number) : null;
  }));
}
