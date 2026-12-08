import type { Candle, Timeframe } from './types';
import { INTRADAY_MINUTES } from './types';
import { intradayBucket } from './indicators';

export type FeedTick = { key: string; ltp: number; cp: number; tradeAt: number; receivedAt: number };
export type LiveCandleTick = { ltp: number; at: number };

type Field = { number: number; wire: number; value: bigint | Uint8Array; next: number };

function varint(data: Uint8Array, offset: number, end = data.length): [bigint, number] {
  let value = 0n;
  for (let shift = 0n; offset < end && shift <= 63n; shift += 7n) {
    const byte = data[offset++];
    value |= BigInt(byte & 0x7f) << shift;
    if ((byte & 0x80) === 0) return [value, offset];
  }
  throw new Error('Malformed protobuf varint');
}

function field(data: Uint8Array, offset: number): Field {
  const [tag, start] = varint(data, offset);
  const number = Number(tag >> 3n), wire = Number(tag & 7n);
  if (!number) throw new Error('Malformed protobuf field');
  if (wire === 0) {
    const [value, next] = varint(data, start);
    return { number, wire, value, next };
  }
  if (wire === 1) {
    if (start + 8 > data.length) throw new Error('Truncated protobuf fixed64');
    return { number, wire, value: data.subarray(start, start + 8), next: start + 8 };
  }
  if (wire === 2) {
    const [length, content] = varint(data, start);
    const next = content + Number(length);
    if (next > data.length) throw new Error('Truncated protobuf message');
    return { number, wire, value: data.subarray(content, next), next };
  }
  if (wire === 5) {
    if (start + 4 > data.length) throw new Error('Truncated protobuf fixed32');
    return { number, wire, value: data.subarray(start, start + 4), next: start + 4 };
  }
  throw new Error('Unsupported protobuf wire type');
}

function double(value: bigint | Uint8Array): number {
  if (!(value instanceof Uint8Array) || value.length !== 8) return 0;
  return new DataView(value.buffer, value.byteOffset, 8).getFloat64(0, true);
}

function parseLtpc(data: Uint8Array) {
  let ltp = 0, cp = 0, tradeAt = 0;
  for (let offset = 0; offset < data.length;) {
    const f = field(data, offset); offset = f.next;
    if (f.number === 1 && f.wire === 1) ltp = double(f.value);
    else if (f.number === 2 && f.wire === 0) tradeAt = Number(f.value);
    else if (f.number === 4 && f.wire === 1) cp = double(f.value);
  }
  return { ltp, cp, tradeAt };
}

function parseMarketFullFeed(data: Uint8Array) {
  for (let offset = 0; offset < data.length;) {
    const f = field(data, offset); offset = f.next;
    if (f.number === 1 && f.wire === 2) return parseLtpc(f.value as Uint8Array);
  }
  return null;
}

function parseFullFeed(data: Uint8Array) {
  for (let offset = 0; offset < data.length;) {
    const f = field(data, offset); offset = f.next;
    if ((f.number === 1 || f.number === 2) && f.wire === 2) return parseMarketFullFeed(f.value as Uint8Array);
  }
  return null;
}

function parseFeed(data: Uint8Array) {
  for (let offset = 0; offset < data.length;) {
    const f = field(data, offset); offset = f.next;
    if (f.number === 1 && f.wire === 2) return parseLtpc(f.value as Uint8Array);
    if (f.number === 2 && f.wire === 2) return parseFullFeed(f.value as Uint8Array);
  }
  return null;
}

function parseMapEntry(data: Uint8Array) {
  let key = '', feed: ReturnType<typeof parseFeed> = null;
  for (let offset = 0; offset < data.length;) {
    const f = field(data, offset); offset = f.next;
    if (f.number === 1 && f.wire === 2) key = new TextDecoder().decode(f.value as Uint8Array);
    else if (f.number === 2 && f.wire === 2) feed = parseFeed(f.value as Uint8Array);
  }
  return { key, feed };
}

/** Decodes the LTPC subset of Upstox V3's FeedResponse protobuf. */
export function decodeUpstoxFeed(data: Uint8Array): FeedTick[] {
  let receivedAt = Date.now();
  const feeds: Uint8Array[] = [];
  for (let offset = 0; offset < data.length;) {
    const f = field(data, offset); offset = f.next;
    if (f.number === 2 && f.wire === 2) feeds.push(f.value as Uint8Array);
    else if (f.number === 3 && f.wire === 0) receivedAt = Number(f.value);
  }
  return feeds.flatMap(entry => {
    const { key, feed } = parseMapEntry(entry);
    if (!key || !feed || !Number.isFinite(feed.ltp) || feed.ltp <= 0) return [];
    return [{ key, ...feed, receivedAt: receivedAt || Date.now() }];
  });
}

/** Applies a streamed trade as a zero-volume provisional candle until REST OHLCV replaces it. */
export function applyLiveCandle(candles: Candle[], tf: Exclude<Timeframe, '1d'>, tick: LiveCandleTick): Candle[] {
  if (!Number.isFinite(tick.at) || !Number.isFinite(tick.ltp) || tick.ltp <= 0) return candles;
  const duration = INTRADAY_MINUTES[tf] * 60000;
  const bucket = intradayBucket(duration);
  const last = candles[candles.length - 1];
  if (last && bucket(last.t) === bucket(tick.at)) {
    const out = candles.slice();
    out[out.length - 1] = { ...last, c: tick.ltp, h: Math.max(last.h, tick.ltp), l: Math.min(last.l, tick.ltp) };
    return out;
  }
  const istOffset = 19_800_000, sessionOpen = 33_300_000;
  const t = bucket(tick.at) * duration - istOffset + sessionOpen;
  return [...candles, { t, o: tick.ltp, h: tick.ltp, l: tick.ltp, c: tick.ltp, v: 0 }];
}
