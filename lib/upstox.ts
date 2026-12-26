/** Upstox REST client: rate-limited, cached. Token is read server-side only. */
import { createHash } from 'node:crypto';
import { INTRADAY_MINUTES, type Candle, type Timeframe, type OptionWalls } from './types';
import { hasMarketSessionStartedToday, istDate, istDateMinus, istDayNum, isMarketOpen } from './time';
import { acquire } from './ratelimit';
import { memo } from './cache';
import { unstable_cache } from 'next/cache';
import { intradayBucket, resample } from './indicators';
import { markProviderCooldown, providerCooldownRemainingMs } from './provider-cooldown';
import { providerRequestFailed, providerRequestStarted, providerRequestSucceeded } from './platform-health';
import { TODAY_5M_CACHE_MS, today5mCacheMs } from './refresh-policy';
import type { OptionContract, OptionRight } from './options';

const BASE = 'https://api.upstox.com';
const MAX_RETRY_AFTER_MS = 5000;
export class UpstoxError extends Error {
  constructor(message: string, public status = 502, public retryAfterSeconds?: number) { super(message); }
}

export function retryAfterMs(header: string | null, now = Date.now()): number {
  const seconds = header ? Number(header) : NaN;
  const date = header && !Number.isFinite(seconds) ? Date.parse(header) : NaN;
  return Number.isFinite(seconds) ? Math.max(0, seconds * 1000) : Number.isFinite(date) ? Math.max(0, date - now) : 0;
}

export function retryDelay(header: string | null, attempt: number, now = Date.now()): number | null {
  const retryAfter = retryAfterMs(header, now);
  if (retryAfter > MAX_RETRY_AFTER_MS) return null;
  return Math.max(retryAfter, Math.min(1000 * (2 ** attempt), MAX_RETRY_AFTER_MS));
}

function sharedData<T>(key: string, revalidate: number, load: () => Promise<T>): Promise<T> {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return load();
  return unstable_cache(load, ['stoclio-v6', key], { revalidate })();
}

function token(): string {
  const t = process.env.MARKET_DATA_ACCESS_TOKEN ?? process.env.UPSTOX_ACCESS_TOKEN;
  if (!t) throw new UpstoxError('Live market data is not configured on the server.', 503);
  return t;
}

