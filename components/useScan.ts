'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import type { ScanResult, Timeframe } from '@/lib/types';
import { isMarketOpen } from '@/lib/time';
import { useTimeframe } from './TimeframeProvider';
import { getLiveQuote, subscribeLiveQuotes, useMarketFeedStatus, type LiveQuote } from './marketFeedStore';
import { scanErrorMessage } from '@/lib/scan-health';
import { scanRefreshMs } from '@/lib/refresh-policy';

/**
 * Shared scan store: every component asking for the same timeframe shares ONE request
 * and ONE timeframe-aware refresh timer (homepage hero, leaders, 3D universe, pulse strip…).
 */
type Entry = { data: ScanResult | null; error: string | null; loading: boolean; retryAt: number; inflight: Promise<void> | null; subs: Set<() => void>; timer: ReturnType<typeof setInterval> | null };
const store = new Map<Timeframe, Entry>();

function isScanFor(value: unknown, tf: Timeframe): value is ScanResult {
  if (!value || typeof value !== 'object') return false;
  const scan = value as Partial<ScanResult>;
  return scan.tf === tf && Number.isFinite(scan.at) && Array.isArray(scan.rows);
}

function entry(tf: Timeframe): Entry {
  let e = store.get(tf);
  if (!e) { e = { data: null, error: null, loading: true, retryAt: 0, inflight: null, subs: new Set(), timer: null }; store.set(tf, e); }
  return e;
}
const notify = (e: Entry) => e.subs.forEach(f => f());

function load(tf: Timeframe): Promise<void> {
  const e = entry(tf);
  if (e.retryAt > Date.now()) return Promise.resolve();
  if (e.inflight) return e.inflight;
  e.inflight = (async () => {
    try {
      const r = await fetch(`/api/scan?tf=${tf}`, { signal: AbortSignal.timeout(240000) });
      const body: unknown = await r.json().catch(() => null);
      if (!r.ok) {
        const seconds = Number(r.headers.get('Retry-After'));
        e.retryAt = Date.now() + (Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : 30000);
        const message = body && typeof body === 'object' && 'error' in body && typeof body.error === 'string'
          ? body.error
          : 'Market data is temporarily unavailable.';
        throw new Error(message);
      }
      if (!isScanFor(body, tf)) throw new Error(`Market data response did not match the selected ${tf.toUpperCase()} timeframe.`);
      e.data = body; e.error = null;
      e.retryAt = 0;
      try { localStorage.setItem(`stoclio:scan:${tf}`, JSON.stringify(body)); } catch { /* storage full or disabled */ }
    } catch (err) {
      if (e.retryAt <= Date.now()) e.retryAt = Date.now() + 30000;
      e.error = scanErrorMessage(err);
    }
    finally { e.loading = false; e.inflight = null; notify(e); }
  })();
  return e.inflight;
}

/** Seed the shared store with server-rendered data (called during render; safe & idempotent). */
export function seedScan(tf: Timeframe, data: ScanResult | null | undefined) {
  if (!data || data.tf !== tf) return;
  const e = entry(tf);
  if (!e.data || e.data.at < data.at) { e.data = data; e.loading = false; e.error = null; }
}

/** Start loading a timeframe in the background (e.g. on idle) so later pages open instantly. */
export const prefetchScan = (tf: Timeframe) => { const e = entry(tf); if (!e.data || Date.now() - e.data.at > scanRefreshMs(tf)) load(tf); };

function restore(tf: Timeframe) {
  const e = entry(tf);
  if (e.data) return;
  try {
    const raw = localStorage.getItem(`stoclio:scan:${tf}`);
    if (!raw) return;
    const d = JSON.parse(raw) as ScanResult;
    if (isScanFor(d, tf) && d.at <= Date.now() && Date.now() - d.at < 3 * 86400000) { e.data = d; e.loading = false; notify(e); }
  } catch { /* ignore */ }
}

/** Server-rendered scan provided to every consumer on the page (identical on server and first client render). */
export const ScanSeedContext = createContext<ScanResult | null>(null);

