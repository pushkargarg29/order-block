import type { Timeframe } from './types';

const SCAN_REFRESH_MS: Record<Timeframe, number> = {
  '5m': 180_000, '15m': 180_000, '30m': 180_000, '1h': 180_000, '4h': 180_000, '1d': 300_000
};

const CHART_REFRESH_MS: Record<Timeframe, number> = {
  '5m': 60_000, '15m': 60_000, '30m': 60_000, '1h': 60_000, '4h': 60_000, '1d': 300_000
};

export const TODAY_5M_CACHE_MS = 240_000;
const OFF_HOURS_TODAY_5M_CACHE_MS = 1_800_000;

export const scanRefreshMs = (tf: Timeframe) => SCAN_REFRESH_MS[tf];
export const chartRefreshMs = (tf: Timeframe) => CHART_REFRESH_MS[tf];
export const scanCacheSeconds = (tf: Timeframe, marketOpen: boolean) =>
  marketOpen ? Math.ceil(scanRefreshMs(tf) / 1000) : 900;
export const chartCacheSeconds = (tf: Timeframe) => Math.ceil(chartRefreshMs(tf) / 1000);
export const today5mCacheMs = (marketOpen: boolean, requestedMs = TODAY_5M_CACHE_MS) =>
  marketOpen ? Math.min(requestedMs, TODAY_5M_CACHE_MS) : OFF_HOURS_TODAY_5M_CACHE_MS;
