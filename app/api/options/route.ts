import { NextRequest } from 'next/server';
import { errorResponse, guard, json, SYMBOL_RE } from '@/lib/guard';
import { findSymbol } from '@/lib/instruments';
import { isMarketOpen, istDate } from '@/lib/time';
import { parseOptionChain, summarizeOptionChain } from '@/lib/options';
import { getOptionChain, getOptionContracts } from '@/lib/upstox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

export async function GET(req: NextRequest) {
  const blocked = await guard(req);
  if (blocked) return blocked;

  const params = req.nextUrl.searchParams;
  const symbol = (params.get('symbol') ?? '').toUpperCase();
  const requestedExpiry = params.get('expiry') ?? '';
  if (!SYMBOL_RE.test(symbol)) return json({ error: 'Invalid symbol' }, 400);
  if (requestedExpiry && !/^\d{4}-\d{2}-\d{2}$/.test(requestedExpiry)) return json({ error: 'Invalid expiry date' }, 400);

  try {
    const instrument = await findSymbol(symbol);
    if (!instrument) return json({ error: 'Symbol is not an active NSE F&O stock' }, 404);
    const contracts = await getOptionContracts(instrument.key);
    const expiries = Array.from(new Set(contracts.map(contract => contract.expiry).filter(expiry => expiry >= istDate()))).sort();
    if (!expiries.length) return json({ error: `No active NSE option expiries are available for ${symbol}.` }, 404);
    const expiry = requestedExpiry || expiries[0];
    if (!expiries.includes(expiry)) return json({ error: `No active option contracts are available for ${symbol} on ${expiry}.` }, 404);

    const chain = await getOptionChain(instrument.key, expiry);
    const parsed = parseOptionChain(chain.raw);
    if (!parsed.rows.length) return json({ error: `No option-chain prices are available for ${symbol} on ${expiry}.` }, 503);
    const lotSize = contracts.find(contract => contract.expiry === expiry)?.lotSize || instrument.lot;

    return json({
      symbol,
      name: instrument.name,
      expiry,
      expiries,
      lotSize,
      spot: parsed.spot,
      rows: parsed.rows,
      metrics: summarizeOptionChain(parsed.rows, parsed.spot),
      marketOpen: isMarketOpen(),
      at: chain.at
    });
  } catch (error) {
    return errorResponse(error);
  }
}
