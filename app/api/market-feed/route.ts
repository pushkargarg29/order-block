import { NextRequest } from 'next/server';
import { errorResponse, guard, json } from '@/lib/guard';
import { getFnoUniverse } from '@/lib/instruments';
import { getMarketFeedUrl } from '@/lib/upstox';
import { isMarketOpen } from '@/lib/time';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const blocked = await guard(req, 30, 'market-feed');
  if (blocked) return blocked;
  if (!isMarketOpen()) return json({ error: 'The live market feed is available during NSE market hours.' }, 409);
  try {
    const [url, universe] = await Promise.all([getMarketFeedUrl(), getFnoUniverse()]);
    return json({
      url,
      instruments: Object.fromEntries(universe.map(instrument => [instrument.symbol, instrument.key]))
    });
  } catch (error) {
    return errorResponse(error);
  }
}
