import assert from 'node:assert/strict';
import test from 'node:test';
import { availabilityLabel, coverageLabel, hasMinimumScanCoverage, scanErrorMessage, scanFailureCooldownMs } from '../lib/scan-health';
import { answerMarketMovers, answerStoclioAI, isMarketScanQuestion, marketScanIntent, type InsightSnapshot } from '../lib/stoclio-ai';
import { settleWithin } from '../lib/async';
import type { ScanRow } from '../lib/types';
import { addWatchlistSymbol, MAX_WATCHLIST_SIZE, normalizeWatchlist, removeWatchlistSymbol } from '../lib/watchlist';

function insightSnapshot(): InsightSnapshot {
  const timestamp = Date.parse('2026-12-08T10:00:00+05:30');
  return {
    symbol: 'RELIANCE',
    tf: '15m',
    candles: [{ t: timestamp, o: 100, h: 103, l: 99, c: 102, v: 1500 }],
    analysis: {
      last: 102, atr: 2, rsi: 61, ema20: 101, ema50: 99, vwap: 100, er: 0.6, rvol: 1.4,
      bias: 'bullish', score: 72, pModel: 0.61, choppy: false, support: 98, resistance: 110,
      liquidityLevel: 108, activeZone: null,
      plan: {
        side: 'bull', entry: 102, sl: 98, target: 110, rr: 2, risk: 4, riskPct: 3.92,
        tps: [{ price: 106, r: 1, source: 'Structure' }], trigger: 'at-entry', distPct: 0,
        invalidation: 98, validity: '3 bars', exitRules: []
      },
      liquidity: [{ side: 'buy', price: 108, count: 3, t: timestamp }],
      sweeps: [{ side: 'sell', price: 97, t: timestamp }],
      events: [{ kind: 'BOS', dir: 'bull', level: 101, t: timestamp, pivotT: timestamp - 900000 }],
      fvgs: [{ side: 'bull', top: 104, bottom: 103, t: timestamp, filled: false }],
      zones: []
    },
    ctx: {
      adjustments: [], flags: { ban: false, earnings: null }, oi: null, htf: null, regime: null, walls: null
    },
    quote: {
      ltp: 102, change: 2, changePct: 2, open: 100, high: 104, low: 99,
      prevClose: 100, volume: 1500, oi: 0, receivedAt: timestamp
    },
    model: { fitted: false }
  };
}

function scanRow(symbol: string, bias: ScanRow['bias'], rank: number, options: { choppy?: boolean; banned?: boolean; changePct?: number | null } = {}): ScanRow {
  return {
    symbol, name: symbol, ltp: 1200, changePct: options.changePct === undefined ? 0.8 : options.changePct, bias, score: rank - 5, pModel: null,
    rank, signed: rank, choppy: options.choppy ?? false, er: 0.5, rsi: 55, rvol: 1.2, atrPct: 1.5,
    zone: { top: 1190, bottom: 1180, distATR: 0.4, strength: 70 }, support: 1170, resistance: 1250,
    liquidity: 1240, plan: null, lastEvent: null, sweep: null,
    ctx: { oi: null, htf: null, regime: null, walls: null, flags: { ban: options.banned ?? false, earnings: null }, adjustments: [] }
  };
}

test('coverage diagnostics distinguish missing data from zero coverage', () => {
  assert.equal(coverageLabel(undefined), 'Not reported');
  assert.equal(coverageLabel(Number.NaN), 'Not reported');
  assert.equal(coverageLabel(0), '0.0%');
  assert.equal(coverageLabel(0.875), '87.5%');
  assert.equal(hasMinimumScanCoverage(200, 218), true);
  assert.equal(hasMinimumScanCoverage(6, 218), false);
  assert.equal(hasMinimumScanCoverage(0, 0), false);
});

test('scan failures honor upstream cooldowns before retrying', () => {
  assert.equal(scanFailureCooldownMs({ retryAfterSeconds: 540 }), 540_000);
  assert.equal(scanFailureCooldownMs({ retryAfterMs: 12_500 }), 12_500);
  assert.equal(scanFailureCooldownMs(new Error('temporary failure')), 30_000);
});

