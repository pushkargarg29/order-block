import { useSyncExternalStore } from 'react';

export type LiveQuote = { ltp: number; changePct: number; receivedAt: number; tradeAt?: number };
export type MarketFeedStatus = 'closed' | 'connecting' | 'connected' | 'reconnecting';
type Listener = () => void;

const quotes = new Map<string, LiveQuote>();
const listeners = new Map<string, Set<Listener>>();
const statusListeners = new Set<Listener>();
let feedStatus: MarketFeedStatus = 'closed';

export function setMarketFeedStatus(status: MarketFeedStatus) {
  if (feedStatus === status) return;
  feedStatus = status;
  statusListeners.forEach(listener => listener());
}

export function useMarketFeedStatus() {
  return useSyncExternalStore(
    listener => { statusListeners.add(listener); return () => statusListeners.delete(listener); },
    () => feedStatus,
    () => 'closed'
  );
}

export function publishLiveQuote(symbol: string, quote: LiveQuote) {
  quotes.set(symbol, quote);
  listeners.get(symbol)?.forEach(listener => listener());
}

export function getLiveQuote(symbol: string) {
  return quotes.get(symbol);
}

export function subscribeLiveQuotes(symbols: string[], listener: Listener) {
  for (const symbol of symbols) {
    const subscribers = listeners.get(symbol) ?? new Set<Listener>();
    subscribers.add(listener);
    listeners.set(symbol, subscribers);
  }
  return () => {
    for (const symbol of symbols) {
      const subscribers = listeners.get(symbol);
      subscribers?.delete(listener);
      if (!subscribers?.size) listeners.delete(symbol);
    }
  };
}
