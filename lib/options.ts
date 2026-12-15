export type OptionRight = 'CE' | 'PE';

export type OptionContract = {
  expiry: string;
  strike: number;
  right: OptionRight;
  key: string;
  symbol: string;
  lotSize: number;
};

export type OptionSideQuote = {
  ltp: number | null;
  close: number | null;
  volume: number | null;
  oi: number | null;
  previousOi: number | null;
  bid: number | null;
  bidQuantity: number | null;
  ask: number | null;
  askQuantity: number | null;
  iv: number | null;
  delta: number | null;
  gamma: number | null;
  theta: number | null;
  vega: number | null;
  probabilityOfProfit: number | null;
};

export type OptionChainRow = {
  strike: number;
  call: OptionSideQuote | null;
  put: OptionSideQuote | null;
};

export type OptionChainMetrics = {
  callOi: number;
  putOi: number;
  pcr: number | null;
  maxPain: number | null;
  atmStrike: number | null;
};

export type OptionChainData = {
  spot: number | null;
  rows: OptionChainRow[];
};

function record(value: unknown): Record<string, unknown> | null {
  return value != null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

function numberOrNull(value: unknown): number | null {
  if (value == null || value === '') return null;
  const parsed = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseSide(value: unknown): OptionSideQuote | null {
  const side = record(value);
  if (!side) return null;
  const market = record(side.market_data);
  const greeks = record(side.option_greeks);
  if (!market && !greeks) return null;
  return {
    ltp: numberOrNull(market?.ltp),
    close: numberOrNull(market?.close_price),
    volume: numberOrNull(market?.volume),
    oi: numberOrNull(market?.oi),
    previousOi: numberOrNull(market?.prev_oi),
    bid: numberOrNull(market?.bid_price),
    bidQuantity: numberOrNull(market?.bid_qty),
    ask: numberOrNull(market?.ask_price),
    askQuantity: numberOrNull(market?.ask_qty),
    iv: numberOrNull(greeks?.iv),
    delta: numberOrNull(greeks?.delta),
    gamma: numberOrNull(greeks?.gamma),
    theta: numberOrNull(greeks?.theta),
    vega: numberOrNull(greeks?.vega),
    probabilityOfProfit: numberOrNull(greeks?.pop)
  };
}

export function parseOptionChain(raw: unknown): OptionChainData {
  const envelope = record(raw);
  const source = Array.isArray(envelope?.data) ? envelope.data : [];
  let spot: number | null = null;
  const rows: OptionChainRow[] = [];

  for (const value of source) {
    const item = record(value);
    if (!item) continue;
    const strike = numberOrNull(item.strike_price);
    if (strike == null || strike <= 0) continue;
    spot ??= numberOrNull(item.underlying_spot_price);
    rows.push({ strike, call: parseSide(item.call_options), put: parseSide(item.put_options) });
  }

  rows.sort((a, b) => a.strike - b.strike);
  return { spot, rows };
}

export function summarizeOptionChain(rows: OptionChainRow[], spot: number | null): OptionChainMetrics {
  const callOi = rows.reduce((total, row) => total + (row.call?.oi ?? 0), 0);
  const putOi = rows.reduce((total, row) => total + (row.put?.oi ?? 0), 0);
  let maxPain: number | null = null;
  let minimumPain = Infinity;

  for (const settlement of rows) {
    let pain = 0;
    for (const option of rows) {
      pain += (option.call?.oi ?? 0) * Math.max(0, settlement.strike - option.strike);
      pain += (option.put?.oi ?? 0) * Math.max(0, option.strike - settlement.strike);
    }
    if (pain < minimumPain) {
      minimumPain = pain;
      maxPain = settlement.strike;
    }
  }

  const atmStrike = spot == null || !rows.length
    ? null
    : rows.reduce((closest, row) => Math.abs(row.strike - spot) < Math.abs(closest.strike - spot) ? row : closest).strike;

  return { callOi, putOi, pcr: callOi > 0 ? putOi / callOi : null, maxPain, atmStrike };
}
