import type { Candle, Timeframe } from './types';
import { INTRADAY_MINUTES, TIMEFRAME_DURATION_MS } from './types';
import { atr, ema, rsiSeries, vwapSeries } from './indicators';

export const STRATEGIES = [
  'order-block',
  'ema-crossover',
  'vwap-pullback',
  'rsi-mean-reversion',
  'opening-range-breakout'
] as const;

export type StrategyId = typeof STRATEGIES[number];
export type QuantStrategyId = Exclude<StrategyId, 'order-block'>;
export const STRATEGY_LABELS: Record<StrategyId, string> = {
  'order-block': 'Order-block plan',
  'ema-crossover': 'EMA 20 / 50 crossover',
  'vwap-pullback': 'VWAP pullback',
  'rsi-mean-reversion': 'RSI mean reversion',
  'opening-range-breakout': 'Opening-range breakout'
};
export type TechnicalIndicators = {
  ema20: (number | null)[];
  ema50: (number | null)[];
  vwap: number[];
  bollinger: { upper: (number | null)[]; middle: (number | null)[]; lower: (number | null)[] };
  supertrend: { value: (number | null)[]; direction: (-1 | 1 | null)[] };
  rsi: number[];
  macd: { value: (number | null)[]; signal: (number | null)[]; histogram: (number | null)[] };
  stochasticRsi: { k: (number | null)[]; d: (number | null)[] };
  atr: number[];
};
export type QuantSignal = {
  strategy: QuantStrategyId;
  direction: 'long' | 'short';
  time: number;
  entry: number;
  stop: number;
  target: number;
  reason: string;
  status: 'confirmed' | 'forming';
};
export type QuantTrade = {
  signalTime: number;
  entryTime: number;
  exitTime: number;
  direction: 'long' | 'short';
  entry: number;
  stop: number;
  target: number;
  exit: number;
  resultR: number;
  exitReason: 'stop' | 'target' | 'time' | 'session';
};
export type QuantBacktest = {
  strategy: QuantStrategyId;
  trades: number;
  winRate: number;
  expectancyR: number;
  profitFactor: number | null;
  maxDrawdownR: number;
  recent: QuantTrade[];
};

const DAY_MS = 86_400_000;
const IST_OFFSET = 19_800_000;
const OPENING_RANGE_MINUTES = 15;
const RISK_ATR = 1.5;
const TARGET_R = 2;
const MAX_HOLD_BARS = 30;
const COST_PER_SIDE = 0.0006;
export const MIN_QUANT_HISTORY_BARS = 50;

export function isStrategyId(value: unknown): value is StrategyId {
  return typeof value === 'string' && (STRATEGIES as readonly string[]).includes(value);
}

export function strategyAvailable(strategy: StrategyId, tf: Timeframe): boolean {
  if (strategy === 'vwap-pullback') return tf === '5m' || tf === '15m' || tf === '30m';
  if (strategy === 'opening-range-breakout') return tf === '5m' || tf === '15m';
  return true;
}