export function useScan(tf: Timeframe, initial?: ScanResult | null) {
  const ctx = useContext(ScanSeedContext);
  const [, , hydrated] = useTimeframe();
  const init = initial && initial.tf === tf ? initial : ctx && ctx.tf === tf ? ctx : null;
  if (typeof window === 'undefined') {
    // server render: never read the shared module store (it may hold another request's data)
    return { data: init, error: null as string | null, loading: !init, reload: () => Promise.resolve() };
  }
  seedScan(tf, init);
  const [, force] = useState(0);
  useEffect(() => {
    if (!hydrated) return;
    const e = entry(tf);
    const sub = () => force(x => x + 1);
    e.subs.add(sub);
    restore(tf); // last-seen data from this browser shows instantly while fresh data loads
    if (!e.data || Date.now() - e.data.at > scanRefreshMs(tf)) load(tf);
    if (!e.timer) e.timer = setInterval(() => {
      if (document.visibilityState === 'visible' && (isMarketOpen() || !e.data || !!e.error)) load(tf);
    }, scanRefreshMs(tf));
    force(x => x + 1);
    return () => { e.subs.delete(sub); if (!e.subs.size && e.timer) { clearInterval(e.timer); e.timer = null; } };
  }, [tf, hydrated]);
  const e = entry(tf);
  return { data: e.data, error: e.error, loading: e.loading && !e.data, reload: () => load(tf) };
}

/** Uses the live stream when connected and a periodic quote poll as a fallback. */
export function useLiveQuotes(symbols: string[]) {
  const [q, setQ] = useState<Record<string, LiveQuote>>({});
  const feedStatus = useMarketFeedStatus();
  const key = Array.from(new Set(symbols)).join(',');
  useEffect(() => {
    if (!key) return;
    let stop = false;
    const watched = key.split(',');
    const syncStream = () => {
      const live: Record<string, LiveQuote> = {};
      for (const symbol of watched) {
        const quote = getLiveQuote(symbol);
        if (quote) live[symbol] = quote;
      }
      if (!stop && Object.keys(live).length) setQ(previous => ({ ...previous, ...live }));
    };
    const unsubscribe = subscribeLiveQuotes(watched, syncStream);
    syncStream();
    const tick = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const chunks = Array.from({ length: Math.ceil(watched.length / 100) }, (_, i) => watched.slice(i * 100, (i + 1) * 100));
        const results = await Promise.all(chunks.map(async (chunk): Promise<Record<string, LiveQuote>> => {
          const r = await fetch(`/api/quotes?symbols=${encodeURIComponent(chunk.join(','))}`);
          if (!r.ok) return {};
          const j = await r.json();
          const quotes = j.quotes && typeof j.quotes === 'object' ? j.quotes as Record<string, { ltp?: number; changePct?: number }> : {};
          const receivedAt = Number(j.at) || Date.now();
          return Object.fromEntries(Object.entries(quotes).flatMap(([symbol, quote]) =>
            Number.isFinite(quote.ltp) && Number.isFinite(quote.changePct)
              ? [[symbol, { ltp: quote.ltp as number, changePct: quote.changePct as number, receivedAt }]]
              : [])) as Record<string, LiveQuote>;
        }));
        if (!stop) setQ(previous => {
          const next = { ...previous };
          for (const [symbol, quote] of Object.entries(Object.assign({}, ...results) as Record<string, LiveQuote>)) {
            if (!next[symbol] || quote.receivedAt >= next[symbol].receivedAt) next[symbol] = quote;
          }
          for (const symbol of watched) {
            const quote = getLiveQuote(symbol);
            if (quote && (!next[symbol] || quote.receivedAt >= next[symbol].receivedAt)) next[symbol] = quote;
          }
          return next;
        });
      } catch { /* ignore */ }
    };
    tick();
    const id = setInterval(() => {
      if (isMarketOpen() && feedStatus !== 'connected') void tick();
    }, 1000);
    return () => { stop = true; clearInterval(id); unsubscribe(); };
  }, [key, feedStatus]);
  return q;
}
