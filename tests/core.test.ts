import assert from 'node:assert/strict';
import test from 'node:test';
import { intradayBucket, resample, ema } from '../lib/indicators';
import { classifyOi, stockRegime } from '../lib/context';
import { buildPlan, buildSeries, detect } from '../lib/smc';
import { BT_HISTORY, HTF_MAP, isDailyPlanTimeExit, isPlanEntryValid, isZoneAvailableAtTouch } from '../lib/backtest';
import { planReadiness } from '../lib/plan-status';
import { hasMarketSessionStartedToday } from '../lib/time';
import { get as upstoxGet, patchLast, retryAfterMs, retryDelay, UpstoxError } from '../lib/upstox';
import { markProviderCooldown, providerCooldownRemainingMs } from '../lib/provider-cooldown';
import { budgetLeft } from '../lib/ratelimit';
import { applyLiveCandle, decodeUpstoxFeed } from '../lib/upstox-feed';
import { isTimeframe, TIMEFRAMES, type Candle, type Zone } from '../lib/types';
import { chartCacheSeconds, chartRefreshMs, scanCacheSeconds, scanRefreshMs, today5mCacheMs } from '../lib/refresh-policy';

const candle = (i: number, o: number, h: number, l: number, c: number, v = 100): Candle => ({
  t: i * 60_000, o, h, l, c, v
});
const joinBytes = (...parts: number[][]) => parts.flat();
const encodeVarint = (input: number) => {
  const out: number[] = [];
  let value = BigInt(input);
  while (value > 0x7fn) { out.push(Number(value & 0x7fn) | 0x80); value >>= 7n; }
  out.push(Number(value));
  return out;
};
const protoVarint = (n: number, value: number) => [...encodeVarint(n << 3), ...encodeVarint(value)];
const protoBytes = (n: number, value: number[]) => [...encodeVarint((n << 3) | 2), ...encodeVarint(value.length), ...value];
const protoDouble = (n: number, value: number) => {
  const bytes = new Uint8Array(8);
  new DataView(bytes.buffer).setFloat64(0, value, true);
  return [...encodeVarint((n << 3) | 1), ...bytes];
};

test('intraday session data is only requested after the NSE session starts on weekdays', () => {
  assert.equal(hasMarketSessionStartedToday(new Date('2026-11-16T03:44:00.000Z')), false);
  assert.equal(hasMarketSessionStartedToday(new Date('2026-11-16T03:45:00.000Z')), true);
  assert.equal(hasMarketSessionStartedToday(new Date('2026-11-15T04:30:00.000Z')), false);
});

test('provider retry-after delays are honored only within the bounded retry window', () => {
  const now = Date.parse('2026-12-15T10:00:00Z');
  assert.equal(retryDelay(null, 0, now), 1000);
  assert.equal(retryDelay('2', 0, now), 2000);
  assert.equal(retryDelay('Tue, 15 Dec 2026 10:00:03 GMT', 0, now), 3000);
  assert.equal(retryDelay('30', 0, now), null);
  assert.equal(retryAfterMs('30', now), 30000);
});

test('provider cooldowns are shared by bucket and never shortened', () => {
  const bucket = 'provider-test-shared';
  const now = 1_000_000;
  assert.equal(markProviderCooldown(bucket, 180_000, now), 180_000);
  assert.equal(providerCooldownRemainingMs(bucket, now + 30_000), 150_000);
  assert.equal(markProviderCooldown(bucket, 30_000, now + 30_000), 150_000);
  assert.equal(providerCooldownRemainingMs(bucket, now + 180_000), 0);
});

test('provider request budget keeps headroom below the upstream 30-minute quota', () => {
  assert.equal(budgetLeft('provider-budget-test'), 1500);
});

test('upstream rate limits stop repeated requests in the same API bucket', async () => {
  const bucket = 'provider-fetch-cooldown-test';
  const previousFetch = globalThis.fetch;
  const previousToken = process.env.UPSTOX_ACCESS_TOKEN;
  let requests = 0;
  process.env.UPSTOX_ACCESS_TOKEN = 'test-token';
  globalThis.fetch = async () => {
    requests++;
    return new Response(null, { status: 429, headers: { 'retry-after': '60' } });
  };
  try {
    await assert.rejects(upstoxGet(bucket, '/first'), error => error instanceof UpstoxError && error.retryAfterSeconds === 60);
    await assert.rejects(upstoxGet(bucket, '/second'), error => error instanceof UpstoxError && error.retryAfterSeconds === 60);
    assert.equal(requests, 1);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousToken === undefined) delete process.env.UPSTOX_ACCESS_TOKEN;
    else process.env.UPSTOX_ACCESS_TOKEN = previousToken;
  }
});