export function calculateTechnicalIndicators(candles: Candle[]): TechnicalIndicators {
  const close = candles.map(candle => candle.c);
  const ema20 = ema(close, 20), ema50 = ema(close, 50);
  const bollinger = { upper: new Array<number | null>(candles.length).fill(null), middle: new Array<number | null>(candles.length).fill(null), lower: new Array<number | null>(candles.length).fill(null) };
  for (let i = 19; i < close.length; i++) {
    const window = close.slice(i - 19, i + 1);
    const mean = window.reduce((sum, value) => sum + value, 0) / window.length;
    const deviation = Math.sqrt(window.reduce((sum, value) => sum + (value - mean) ** 2, 0) / window.length);
    bollinger.middle[i] = mean;
    bollinger.upper[i] = mean + 2 * deviation;
    bollinger.lower[i] = mean - 2 * deviation;
  }

  const ranges = atr(candles, 10);
  const supertrend = { value: new Array<number | null>(candles.length).fill(null), direction: new Array<-1 | 1 | null>(candles.length).fill(null) };
  let upper = 0, lower = 0, direction: -1 | 1 = 1;
  for (let i = 9; i < candles.length; i++) {
    const midpoint = (candles[i].h + candles[i].l) / 2;
    const basicUpper = midpoint + 3 * ranges[i];
    const basicLower = midpoint - 3 * ranges[i];
    if (i === 9) {
      upper = basicUpper;
      lower = basicLower;
      direction = candles[i].c >= midpoint ? 1 : -1;
    } else {
      const previousClose = candles[i - 1].c;
      upper = basicUpper < upper || previousClose > upper ? basicUpper : upper;
      lower = basicLower > lower || previousClose < lower ? basicLower : lower;
      if (direction === -1 && candles[i].c > upper) direction = 1;
      else if (direction === 1 && candles[i].c < lower) direction = -1;
    }
    supertrend.direction[i] = direction;
    supertrend.value[i] = direction === 1 ? lower : upper;
  }

  const fast = ema(close, 12), slow = ema(close, 26);
  const macdValue = close.map((_, i) => fast[i] == null || slow[i] == null ? null : fast[i]! - slow[i]!);
  const macdStart = macdValue.findIndex(value => value != null);
  const macdSignal = new Array<number | null>(candles.length).fill(null);
  if (macdStart >= 0) {
    const signalValues = ema(macdValue.slice(macdStart).map(value => value ?? 0), 9);
    signalValues.forEach((value, i) => { macdSignal[macdStart + i] = value; });
  }
  const macdHistogram = macdValue.map((value, i) => value == null || macdSignal[i] == null ? null : value - macdSignal[i]!);

  const rsi = rsiSeries(close, 14);
  const stochasticRsi = { k: new Array<number | null>(candles.length).fill(null), d: new Array<number | null>(candles.length).fill(null) };
  for (let i = 13; i < candles.length; i++) {
    if (i < 13 + 13) continue;
    const window = rsi.slice(i - 13, i + 1);
    const low = Math.min(...window), high = Math.max(...window);
    const raw = high === low ? 0 : (rsi[i] - low) * 100 / (high - low);
    stochasticRsi.k[i] = raw;
  }
  for (let i = 15; i < candles.length; i++) {
    const window = stochasticRsi.k.slice(i - 2, i + 1).filter((v): v is number => v != null);
    if (window.length === 3) stochasticRsi.d[i] = window.reduce((sum, v) => sum + v, 0) / 3;
  }
  return { ema20, ema50, vwap: vwapSeries(candles), bollinger, supertrend, rsi, stochasticRsi, macd: { value: macdValue, signal: macdSignal, histogram: macdHistogram }, atr: atr(candles, 14) };
}

function sessionDay(timestamp: number): number {
  return Math.floor((timestamp + IST_OFFSET) / DAY_MS);
}

export function candleCloseTime(timestamp: number, tf: Timeframe): number {
  const sessionClose = sessionDay(timestamp) * DAY_MS - IST_OFFSET + 15.5 * 60 * 60_000;
  return tf === '1d' ? sessionClose : Math.min(timestamp + TIMEFRAME_DURATION_MS[tf], sessionClose);
}