test('bounded asynchronous work reports completion, failure, and timeout distinctly', async () => {
  assert.deepEqual(await settleWithin(Promise.resolve('ready'), 50), { status: 'fulfilled', value: 'ready' });
  const failure = new Error('provider failed');
  assert.deepEqual(await settleWithin(Promise.reject(failure), 50), { status: 'rejected', error: failure });
  assert.deepEqual(await settleWithin(new Promise(resolve => setTimeout(resolve, 30)), 1), { status: 'timeout' });
});

test('enrichment diagnostics distinguish unrequested data from unavailable requests', () => {
  assert.equal(availabilityLabel(0, 0), 'Not requested');
  assert.equal(availabilityLabel(0, 12), '0/12');
  assert.equal(availabilityLabel(9, 12), '9/12');
  assert.equal(availabilityLabel(Number.NaN, 12), 'Not reported');
});

test('scan timeouts use a clear fallback message instead of raw abort text', () => {
  assert.match(scanErrorMessage(new Error('signal timed out')), /latest available data is shown/);
  const timeout = new Error('The operation was aborted due to timeout');
  timeout.name = 'TimeoutError';
  assert.match(scanErrorMessage(timeout), /retry shortly/);
  assert.equal(scanErrorMessage(new Error('Provider returned an error')), 'Provider returned an error');
});

test('Stoclio AI explains only grounded setup data and labels scores responsibly', () => {
  const snapshot = insightSnapshot();
  const answer = answerStoclioAI('Why this score and show data freshness?', snapshot);
  assert.match(answer, /RELIANCE · 15M/);
  assert.match(answer, /score 72\/100/);
  assert.match(answer, /not a calibrated probability/);
  assert.match(answer, /No additional score adjustments/);
  assert.match(answer, /Latest candle:/);
  assert.match(answer, /No active order block/);
});

test('Stoclio AI answers technical and level questions from measured snapshot values', () => {
  const snapshot = insightSnapshot();
  const technicals = answerStoclioAI('Explain RSI, EMA and VWAP', snapshot);
  assert.match(technicals, /RSI\(14\): 61\.0/);
  assert.match(technicals, /EMA20 is above EMA50/);
  assert.match(technicals, /Session VWAP: 100\.00/);
  const levels = answerStoclioAI('Show support, resistance and risk levels', snapshot);
  assert.match(levels, /Support: 98\.00 · resistance: 110\.00/);
  assert.match(levels, /entry 102\.00 · stop 98\.00/);
  assert.match(levels, /TP1 106\.00 \(1\.00R, Structure\)/);
  const daily = answerStoclioAI('Show plan and daily info', snapshot);
  assert.match(daily, /Daily snapshot/);
  assert.match(daily, /change \+2\.00 \(\+2\.00%\) vs previous close 100\.00/);
  assert.match(daily, /Open 100\.00 · high 104\.00 · low 99\.00 · volume 1,500/);
  assert.match(daily, /Analytical levels only/);
});

test('Stoclio AI explains structure and reports missing market enrichment explicitly', () => {
  const answer = answerStoclioAI('Explain structure, liquidity, OI and options context', insightSnapshot());
  assert.match(answer, /Latest structure event: BOS bullish/);
  assert.match(answer, /Latest liquidity sweep: sell-side/);
  assert.match(answer, /Unfilled fair-value gaps/);
  assert.match(answer, /Futures open-interest context is unavailable/);
  assert.match(answer, /Option-chain walls and statistics are unavailable/);
});