test('daily quote patches do not create a candle before the session starts', () => {
  const candles = [candle(1, 90, 105, 88, 100)];
  const beforeOpen = Date.parse('2026-11-16T03:44:00.000Z');
  const patched = patchLast(candles, 101, '1d', { o: 99, h: 101, l: 98, v: 10 }, beforeOpen);
  assert.deepEqual(patched, candles);
});

test('intraday quote patches never rewrite an earlier interval or session candle', () => {
  const lastMinute = Date.parse('2026-11-16T03:49:00.000Z');
  const currentMinute = Date.parse('2026-11-16T03:50:00.000Z');
  const now = Date.parse('2026-11-16T03:50:30.000Z');
  const oldBar = [{ t: lastMinute, o: 90, h: 100, l: 89, c: 95, v: 10 }];
  const currentBar = [{ t: currentMinute, o: 90, h: 100, l: 89, c: 95, v: 10 }];
  const previousSession = [{ ...oldBar[0], t: lastMinute - 86400000 }];

  assert.deepEqual(patchLast(oldBar, 101, '5m', undefined, now), oldBar);
  assert.deepEqual(patchLast(previousSession, 101, '5m', undefined, now), previousSession);
  assert.deepEqual(patchLast(currentBar, 101, '5m', undefined, now), [{ ...currentBar[0], c: 101, h: 101 }]);
});

test('EMA seeds from the first full window and then updates', () => {
  assert.deepEqual(ema([1, 2, 3, 4, 5], 3), [null, null, 2, 3, 4]);
});

test('resample preserves OHLCV semantics within each bucket', () => {
  const grouped = resample([
    candle(1, 10, 12, 9, 11, 5),
    candle(2, 11, 13, 10, 12, 7),
    candle(11, 12, 14, 11, 13, 3)
  ], t => Math.floor(t / 600_000));

  assert.deepEqual(grouped, [
    { ...candle(1, 10, 13, 9, 12, 12), t: 60_000 },
    candle(11, 12, 14, 11, 13, 3)
  ]);
});

test('all supported timeframes have intraday/session and backtest coverage', () => {
  assert.deepEqual(TIMEFRAMES, ['5m', '15m', '30m', '1h', '4h', '1d']);
  assert.equal(isTimeframe('1m'), false);
  assert.equal(isTimeframe('5m'), true);
  for (const tf of TIMEFRAMES) {
    assert.ok(HTF_MAP[tf].length > 0);
    assert.ok(BT_HISTORY[tf].days > 0);
  }
  assert.equal(BT_HISTORY['1d'].days, 3650);
  assert.equal(BT_HISTORY['5m'].days, 90);
});

test('all supported timeframes share bounded refresh and cache policies', () => {
  for (const tf of TIMEFRAMES) {
    assert.ok(scanRefreshMs(tf) >= 180_000);
    assert.ok(chartRefreshMs(tf) >= 60_000);
    assert.equal(scanCacheSeconds(tf, true), scanRefreshMs(tf) / 1000);
    assert.equal(chartCacheSeconds(tf), chartRefreshMs(tf) / 1000);
  }
  assert.equal(scanRefreshMs('15m'), 180_000);
  assert.equal(scanRefreshMs('1d'), 300_000);
  assert.equal(scanCacheSeconds('1d', false), 900);
  assert.equal(today5mCacheMs(true), 240_000);
  assert.equal(today5mCacheMs(true, 60_000), 60_000);
  assert.equal(today5mCacheMs(false), 1_800_000);
});

test('intraday buckets align to the NSE session open for added intervals', () => {
  const open = Date.parse('2026-11-18T09:15:00+05:30');
  const bucket30m = intradayBucket(30 * 60_000);
  const bucket4h = intradayBucket(4 * 60 * 60_000);
  assert.equal(bucket30m(open), bucket30m(open + 29 * 60_000));
  assert.notEqual(bucket30m(open), bucket30m(open + 30 * 60_000));
  assert.equal(bucket4h(open), bucket4h(open + 239 * 60_000));
  assert.notEqual(bucket4h(open), bucket4h(open + 240 * 60_000));
  const grouped = resample([
    { ...candle(0, 100, 102, 99, 101, 2), t: open },
    { ...candle(1, 101, 104, 100, 103, 3), t: open + 5 * 60_000 },
    { ...candle(2, 103, 105, 102, 104, 4), t: open + 30 * 60_000 }
  ], bucket30m);
  assert.deepEqual(grouped, [
    { ...candle(0, 100, 104, 99, 103, 5), t: open },
    { ...candle(2, 103, 105, 102, 104, 4), t: open + 30 * 60_000 }
  ]);
});

