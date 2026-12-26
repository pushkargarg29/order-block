import { NextRequest } from 'next/server';
import { errorResponse, guard, json } from '@/lib/guard';
import { getQuotes } from '@/lib/upstox';
import { gunzipSync } from 'zlib';
import { memo } from '@/lib/cache';
import { isMarketOpen } from '@/lib/time';
import { yahooQuotes } from '@/lib/yahoo';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const INDEX_MASTERS = [
  'https://assets.upstox.com/market-quote/instruments/exchange/NSE.json.gz',
  'https://assets.upstox.com/market-quote/instruments/exchange/BSE.json.gz',
  'https://assets.upstox.com/market-quote/instruments/exchange/MCX.json.gz'
];

function normalized(value: unknown) {
  return typeof value === 'string' ? value.toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
}

async function indexKeys() {
  const rows: any[] = [];
  await Promise.all(INDEX_MASTERS.map(async url => {
    const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(25000) });
    if (!response.ok) return;
    const parsed = JSON.parse(gunzipSync(Buffer.from(await response.arrayBuffer())).toString('utf8'));
    if (Array.isArray(parsed)) rows.push(...parsed);
  }));

  const find = (aliases: string[]) => rows.find(row =>
    typeof row.instrument_key === 'string'
    && row.segment?.includes('INDEX')
    && aliases.some(alias => [row.trading_symbol, row.name, row.instrument_name, row.asset_symbol]
      .some(value => normalized(value).includes(normalized(alias))))
  )?.instrument_key as string | undefined;

  const commodity = (asset: string) => {
    const contracts = rows.filter(row =>
      row.segment === 'MCX_FO'
      && row.instrument_type === 'FUT'
      && normalized(row.asset_symbol) === normalized(asset)
    ).sort((a, b) => Number(a.expiry || 0) - Number(b.expiry || 0));
    return contracts.find(row => Number(row.expiry || 0) >= Date.now())?.instrument_key
      ?? contracts.at(-1)?.instrument_key as string | undefined;
  };

  return {
    nifty: find(['NIFTY50', 'NIFTY 50']),
    bank: find(['NIFTYBANK', 'NIFTY BANK']),
    sensex: find(['SENSEX', 'S&PBSESENSEX']),
    gold: commodity('GOLD'),
    silver: commodity('SILVER'),
    crude: commodity('CRUDEOIL')
  };
}

function quoteFor(quotes: Map<string, any>, key: string | undefined) {
  if (!key) return { ltp: null, changePct: null, providerTimestamp: null, receivedAt: null };
  const quote = quotes.get(key) ?? Array.from(quotes.values()).find(value => value.key === key);
  return quote
    ? { ltp: quote.ltp, changePct: quote.changePct, providerTimestamp: quote.providerTimestamp ?? null, receivedAt: quote.receivedAt ?? null }
    : { ltp: null, changePct: null, providerTimestamp: null, receivedAt: null };
}

export async function GET(req: NextRequest) {
  const blocked = await guard(req, 30, 'indices');
  if (blocked) return blocked;
  try {
    const marketOpen = isMarketOpen();
    let providerQuotes = new Map<string, any>();
    let keys: { nifty?: string; bank?: string; sensex?: string; gold?: string; silver?: string; crude?: string } = {};
    try {
      keys = await memo('stoclio:index-keys', 6 * 3600000, indexKeys);
      const requested = [keys.nifty, keys.bank, keys.sensex, keys.gold, keys.silver, keys.crude].filter((key): key is string => !!key);
      providerQuotes = requested.length ? await getQuotes(requested, marketOpen ? 1000 : 300000) : new Map();
    } catch {
      providerQuotes = new Map();
    }
    const yahoo = await yahooQuotes(['^NSEI', '^NSEBANK', '^BSESN', 'GC=F', 'SI=F', 'CL=F']);
    const providerOrFallback = (key: string | undefined, fallbackSymbol: string) => {
      if (key) {
        const provider = quoteFor(providerQuotes, key);
        if (provider.ltp != null) return provider;
      }
      const quote = yahoo.get(fallbackSymbol);
      return quote
        ? { ltp: quote.ltp, changePct: quote.changePct, providerTimestamp: quote.providerTimestamp, receivedAt: quote.receivedAt }
        : { ltp: null, changePct: null, providerTimestamp: null, receivedAt: null };
    };
    return json({
      nifty: providerOrFallback(keys.nifty, '^NSEI'),
      bank: providerOrFallback(keys.bank, '^NSEBANK'),
      sensex: providerOrFallback(keys.sensex, '^BSESN'),
      gold: providerOrFallback(keys.gold, 'GC=F'),
      silver: providerOrFallback(keys.silver, 'SI=F'),
      crude: providerOrFallback(keys.crude, 'CL=F'),
      marketStatus: marketOpen ? 'open' : 'closed',
      at: Date.now()
    });
  } catch (error) {
    return errorResponse(error);
  }
}