export async function get(bucket: string, path: string, attempt = 0): Promise<any> {
  const startedAt = providerRequestStarted();
  let cooldownMs = providerCooldownRemainingMs(bucket);
  if (cooldownMs > 0) throw rateLimitedError(cooldownMs);
  await acquire(bucket);
  cooldownMs = providerCooldownRemainingMs(bucket);
  if (cooldownMs > 0) throw rateLimitedError(cooldownMs);
  const res = await fetch(BASE + path, { headers: { Authorization: `Bearer ${token()}`, Accept: 'application/json' }, cache: 'no-store', signal: AbortSignal.timeout(15000) });
  if (res.status === 429) {
    providerRequestFailed(bucket);
    const retryHeader = res.headers.get('retry-after');
    const providerDelayMs = retryAfterMs(retryHeader);
    if (providerDelayMs > 0) markProviderCooldown(bucket, providerDelayMs);
    const backoff = attempt < 3 ? retryDelay(retryHeader, attempt) : null;
    if (backoff != null) {
      await new Promise(r => setTimeout(r, backoff + Math.random() * 250));
      return get(bucket, path, attempt + 1);
    }
    console.error(`[stoclio] provider rate limit requires a longer cooldown for ${path.split('?')[0]}`);
    cooldownMs = providerCooldownRemainingMs(bucket) || providerDelayMs;
    throw new UpstoxError(
      'Market data is rate-limited right now. Please retry shortly.',
      503,
      Math.ceil(cooldownMs / 1000) || undefined
    );
  }
  if (!res.ok) {
    providerRequestFailed(bucket);
    if (res.status === 401) { console.error('[stoclio] data provider rejected the access token (401)'); throw new UpstoxError('Live market data connection needs to be renewed.', 503); }
    console.error(`[stoclio] data provider HTTP ${res.status} for ${path.split('?')[0]}`);
    throw new UpstoxError('Live market data is temporarily unavailable. Please retry shortly.', 502);
  }

  function rateLimitedError(retryMs: number): UpstoxError {
    return new UpstoxError(
      'Market data is rate-limited right now. Please retry shortly.',
      503,
      Math.ceil(retryMs / 1000) || undefined
    );
  }
  providerRequestSucceeded(bucket, startedAt);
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
async function fetchHistory(key: string, unit: 'minutes' | 'hours' | 'days', interval: number, days: number): Promise<Candle[]> {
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

/** Share expensive historical ranges across requests and server instances for the current trading day. */
export function getHistory(key: string, unit: 'minutes' | 'hours' | 'days', interval: number, days: number): Promise<Candle[]> {
  const id = `history:${key}:${unit}:${interval}:${days}:${istDate()}`;
  return memo(id, 20 * 3600000, () => sharedData(id, 72000, () => fetchHistory(key, unit, interval, days)));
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

/** Today's 5-minute candles: one shared request per stock serves 5m and larger resampled frames. */
export function getToday5m(key: string, ttl = TODAY_5M_CACHE_MS): Promise<Candle[]> {
  if (!hasMarketSessionStartedToday()) return Promise.resolve([]);
  const id = `intra5:${key}:${istDate()}`;
  const cacheTtl = today5mCacheMs(isMarketOpen(), ttl);
  return memo(id, cacheTtl, () => sharedData(id, Math.ceil(cacheTtl / 1000), async () =>
    parse(await get('intraday', `/v3/historical-candle/intraday/${enc(key)}/minutes/5`))));
}

/** Daily candles (420d) — history cached per day; today's bar is appended from a live quote by the caller. */
export const getDaily = (key: string) => dayHistory(key, 'days', 1, 420);

/** Deep daily history for single-symbol charts; keep universe scans on the shorter getDaily window. */
export const getDailyHistory = (key: string) => dayHistory(key, 'days', 1, 3650);

/** Intraday series: 5-minute candles are resampled into larger frames. */
export async function getCandles(key: string, tf: Timeframe, todayTtl?: number): Promise<Candle[]> {
  if (tf === '1d') return getDaily(key);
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

export type Quote = { key: string; ltp: number; change: number; changePct: number; open: number; high: number; low: number; prevClose: number; volume: number; oi: number; receivedAt: number; providerTimestamp: number | null };
const nonNegative = (value: unknown) => { const n = Number(value); return Number.isFinite(n) && n > 0 ? n : 0; };

async function fetchQuotes(keys: string[]): Promise<Map<string, Quote>> {
  const out = new Map<string, Quote>();
  for (let i = 0; i < keys.length; i += 450) {
    const chunk = keys.slice(i, i + 450);
    const raw = await get('quotes', `/v2/market-quote/quotes?instrument_key=${chunk.map(enc).join(',')}`);
    const data = raw?.data ?? {};
    const receivedAt = Date.now();
    for (const k of Object.keys(data)) {
      const q = data[k]; const token: string = typeof q.instrument_token === 'string' ? q.instrument_token : k;
      const ltp = Number(q.last_price), change = Number(q.net_change ?? 0), prev = ltp - change;
      if (!Number.isFinite(ltp) || ltp <= 0 || !Number.isFinite(change) || !Number.isFinite(prev) || prev <= 0) continue;
      const reported = Number(q.exchange_timestamp ?? q.timestamp ?? q.last_trade_time ?? 0);
      const providerTimestamp = Number.isFinite(reported) && reported > 0
        ? (reported > 10_000_000_000 ? reported : reported * 1000)
        : null;
      const quote: Quote = { key: k, ltp, change, changePct: (change / prev) * 100, open: nonNegative(q.ohlc?.open), high: nonNegative(q.ohlc?.high),
        low: nonNegative(q.ohlc?.low), prevClose: prev, volume: nonNegative(q.volume), oi: nonNegative(q.oi), receivedAt, providerTimestamp };
      out.set(k, quote);
      if (token !== k) out.set(token, { ...quote, key: token });
    }
  }
  return out;
}

/** Quotes with a short shared cache: many browsers polling = one upstream request. */
export async function getQuotes(keys: string[], ttl = 4000): Promise<Map<string, Quote>> {
  const sorted = Array.from(new Set(keys)).sort();
  const id = `quotes:${ttl}:${createHash('sha256').update(sorted.join(',')).digest('hex')}`;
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

/** Active stock-option contracts across all available expiries. */
export function getOptionContracts(underlyingKey: string): Promise<OptionContract[]> {
  const id = `option-contracts:${underlyingKey}`;
  return memo(id, 6 * 3600000, () => sharedData(id, 21600, async () => {
    const raw = await get('optionchain', `/v2/option/contract?instrument_key=${enc(underlyingKey)}`);
    const rows: unknown[] = Array.isArray(raw?.data) ? raw.data : [];
    const contracts: OptionContract[] = [];
    for (const value of rows) {
      if (!value || typeof value !== 'object') continue;
      const row = value as Record<string, unknown>;
      const expiry = typeof row.expiry === 'string' ? row.expiry : '';
      const strike = Number(row.strike_price);
      const key = typeof row.instrument_key === 'string' ? row.instrument_key : '';
      const right = row.instrument_type;
      const lotSize = Number(row.lot_size);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(expiry) || !Number.isFinite(strike) || strike <= 0 ||
        !key.startsWith('NSE_FO|') || (right !== 'CE' && right !== 'PE')) continue;
      contracts.push({
        expiry, strike, key, right: right as OptionRight,
        symbol: typeof row.trading_symbol === 'string' ? row.trading_symbol : key,
        lotSize: Number.isFinite(lotSize) ? lotSize : 0
      });
    }
    return contracts.sort((a, b) => a.expiry.localeCompare(b.expiry) || a.strike - b.strike || a.right.localeCompare(b.right));
  }));
}

/** Expiry-specific option chain; refresh quickly during market hours and retain closed-session data briefly. */
export function getOptionChain(underlyingKey: string, expiry: string): Promise<{ raw: unknown; at: number }> {
  const ttl = isMarketOpen() ? 5000 : 60000;
  const id = `option-chain:${underlyingKey}:${expiry}`;
  return memo(id, ttl, () => sharedData(id, Math.ceil(ttl / 1000), async () => ({
    raw: await get('optionchain', `/v2/option/chain?instrument_key=${enc(underlyingKey)}&expiry_date=${enc(expiry)}`),
    at: Date.now()
  })));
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