function strategyEvents(candles: Candle[], tf: Timeframe, strategy: QuantStrategyId): { index: number; direction: 'long' | 'short'; reason: string }[] {
  if (!strategyAvailable(strategy, tf) || candles.length < 2) return [];
  const indicators = calculateTechnicalIndicators(candles);
  const events: { index: number; direction: 'long' | 'short'; reason: string }[] = [];

  if (strategy === 'opening-range-breakout') {
    const intervalMinutes = tf === '1d' ? OPENING_RANGE_MINUTES : INTRADAY_MINUTES[tf];
    const rangeBars = Math.max(1, Math.ceil(OPENING_RANGE_MINUTES / intervalMinutes));
    const rangeMinutes = rangeBars * intervalMinutes;
    let activeDay = -1, validSession = false, dayBars: number[] = [];
    for (let i = 0; i < candles.length; i++) {
      const day = sessionDay(candles[i].t);
      if (day !== activeDay) {
        activeDay = day;
        dayBars = [];
        const sessionOpen = day * DAY_MS - IST_OFFSET + 9 * 60 * 60_000 + 15 * 60_000;
        validSession = candles[i].t === sessionOpen;
      }
      if (!validSession) continue;
      dayBars.push(i);
      if (dayBars.length <= rangeBars && candles[i].t !== candles[dayBars[0]].t + (dayBars.length - 1) * intervalMinutes * 60_000) {
        validSession = false;
        continue;
      }
      if (dayBars.length <= rangeBars) continue;
      const openingBars = dayBars.slice(0, rangeBars);
      const openingHigh = Math.max(...openingBars.map(index => candles[index].h));
      const openingLow = Math.min(...openingBars.map(index => candles[index].l));
      const previous = candles[i - 1], current = candles[i];
      if (previous.c <= openingHigh && current.c > openingHigh) {
        events.push({ index: i, direction: 'long', reason: `Close broke the ${rangeMinutes}-minute opening-range high.` });
      } else if (previous.c >= openingLow && current.c < openingLow) {
        events.push({ index: i, direction: 'short', reason: `Close broke the ${rangeMinutes}-minute opening-range low.` });
      }
    }
    return events;
  }

  for (let i = 1; i < candles.length; i++) {
    const previousClose = candles[i - 1].c, close = candles[i].c;
    if (strategy === 'ema-crossover') {
      const p20 = indicators.ema20[i - 1], p50 = indicators.ema50[i - 1], c20 = indicators.ema20[i], c50 = indicators.ema50[i];
      if (p20 != null && p50 != null && c20 != null && c50 != null) {
        if (p20 <= p50 && c20 > c50) events.push({ index: i, direction: 'long', reason: 'EMA 20 crossed above EMA 50.' });
        else if (p20 >= p50 && c20 < c50) events.push({ index: i, direction: 'short', reason: 'EMA 20 crossed below EMA 50.' });
      }
    } else if (strategy === 'vwap-pullback') {
      const previousVwap = indicators.vwap[i - 1], currentVwap = indicators.vwap[i];
      const trendUp = (indicators.ema20[i] ?? 0) > (indicators.ema50[i] ?? 0);
      const trendDown = (indicators.ema20[i] ?? 0) < (indicators.ema50[i] ?? 0);
      if (trendUp && candles[i - 1].l <= previousVwap && close > currentVwap && previousClose <= previousVwap) {
        events.push({ index: i, direction: 'long', reason: 'Price reclaimed session VWAP after a pullback while EMA 20 remained above EMA 50.' });
      } else if (trendDown && candles[i - 1].h >= previousVwap && close < currentVwap && previousClose >= previousVwap) {
        events.push({ index: i, direction: 'short', reason: 'Price lost session VWAP after a pullback while EMA 20 remained below EMA 50.' });
      }
    } else {
      const previousRsi = indicators.rsi[i - 1], currentRsi = indicators.rsi[i];
      if (previousRsi <= 30 && currentRsi > 30) events.push({ index: i, direction: 'long', reason: 'RSI 14 crossed back above 30 from oversold territory.' });
      else if (previousRsi >= 70 && currentRsi < 70) events.push({ index: i, direction: 'short', reason: 'RSI 14 crossed back below 70 from overbought territory.' });
    }
  }
  return events;
}

