import assert from 'node:assert/strict';
import test from 'node:test';
import { parseOptionChain, summarizeOptionChain } from '../lib/options';

test('option-chain parser sorts strikes and preserves quote and Greek fields', () => {
  const parsed = parseOptionChain({ data: [
    {
      strike_price: 200,
      underlying_spot_price: 198,
      call_options: { market_data: { ltp: 4.5, close_price: 3.8, oi: 120, prev_oi: 100 }, option_greeks: { iv: 18.2, delta: 0.4 } },
      put_options: null
    },
    {
      strike_price: 190,
      underlying_spot_price: 198,
      call_options: null,
      put_options: { market_data: { ltp: 2, oi: 300, prev_oi: 350 }, option_greeks: { iv: 21 } }
    },
    { strike_price: 'invalid', call_options: {}, put_options: {} },
    null
  ] });

  assert.equal(parsed.spot, 198);
  assert.deepEqual(parsed.rows.map(row => row.strike), [190, 200]);
  assert.equal(parsed.rows[0].call, null);
  assert.equal(parsed.rows[0].put?.oi, 300);
  assert.equal(parsed.rows[1].call?.ltp, 4.5);
  assert.equal(parsed.rows[1].call?.close, 3.8);
  assert.equal(parsed.rows[1].call?.iv, 18.2);
  assert.equal(parsed.rows[1].put, null);
});

test('option-chain metrics calculate OI totals, PCR, max pain, and the nearest ATM strike', () => {
  const rows = parseOptionChain({ data: [
    { strike_price: 90, call_options: { market_data: { oi: 100 } }, put_options: { market_data: { oi: 300 } } },
    { strike_price: 100, call_options: { market_data: { oi: 200 } }, put_options: { market_data: { oi: 100 } } },
    { strike_price: 110, call_options: { market_data: { oi: 400 } }, put_options: { market_data: { oi: 100 } } }
  ] }).rows;
  assert.deepEqual(summarizeOptionChain(rows, 104), {
    callOi: 700, putOi: 500, pcr: 500 / 700, maxPain: 100, atmStrike: 100
  });
  assert.equal(summarizeOptionChain([], null).pcr, null);
  assert.equal(summarizeOptionChain([], null).maxPain, null);
});
