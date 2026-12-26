export type YahooQuote = {
  ltp: number;
  changePct: number;
  providerTimestamp: number | null;
  receivedAt: number;
};

const chartUrl = (symbol: string) => `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1m&range=1d`;

export async function yahooQuote(symbol: string): Promise<YahooQuote | null> {
  const response = await fetch(chartUrl(symbol), {
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
    headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' }
  });
  if (!response.ok) return null;
  const payload = await response.json() as {
    chart?: { result?: Array<{ meta?: { regularMarketPrice?: number; chartPreviousClose?: number; previousClose?: number; regularMarketTime?: number }; timestamp?: number[] }> };
  };
  const result = payload.chart?.result?.[0];
  const meta = result?.meta;
  const ltp = Number(meta?.regularMarketPrice);
  if (!Number.isFinite(ltp) || ltp <= 0) return null;
  const previous = Number(meta?.chartPreviousClose ?? meta?.previousClose);
  const changePct = Number.isFinite(previous) && previous > 0 ? ((ltp - previous) / previous) * 100 : 0;
  const timestamps = result?.timestamp ?? [];
  const reported = Number(meta?.regularMarketTime ?? timestamps.at(-1) ?? 0);
  return {
    ltp,
    changePct,
    providerTimestamp: reported > 0 ? reported * 1000 : null,
    receivedAt: Date.now()
  };
}

export async function yahooQuotes(symbols: string[]) {
  const entries = await Promise.all(Array.from(new Set(symbols)).map(async symbol => [symbol, await yahooQuote(symbol)] as const));
  return new Map(entries.filter((entry): entry is readonly [string, YahooQuote] => entry[1] != null));
}

export async function yahooCandles(symbol: string, timeframe: '5m' | '15m' | '30m' | '1h' | '4h' | '1d') {
  const config = timeframe === '1d'
    ? { range: '10y', interval: '1d' }
    : timeframe === '5m'
      ? { range: '5d', interval: '5m' }
      : timeframe === '15m'
        ? { range: '1mo', interval: '15m' }
        : timeframe === '30m'
          ? { range: '3mo', interval: '30m' }
          : timeframe === '1h' || timeframe === '4h'
            ? { range: '3mo', interval: '60m' }
            : { range: '3mo', interval: '60m' };
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=${config.interval}&range=${config.range}`;
  const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' } });
  if (!response.ok) return [];
  const payload = await response.json() as {
    chart?: { result?: Array<{ timestamp?: number[]; indicators?: { quote?: Array<{ open?: Array<number | null>; high?: Array<number | null>; low?: Array<number | null>; close?: Array<number | null>; volume?: Array<number | null> }> } }> };
  };
  const result = payload.chart?.result?.[0];
  const quote = result?.indicators?.quote?.[0];
  if (!result?.timestamp || !quote) return [];
  const candles = result.timestamp.flatMap((timestamp, i) => {
    const o = quote.open?.[i], h = quote.high?.[i], l = quote.low?.[i], c = quote.close?.[i];
    if (![o, h, l, c].every(value => typeof value === 'number' && Number.isFinite(value))) return [];
    return [{ t: timestamp * 1000, o: o as number, h: h as number, l: l as number, c: c as number, v: Number(quote.volume?.[i] ?? 0) }];
  });
  if (timeframe !== '4h') return candles;
  const buckets = new Map<number, { t: number; o: number; h: number; l: number; c: number; v: number }>();
  for (const candle of candles) {
    const d = new Date(candle.t);
    const start = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours() >= 12 ? 12 : 8);
    const existing = buckets.get(start);
    if (!existing) buckets.set(start, candle);
    else buckets.set(start, { t: existing.t, o: existing.o, h: Math.max(existing.h, candle.h), l: Math.min(existing.l, candle.l), c: candle.c, v: existing.v + candle.v });
  }
  return Array.from(buckets.values()).sort((a, b) => a.t - b.t);
}
