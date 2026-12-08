import assert from 'node:assert/strict';
import test from 'node:test';
import { availabilityLabel, coverageLabel, scanErrorMessage } from '../lib/scan-health';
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

test('watchlist only retains unique active symbols and applies the item limit', () => {
  const allowed = new Set(['INFY', 'RELIANCE', 'TCS']);
  assert.deepEqual(normalizeWatchlist([' infy ', 'INFY', 'UNKNOWN', 42, 'TCS'], allowed), ['INFY', 'TCS']);
  assert.deepEqual(addWatchlistSymbol(['INFY'], ' tcs ', allowed), ['INFY', 'TCS']);
  assert.deepEqual(addWatchlistSymbol(['INFY'], 'UNKNOWN', allowed), ['INFY']);
  assert.deepEqual(removeWatchlistSymbol(['INFY', 'TCS'], 'INFY'), ['TCS']);
  const full = Array.from({ length: MAX_WATCHLIST_SIZE }, (_, index) => `S${index}`);
  assert.equal(addWatchlistSymbol(full, 'INFY', new Set([...full, 'INFY'])), full);
});
