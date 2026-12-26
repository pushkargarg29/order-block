import { NextRequest } from 'next/server';
import { guard, json } from '@/lib/guard';
import { providerCooldownRemainingMs } from '@/lib/provider-cooldown';
import { providerHealth } from '@/lib/platform-health';
import { budgetLeft } from '@/lib/ratelimit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const blocked = await guard(req, 60, 'platform-health');
  if (blocked) return blocked;
  const buckets = ['quotes', 'historical', 'optionchain', 'intraday'];
  const services = buckets.map(bucket => {
    const health = providerHealth(bucket);
    return {
      bucket,
      status: providerCooldownRemainingMs(bucket) > 0 ? 'cooldown' : health.lastSuccessAt ? 'available' : 'unknown',
      cooldownMs: providerCooldownRemainingMs(bucket),
      lastSuccessAt: health.lastSuccessAt,
      latencyMs: health.lastLatencyMs,
      failures: health.failures
    };
  });
  return json({
    configured: !!(process.env.MARKET_DATA_ACCESS_TOKEN ?? process.env.UPSTOX_ACCESS_TOKEN),
    providerQuota: { remaining30m: budgetLeft('quotes') },
    services,
    at: Date.now()
  });
}
