import { NextRequest } from 'next/server';
import { cachedJson, errorResponse, guard, json } from '@/lib/guard';
import { getTop } from '@/lib/snapshot';
import { isMarketOpen } from '@/lib/time';
import { isTimeframe } from '@/lib/types';
import { scanCacheSeconds } from '@/lib/refresh-policy';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 300;

/** Homepage hero in ONE request: the #1 ranked setup plus its recent candles and zones. */
export async function GET(req: NextRequest) {
  const blocked = await guard(req); if (blocked) return blocked;
  const tf = req.nextUrl.searchParams.get('tf') ?? '15m';
  if (!isTimeframe(tf)) return json({ error: 'Invalid timeframe' }, 400);
  try { return cachedJson(await getTop(tf), scanCacheSeconds(tf, isMarketOpen()), 86400); }
  catch (e) { return errorResponse(e); }
}