test('a 56-calendar-day five-minute history supplies enough 4-hour bars for analysis', () => {
  const start = Date.parse('2026-09-01T09:15:00+05:30');
  const bars: Candle[] = [];
  for (let day = 0; day < 56; day++) {
    const sessionOpen = start + day * 86400000;
    const weekday = new Date(sessionOpen).getUTCDay();
    if (weekday === 0 || weekday === 6) continue;
    for (let i = 0; i < 75; i++) bars.push(candle(i, 100, 101, 99, 100, 1 + day));
    for (let i = 0; i < 75; i++) bars[bars.length - 75 + i].t = sessionOpen + i * 5 * 60_000;
  }
  assert.ok(resample(bars, intradayBucket(4 * 60 * 60_000)).length >= 60);
});

test('Upstox V3 protobuf LTPC messages decode live prices and timestamps', () => {
  const tradeAt = Date.parse('2026-11-18T04:30:12.000Z');
  const receivedAt = tradeAt + 250;
  const ltpc = joinBytes(protoDouble(1, 151.25), protoVarint(2, tradeAt), protoDouble(4, 150));
  const feed = protoBytes(1, ltpc);
  const entry = joinBytes(
    protoBytes(1, [...new TextEncoder().encode('NSE_EQ|INE000000001')]),
    protoBytes(2, feed)
  );
  const response = joinBytes(protoVarint(1, 1), protoBytes(2, entry), protoVarint(3, receivedAt));
  assert.deepEqual(decodeUpstoxFeed(new Uint8Array(response)), [{
    key: 'NSE_EQ|INE000000001', ltp: 151.25, cp: 150, tradeAt, receivedAt
  }]);
});

test('live trades update or add provisional candles in 5m, 30m and 4h buckets', () => {
  const open = Date.parse('2026-11-18T09:15:00+05:30');
  const first: Candle = { t: open, o: 100, h: 101, l: 99, c: 100, v: 50 };
  assert.deepEqual(applyLiveCandle([first], '5m', { ltp: 102, at: open + 20_000 }), [
    { ...first, c: 102, h: 102 }
  ]);
  const halfHour = applyLiveCandle([first], '30m', { ltp: 103, at: open + 31 * 60_000 });
  assert.deepEqual(halfHour[1], { t: open + 30 * 60_000, o: 103, h: 103, l: 103, c: 103, v: 0 });
  const fourHour = applyLiveCandle([first], '4h', { ltp: 104, at: open + 4 * 60 * 60_000 });
  assert.deepEqual(fourHour[1], { t: open + 4 * 60 * 60_000, o: 104, h: 104, l: 104, c: 104, v: 0 });
});

test('OI classifier distinguishes buildup, unwinding, covering, and neutral readings', () => {
  const classify = (price: number, oi: number) => classifyOi(price, oi, 100, 'FUT');
  assert.equal(classify(0.2, 102).signal, 1);
  assert.equal(classify(-0.2, 102).signal, -1);
  assert.equal(classify(0.2, 98).signal, 0.5);
  assert.equal(classify(-0.2, 98).signal, -0.5);
  assert.equal(classify(0.05, 100).signal, 0);
});

test('stock regime selects the index with the higher return correlation', () => {
  const stockReturns = Array.from({ length: 60 }, (_, i) => Math.sin(i * 1.7) + 0.3 * Math.cos(i * 0.51));
  const noise = Array.from({ length: 60 }, (_, i) => Math.sin(i * 0.73) + 0.2 * Math.cos(i * 1.13));
  const candlesFor = (returns: number[]): Candle[] => {
    let close = 100;
    return returns.map((value, i) => {
      close *= Math.exp(value);
      return { t: i * 60_000, o: close, h: close, l: close, c: close, v: 1 };
    });
  };
  const regime = {
    nifty: { tfTrend: 0, dayTrend: 0, ltp: null, chgPct: null },
    bank: { tfTrend: 0, dayTrend: 0, ltp: null, chgPct: null },
    vix: { ltp: null, chgPct: null, level: 'unknown' as const },
    ban: null, earnings: null, at: 0,
    _idx: {
      NIFTY: { tfTrend: 0, dayTrend: 0, ltp: null, chgPct: null, candles: candlesFor(stockReturns.map((r, i) => r + 0.2 * noise[i])) },
      BANKNIFTY: { tfTrend: 0, dayTrend: 0, ltp: null, chgPct: null, candles: candlesFor(stockReturns.map((r, i) => r + 0.1 * noise[i])) }
    }
  };

  assert.equal(stockRegime(candlesFor(stockReturns), regime, 'bull')?.ref, 'BANKNIFTY');
});

