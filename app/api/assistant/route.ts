import { NextRequest } from 'next/server';
import { errorResponse, guard, json, SYMBOL_RE } from '@/lib/guard';
import { isTimeframe } from '@/lib/types';
import { getChart, getScan } from '@/lib/snapshot';
import { getFnoUniverse } from '@/lib/instruments';
import { getQuotes } from '@/lib/upstox';
import { answerMarketMovers, answerStoclioAI, marketScanIntent } from '@/lib/stoclio-ai';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 300;

export async function POST(req: NextRequest) {
  const blocked = await guard(req, 30, 'assistant');
  if (blocked) return blocked;
  const contentLength = Number(req.headers.get('content-length') ?? 0);
  if (contentLength > 4096) return json({ error: 'Request is too large.' }, 413);

  const body: unknown = await req.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'Invalid request.' }, 400);
  const payload = body as Record<string, unknown>;
  const question = typeof payload.question === 'string' ? payload.question.trim() : '';
  const symbol = typeof payload.symbol === 'string' ? payload.symbol.trim().toUpperCase() : '';
  const tf = payload.tf ?? '15m';
  if (!question || question.length > 500) return json({ error: 'Enter a question under 500 characters.' }, 400);
  if (symbol && !SYMBOL_RE.test(symbol)) return json({ error: 'Enter a valid stock symbol.' }, 400);
  if (!isTimeframe(tf)) return json({ error: 'Invalid timeframe.' }, 400);

  try {
    const scanIntent = marketScanIntent(question);
    if (scanIntent?.kind === 'gainers' || scanIntent?.kind === 'losers') {
      const universe = await getFnoUniverse();
      const quotes = await getQuotes(universe.map(stock => stock.key));
      const byKey = new Map(universe.map(stock => [stock.key, stock.symbol]));
      const movers = Array.from(quotes.values()).flatMap(quote => {
        const stockSymbol = byKey.get(quote.key);
        return stockSymbol ? [{ symbol: stockSymbol, ltp: quote.ltp, changePct: quote.changePct, receivedAt: quote.receivedAt }] : [];
      });
      return json({ answer: answerMarketMovers(question, movers, universe.length), at: Date.now() });
    }
    if (scanIntent?.kind === 'setups') {
      const scan = await getScan(tf);
      return json({ answer: answerStoclioAI(question, null, scan), tf: scan.tf, at: scan.at });
    }
    if (!symbol) return json({ answer: answerStoclioAI(question), at: Date.now() });
    const snapshot = await getChart(symbol, tf);
    if (!snapshot) return json({ error: 'That symbol is not in the active NSE F&O universe.' }, 404);
    return json({
      answer: answerStoclioAI(question, snapshot),
      symbol: snapshot.symbol,
      tf: snapshot.tf,
      at: snapshot.at
    });
  } catch (error) {
    return errorResponse(error);
  }
}