test('Stoclio AI recognizes top-stock requests and returns ranked qualifying F&O scan rows', () => {
  assert.equal(isMarketScanQuestion('top 5 stocks'), true);
  assert.equal(isMarketScanQuestion('show top bullish stocks'), true);
  assert.equal(isMarketScanQuestion('why is this the top setup?'), false);
  assert.equal(marketScanIntent('top 5 gainer stock')?.kind, 'gainers');
  assert.equal(marketScanIntent('top 5 loser stocks')?.kind, 'losers');
  const scan = {
    tf: '5m' as const, at: Date.parse('2026-12-08T10:00:00+05:30'), total: 4, scanned: 4,
    rows: [
      scanRow('BULLONE', 'bullish', 92),
      scanRow('BEARONE', 'bearish', 89),
      scanRow('CHOPPY', 'bullish', 99, { choppy: true }),
      scanRow('BANNED', 'bullish', 98, { banned: true })
    ]
  };
  const answer = answerStoclioAI('top 5 stocks', undefined, scan);
  assert.match(answer, /Top 5 qualifying NSE F&O setups · 5M · scan 4\/4/);
  assert.match(answer, /1\. BULLONE · bullish · rank 92/);
  assert.match(answer, /2\. BEARONE · bearish · rank 89/);
  assert.doesNotMatch(answer, /CHOPPY|BANNED/);
});

test('Stoclio AI sorts daily movers from quoted F&O stock changes, not setup rank', () => {
  const timestamp = Date.parse('2026-12-08T10:00:00+05:30');
  const stocks = [
    { symbol: 'SETUPRANK1', ltp: 1200, changePct: 1.2, receivedAt: timestamp },
    { symbol: 'GAINER', ltp: 50, changePct: 5.4, receivedAt: timestamp },
    { symbol: 'LOSER', ltp: 80, changePct: -3.1, receivedAt: timestamp }
  ];
  assert.match(answerMarketMovers('top 2 gainers', stocks, 218), /1\. GAINER · \+5\.40%/);
  assert.match(answerMarketMovers('top 2 losers', stocks, 218), /1\. LOSER · -3\.10%/);

  const scan = {
    tf: '15m' as const, at: timestamp, quoteAt: timestamp,
    quoteCoverage: 0.75, total: 4, scanned: 4,
    rows: [
      scanRow('SETUPRANK1', 'bullish', 99, { changePct: 1.2 }),
      scanRow('GAINER', 'bearish', 10, { changePct: 5.4, choppy: true }),
      scanRow('LOSER', 'bullish', 90, { changePct: -3.1 }),
      scanRow('NOQUOTE', 'neutral', 40, { changePct: null })
    ]
  };
  const gainers = answerStoclioAI('top 5 gainer stocks', undefined, scan);
  assert.match(gainers, /Top 5 NSE F&O gainers · daily change · quotes 3\/4/);
  assert.match(gainers, /1\. GAINER · \+5\.40%/);
  assert.match(gainers, /2\. SETUPRANK1 · \+1\.20%/);
  assert.doesNotMatch(gainers, /NOQUOTE/);
  const losers = answerStoclioAI('top 5 loser stock', undefined, scan);
  assert.match(losers, /Top 5 NSE F&O losers/);
  assert.match(losers, /1\. LOSER · -3\.10%/);
});

test('Stoclio AI answers general platform questions without symbol data', () => {
  assert.match(answerStoclioAI('How are scores calculated?'), /score is a relative ranking/);
  assert.match(answerStoclioAI('Which timeframes are supported?'), /5M, 15M, 30M, 1H, 4H, 1D/);
  assert.doesNotMatch(answerStoclioAI('Which timeframes are supported?'), /1M/);
  assert.match(answerStoclioAI('What is Stoclio?'), /enter an active F&O symbol/i);
});

test('watchlist only retains unique active symbols and applies the item limit', () => {
  const allowed = new Set(['INFY', 'RELIANCE', 'TCS']);
  assert.deepEqual(normalizeWatchlist([' infy ', 'INFY', 'UNKNOWN', 42, 'TCS'], allowed), ['INFY', 'TCS']);
  assert.deepEqual(addWatchlistSymbol(['INFY'], ' tcs ', allowed), ['INFY', 'TCS']);
  assert.deepEqual(addWatchlistSymbol(['INFY'], 'UNKNOWN', allowed), ['INFY']);
  assert.deepEqual(removeWatchlistSymbol(['INFY', 'TCS'], 'INFY'), ['TCS']);
  const full = Array.from({ length: MAX_WATCHLIST_SIZE }, (_, index) => `S${index}`);
  assert.equal(addWatchlistSymbol(full, 'INFY', new Set([...full, 'INFY'])), full);
});