test('backtest entry and exit windows follow the published plan validity', () => {
  const session = Date.parse('2026-11-18T10:00:00+05:30');
  const lastValidFiveMinuteBar = Date.parse('2026-11-18T15:10:00+05:30');
  const expiredFiveMinuteBar = Date.parse('2026-11-18T15:15:00+05:30');
  assert.equal(isPlanEntryValid('5m', session, lastValidFiveMinuteBar, 0), true);
  assert.equal(isPlanEntryValid('5m', session, expiredFiveMinuteBar, 0), false);
  assert.equal(isPlanEntryValid('5m', session, lastValidFiveMinuteBar + 86400000, 1), false);
  assert.equal(isPlanEntryValid('1d', session, session + 3 * 86400000, 3), true);
  assert.equal(isPlanEntryValid('1d', session, session + 4 * 86400000, 4), false);
  assert.equal(isDailyPlanTimeExit(10, false), true);
  assert.equal(isDailyPlanTimeExit(10, true), false);
  assert.equal(isZoneAvailableAtTouch(session + 86400000, session), true);
  assert.equal(isZoneAvailableAtTouch(session, session + 1), false);
});

test('live plan readiness distinguishes waiting, entry level, invalidation and stop', () => {
  const bull = { side: 'bull' as const, entry: 100, sl: 96, invalidation: 97 } as const;
  const bear = { side: 'bear' as const, entry: 100, sl: 104, invalidation: 103 } as const;
  assert.equal(planReadiness(bull, 101), 'awaiting-entry');
  assert.equal(planReadiness(bull, 100), 'entry-level-reached');
  assert.equal(planReadiness(bull, 96.5), 'invalidation-breached');
  assert.equal(planReadiness(bull, 96), 'stop-breached');
  assert.equal(planReadiness(bear, 99), 'awaiting-entry');
  assert.equal(planReadiness(bear, 100), 'entry-level-reached');
  assert.equal(planReadiness(bear, 103.5), 'invalidation-breached');
  assert.equal(planReadiness(bear, 104), 'stop-breached');
});

test('structure break creates an order block tradable only after its availability delay', () => {
  const candles = [
    candle(0, 9, 10, 8, 10),
    candle(1, 10, 12, 9, 11),
    candle(2, 11, 11, 9.5, 10),
    candle(3, 11, 13, 10, 13, 200),
    candle(4, 13, 14, 12, 14, 200),
    candle(5, 14, 15, 13, 15, 200),
    candle(6, 15, 16, 14, 15.5),
    candle(7, 15.5, 15.8, 14.5, 15)
  ];
  const result = detect(candles, buildSeries(candles), 1);

  assert.ok(result.events.some(e => e.kind === 'BOS' && e.dir === 'bull' && e.t === candles[3].t));
  assert.equal(result.zones[0]?.side, 'bull');
  assert.equal(result.zoneIdx[0]?.avail, 5);
  assert.equal(result.zones[0]?.availT, candles[5].t);
});

test('trade plan targets are increasing and a choppy setup is suppressed', () => {
  const zone: Zone = {
    id: 'bull-test', side: 'bull', top: 100, bottom: 98, startT: 0, breakT: 1, availT: 2, endT: null,
    strength: 0.8, displacementATR: 1, rvol: 1.2, hasFVG: true, touches: 0, invalidated: false
  };
  const plan = buildPlan('bull', 100, 1, zone, 98, 110, [
    { price: 102.2, source: 'Structure' },
    { price: 104.4, source: 'Liquidity' },
    { price: 106.6, source: 'Structure' }
  ], false, true);

  assert.ok(plan);
  assert.ok(plan.tps.every((x, i) => Math.abs(x.price - [102.2, 104.4, 106.6][i]) < 1e-9));
  assert.ok(plan.tps[0].price < plan.tps[1].price && plan.tps[1].price < plan.tps[2].price);
  assert.equal(buildPlan('bull', 100, 1, zone, 98, 110, [], true, true), null);
});
