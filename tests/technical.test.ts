import assert from 'node:assert/strict';
import test from 'node:test';
import { backtestQuantStrategy, calculateTechnicalIndicators, candleCloseTime, latestStrategySignal, strategyAvailable } from '../lib/technical';
import type { Candle } from '../lib/types';

const makeCandles = (closes: number[], intervalMs = 86_400_000, start = Date.parse('2026-01-01T00:00:00Z')): Candle[] =>
  closes.map((close, i) => ({
    t: start + i * intervalMs, o: close, h: close + 1, l: close - 1, c: close, v: 1000
  }));

test('technical indicators produce aligned, finite values after their warmup windows', () => {
  const candles = makeCandles(Array.from({ length: 80 }, (_, i) => 100 + Math.sin(i / 3) * 4 + i * 0.1));
  const indicators = calculateTechnicalIndicators(candles);

  for (const values of [indicators.ema20, indicators.ema50, indicators.bollinger.upper, indicators.supertrend.value, indicators.macd.value, indicators.macd.signal]) {
    assert.equal(values.length, candles.length);
    assert.ok(values.some(value => value != null && Number.isFinite(value)));
  }
  assert.equal(indicators.vwap.length, candles.length);
  assert.equal(indicators.rsi.length, candles.length);
  assert.ok(indicators.bollinger.upper[30]! > indicators.bollinger.lower[30]!);
});

test('intraday signal confirmation uses the shortened final NSE candle interval', () => {
  const closeAt = Date.parse('2026-06-15T15:30:00+05:30');
  assert.equal(candleCloseTime(Date.parse('2026-06-15T13:15:00+05:30'), '4h'), closeAt);
  assert.equal(candleCloseTime(Date.parse('2026-06-15T15:15:00+05:30'), '30m'), closeAt);
  assert.equal(candleCloseTime(Date.parse('2026-06-15T09:15:00+05:30'), '5m'), Date.parse('2026-06-15T09:20:00+05:30'));
});

test('EMA crossover signals use only the crossover candle and backtest entries wait for the next bar', () => {
  const candles = makeCandles(Array.from({ length: 140 }, (_, i) => i < 70 ? 100 : 100 + (i - 70) * 0.25));
  const indicators = calculateTechnicalIndicators(candles);
  const crossIndex = candles.findIndex((_, i) => i > 0 &&
    indicators.ema20[i - 1] != null && indicators.ema50[i - 1] != null &&
    indicators.ema20[i - 1]! <= indicators.ema50[i - 1]! &&
    indicators.ema20[i]! > indicators.ema50[i]!);
  assert.ok(crossIndex > 0);

  const signal = latestStrategySignal(candles.slice(0, crossIndex + 1), '1d', 'ema-crossover', candles[crossIndex].t + 86_400_000);
  assert.equal(signal?.direction, 'long');
  assert.equal(signal?.time, candles[crossIndex].t);
  assert.equal(latestStrategySignal(candles.slice(0, crossIndex + 1), '1d', 'ema-crossover', candleCloseTime(candles[crossIndex].t, '1d') - 1)?.status, 'forming');
  assert.equal(latestStrategySignal(candles.slice(0, crossIndex + 1), '1d', 'ema-crossover', candleCloseTime(candles[crossIndex].t, '1d'))?.status, 'confirmed');
  assert.equal(latestStrategySignal(candles.slice(0, crossIndex), '1d', 'ema-crossover'), null);

  const result = backtestQuantStrategy(candles, '1d', 'ema-crossover');
  assert.ok(result.trades > 0);
  assert.ok(result.recent.every(trade => trade.entryTime > trade.signalTime));
  assert.equal(result.recent[0].entryTime, result.recent[0].signalTime + 86_400_000);
});

test('opening-range breakout uses the first 15 minutes and is restricted to supported resolutions', () => {
  const open = Date.parse('2026-06-15T09:15:00+05:30');
  const candles: Candle[] = [
    { t: open, o: 100, h: 105, l: 99, c: 103, v: 10 },
    { t: open + 300_000, o: 103, h: 108, l: 102, c: 106, v: 10 },
    { t: open + 600_000, o: 106, h: 110, l: 105, c: 109, v: 10 },
    { t: open + 900_000, o: 109, h: 113, l: 108, c: 112, v: 10 }
  ];
  const signal = latestStrategySignal(candles, '5m', 'opening-range-breakout', open + 1_200_000);

  assert.equal(signal?.direction, 'long');
  assert.match(signal?.reason ?? '', /15-minute opening-range high/);
  assert.equal(strategyAvailable('opening-range-breakout', '5m'), true);
  assert.equal(strategyAvailable('opening-range-breakout', '30m'), false);
  assert.equal(strategyAvailable('vwap-pullback', '1d'), false);

  const missingOpen = candles.slice(1);
  assert.equal(latestStrategySignal(missingOpen, '5m', 'opening-range-breakout', open + 1_500_000), null);

  const fifteenMinute: Candle[] = [
    { t: open, o: 100, h: 110, l: 99, c: 108, v: 20 },
    { t: open + 900_000, o: 108, h: 112, l: 107, c: 111, v: 20 }
  ];
  assert.equal(latestStrategySignal(fifteenMinute, '15m', 'opening-range-breakout', open + 1_800_000)?.direction, 'long');
});

test('RSI mean reversion signals only after RSI crosses back above the oversold threshold', () => {
  const closes = [
    ...Array.from({ length: 60 }, (_, i) => 200 - i * 0.5),
    ...Array.from({ length: 20 }, (_, i) => 170 + i * 1.5)
  ];
  const candles = makeCandles(closes);
  const rsi = calculateTechnicalIndicators(candles).rsi;
  const crossIndex = candles.findIndex((_, i) => i > 0 && rsi[i - 1] <= 30 && rsi[i] > 30);
  assert.ok(crossIndex > 0);

  const signal = latestStrategySignal(candles.slice(0, crossIndex + 1), '1d', 'rsi-mean-reversion', candles[crossIndex].t + 86_400_000);
  assert.equal(signal?.direction, 'long');
  assert.match(signal?.reason ?? '', /crossed back above 30/);
});

test('VWAP pullback requires an aligned EMA trend and a close reclaiming session VWAP', () => {
  const open = Date.parse('2026-06-15T09:15:00+05:30');
  const closes = [
    ...Array.from({ length: 60 }, (_, i) => 100 + i * 0.5),
    110,
    125
  ];
  const candles = makeCandles(closes, 300_000, open).map((candle, i, all) => ({
    ...candle,
    h: candle.c + 1,
    l: candle.c - 1,
    v: 1000,
    ...(i === all.length - 2 ? { l: 109 } : {})
  }));
  const indicators = calculateTechnicalIndicators(candles);
  assert.ok((indicators.ema20.at(-1) ?? 0) > (indicators.ema50.at(-1) ?? 0));
  assert.ok(candles.at(-2)!.c <= indicators.vwap.at(-2)!);
  assert.ok(candles.at(-1)!.c > indicators.vwap.at(-1)!);

  const signal = latestStrategySignal(candles, '5m', 'vwap-pullback', candles.at(-1)!.t + 300_001);
  assert.equal(signal?.direction, 'long');
  assert.match(signal?.reason ?? '', /reclaimed session VWAP/);
});
