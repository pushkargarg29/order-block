import assert from 'node:assert/strict';
import test from 'node:test';
import { availabilityLabel, coverageLabel, scanErrorMessage } from '../lib/scan-health';
import { answerStoclioAI, type InsightSnapshot } from '../lib/stoclio-ai';
import { addWatchlistSymbol, MAX_WATCHLIST_SIZE, normalizeWatchlist, removeWatchlistSymbol } from '../lib/watchlist';

test('coverage diagnostics distinguish missing data from zero coverage', () => {
  assert.equal(coverageLabel(undefined), 'Not reported');
  assert.equal(coverageLabel(Number.NaN), 'Not reported');
  assert.equal(coverageLabel(0), '0.0%');
  assert.equal(coverageLabel(0.875), '87.5%');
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
  const snapshot: InsightSnapshot = {
    symbol: 'RELIANCE',
    tf: '15m',
    candles: [{ t: Date.parse('2026-12-08T10:00:00+05:30') }],
    analysis: { bias: 'bullish', score: 72, pModel: 0.61, activeZone: null, plan: null, choppy: false },
    ctx: { adjustments: [], flags: { ban: false, earnings: null } },
    quote: null,
    model: { fitted: false }
  };
  const answer = answerStoclioAI('Why this score and show data freshness?', snapshot);
  assert.match(answer, /RELIANCE · 15M/);
  assert.match(answer, /score 72\/100/);
  assert.match(answer, /not a calibrated probability/);
  assert.match(answer, /No additional score adjustments/);
  assert.match(answer, /Latest candle:/);
  assert.match(answer, /No active order block/);
});

test('Stoclio AI answers general platform questions without symbol data', () => {
  assert.match(answerStoclioAI('How are scores calculated?'), /score is a ranking/);
  assert.match(answerStoclioAI('Which timeframes are supported?'), /1M, 5M, 15M, 30M, 1H, 4H, 1D/);
  assert.match(answerStoclioAI('What is Stoclio?'), /enter an active F&O symbol/);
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