export function latestStrategySignal(candles: Candle[], tf: Timeframe, strategy: QuantStrategyId, now = Date.now()): QuantSignal | null {
  const last = candles.length - 1;
  if (last < 1 || !strategyAvailable(strategy, tf)) return null;
  const event = strategyEvents(candles, tf, strategy).find(candidate => candidate.index === last);
  if (!event) return null;
  const indicators = calculateTechnicalIndicators(candles);
  const volatility = indicators.atr[last];
  if (!(volatility > 0)) return null;
  const candle = candles[last];
  const closed = now >= candleCloseTime(candle.t, tf);
  const distance = volatility * RISK_ATR;
  return {
    strategy, direction: event.direction, time: candle.t, entry: candle.c,
    stop: candle.c + (event.direction === 'long' ? -distance : distance),
    target: candle.c + (event.direction === 'long' ? distance * TARGET_R : -distance * TARGET_R),
    reason: event.reason, status: closed ? 'confirmed' : 'forming'
  };
}

export function backtestQuantStrategy(candles: Candle[], tf: Timeframe, strategy: QuantStrategyId): QuantBacktest {
  if (!strategyAvailable(strategy, tf)) throw new Error(`${strategy} is not available on ${tf.toUpperCase()}.`);
  const indicators = calculateTechnicalIndicators(candles);
  const events = strategyEvents(candles, tf, strategy);
  const trades: QuantTrade[] = [];
  let nextAvailable = 0;

  for (const event of events) {
    const entryIndex = event.index + 1;
    if (entryIndex >= candles.length || entryIndex < nextAvailable) continue;
    const entryCandle = candles[entryIndex], signalCandle = candles[event.index];
    const risk = indicators.atr[event.index] * RISK_ATR;
    if (!(risk > 0) || !(entryCandle.o > 0)) continue;
    const sign = event.direction === 'long' ? 1 : -1;
    const entry = entryCandle.o;
    const stop = entry - sign * risk;
    const target = entry + sign * risk * TARGET_R;
    let exitIndex = candles.length - 1, exit = candles[exitIndex].c;
    let exitReason: QuantTrade['exitReason'] = 'time';

    for (let i = entryIndex; i < candles.length && i <= entryIndex + MAX_HOLD_BARS; i++) {
      if (tf !== '1d' && sessionDay(candles[i].t) !== sessionDay(entryCandle.t)) {
        exitIndex = i - 1;
        exit = candles[exitIndex].c;
        exitReason = 'session';
        break;
      }
      const bar = candles[i];
      const stopped = sign === 1 ? bar.l <= stop : bar.h >= stop;
      const targeted = sign === 1 ? bar.h >= target : bar.l <= target;
      if (stopped) {
        exitIndex = i;
        exit = sign === 1 ? Math.min(stop, bar.o) : Math.max(stop, bar.o);
        exitReason = 'stop';
        break;
      }
      if (targeted) {
        exitIndex = i;
        exit = sign === 1 ? Math.max(target, bar.o) : Math.min(target, bar.o);
        exitReason = 'target';
        break;
      }
      if (i === entryIndex + MAX_HOLD_BARS || i === candles.length - 1) {
        exitIndex = i;
        exit = bar.c;
        exitReason = 'time';
      }
    }

    const resultR = ((exit - entry) * sign) / risk - (COST_PER_SIDE * 2 * entry) / risk;
    trades.push({
      signalTime: signalCandle.t, entryTime: entryCandle.t, exitTime: candles[exitIndex].t,
      direction: event.direction, entry, stop, target, exit, resultR, exitReason
    });
    nextAvailable = exitIndex + 1;
  }

  const results = trades.map(trade => trade.resultR);
  const wins = results.filter(result => result > 0);
  const losses = -results.filter(result => result < 0).reduce((sum, result) => sum + result, 0);
  let equity = 0, peak = 0, maxDrawdownR = 0;
  for (const result of results) {
    equity += result;
    peak = Math.max(peak, equity);
    maxDrawdownR = Math.max(maxDrawdownR, peak - equity);
  }
  return {
    strategy, trades: trades.length, winRate: trades.length ? wins.length / trades.length : 0,
    expectancyR: results.length ? results.reduce((sum, result) => sum + result, 0) / results.length : 0,
    profitFactor: losses ? wins.reduce((sum, result) => sum + result, 0) / losses : wins.length ? null : 0,
    maxDrawdownR, recent: trades.slice(-20).reverse()
  };
}
