'use client';
import { useEffect } from 'react';
import { isMarketOpen } from '@/lib/time';
import { decodeUpstoxFeed } from '@/lib/upstox-feed';
import { publishLiveQuote, setMarketFeedStatus } from './marketFeedStore';

type Authorization = { url: string; instruments: Record<string, string> };

export default function MarketFeedProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let disposed = false;
    let socket: WebSocket | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let marketTimer: ReturnType<typeof setInterval> | null = null;
    let flushTimer: ReturnType<typeof setTimeout> | null = null;
    let connecting = false;
    let retries = 0;
    let keyToSymbol: Record<string, string> = {};
    const pending = new Map<string, { ltp: number; cp: number; receivedAt: number; tradeAt: number }>();

    const flush = () => {
      flushTimer = null;
      for (const [key, quote] of pending) {
        const symbol = keyToSymbol[key];
        if (!symbol) continue;
        publishLiveQuote(symbol, {
          ltp: quote.ltp,
          changePct: quote.cp > 0 ? (quote.ltp / quote.cp - 1) * 100 : 0,
          receivedAt: quote.receivedAt,
          tradeAt: quote.tradeAt || quote.receivedAt
        });
      }
      pending.clear();
    };

    const scheduleRetry = () => {
      if (disposed || retryTimer || !isMarketOpen()) return;
      retries++;
      retryTimer = setTimeout(() => {
        retryTimer = null;
        void connect();
      }, Math.min(30000, 3000 * 2 ** Math.min(retries - 1, 4)));
    };

    const connect = async () => {
      if (disposed || connecting || socket || !isMarketOpen()) return;
      connecting = true;
      setMarketFeedStatus('connecting');
      try {
        const response = await fetch('/api/market-feed', { cache: 'no-store' });
        const body = await response.json() as Authorization & { error?: string };
        if (!response.ok) throw new Error(body.error || 'Live market feed authorization failed.');
        if (disposed || !isMarketOpen()) return;
        keyToSymbol = Object.fromEntries(Object.entries(body.instruments).map(([symbol, key]) => [key, symbol]));
        socket = new WebSocket(body.url);
        socket.binaryType = 'arraybuffer';
        socket.onopen = () => {
          if (disposed || !socket) return;
          retries = 0;
          setMarketFeedStatus('connected');
          const request = {
            guid: globalThis.crypto?.randomUUID?.() ?? `stoclio-${Date.now()}`,
            method: 'sub',
            data: { mode: 'ltpc', instrumentKeys: Object.keys(keyToSymbol) }
          };
          socket.send(new TextEncoder().encode(JSON.stringify(request)));
        };
        socket.onmessage = event => {
          if (!(event.data instanceof ArrayBuffer)) return;
          try {
            for (const tick of decodeUpstoxFeed(new Uint8Array(event.data))) {
              pending.set(tick.key, { ltp: tick.ltp, cp: tick.cp, receivedAt: tick.receivedAt, tradeAt: tick.tradeAt });
            }
            if (pending.size && !flushTimer) flushTimer = setTimeout(flush, 100);
          } catch (error) {
            console.error('[stoclio] could not decode the Upstox live feed', error);
          }
        };
        socket.onclose = () => {
          socket = null;
          connecting = false;
          setMarketFeedStatus(isMarketOpen() ? 'reconnecting' : 'closed');
          scheduleRetry();
        };
        socket.onerror = () => socket?.close();
      } catch (error) {
        if (!disposed) {
          console.error('[stoclio] Upstox market feed connection failed', error);
          setMarketFeedStatus('reconnecting');
        }
        connecting = false;
        scheduleRetry();
      } finally {
        if (!socket) connecting = false;
      }
    };

    const checkMarket = () => {
      if (isMarketOpen()) void connect();
      else if (socket) {
        socket.onclose = null;
        socket.close();
        socket = null;
        connecting = false;
        setMarketFeedStatus('closed');
      } else {
        setMarketFeedStatus('closed');
      }
    };

    checkMarket();
    marketTimer = setInterval(checkMarket, 15000);
    return () => {
      disposed = true;
      if (marketTimer) clearInterval(marketTimer);
      if (retryTimer) clearTimeout(retryTimer);
      if (flushTimer) clearTimeout(flushTimer);
      setMarketFeedStatus('closed');
      if (socket) {
        socket.onclose = null;
        socket.close();
      }
    };
  }, []);

  return children;
}
