import { NextRequest } from 'next/server';
import { errorResponse, guard, json } from '@/lib/guard';
import { getQuotes } from '@/lib/upstox';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const NIFTY = 'NSE_INDEX|Nifty 50';
const BANK_NIFTY = 'NSE_INDEX|Nifty Bank';
const SENSEX_KEYS = ['BSE_INDEX|SENSEX', 'BSE_INDEX|S&P BSE SENSEX', 'BSE_INDEX|Sensex'];

export async function GET(req: NextRequest) {
  const blocked = await guard(req, 30, 'indices');
  if (blocked) return blocked;
  try {
    const quotes = await getQuotes([NIFTY, BANK_NIFTY, ...SENSEX_KEYS]);
    const sensexKey = SENSEX_KEYS.find(key => quotes.has(key));
    const map = (key: string) => {
      const quote = quotes.get(key);
      return quote ? { ltp: quote.ltp, changePct: quote.changePct } : { ltp: null, changePct: null };
    };
    return json({
      nifty: map(NIFTY),
      bank: map(BANK_NIFTY),
      sensex: sensexKey ? map(sensexKey) : { ltp: null, changePct: null },
      at: Date.now()
    });
  } catch (error) {
    return errorResponse(error);
  }
}
