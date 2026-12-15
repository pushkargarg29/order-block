export const MINIMUM_SCAN_COVERAGE = 0.8;

export function hasMinimumScanCoverage(scanned: number, total: number): boolean {
  return Number.isFinite(scanned) && Number.isFinite(total) && total > 0 && scanned / total >= MINIMUM_SCAN_COVERAGE;
}

export function scanFailureCooldownMs(error: unknown, fallbackMs = 30_000): number {
  if (!error || typeof error !== 'object') return fallbackMs;
  if ('retryAfterMs' in error && typeof error.retryAfterMs === 'number' && Number.isFinite(error.retryAfterMs) && error.retryAfterMs > 0) {
    return error.retryAfterMs;
  }
  if ('retryAfterSeconds' in error && typeof error.retryAfterSeconds === 'number' && Number.isFinite(error.retryAfterSeconds) && error.retryAfterSeconds > 0) {
    return error.retryAfterSeconds * 1000;
  }
  return fallbackMs;
}

export function coverageLabel(ratio: number | undefined): string {
  return typeof ratio === 'number' && Number.isFinite(ratio)
    ? `${(ratio * 100).toFixed(1)}%`
    : 'Not reported';
}

export function availabilityLabel(available: number, requested: number): string {
  if (!Number.isFinite(available) || !Number.isFinite(requested)) return 'Not reported';
  return requested > 0 ? `${available}/${requested}` : 'Not requested';
}

export function scanErrorMessage(error: unknown): string {
  if (error instanceof Error && (error.name === 'TimeoutError' || /\b(?:signal timed out|timed out|timeout)\b/i.test(error.message))) {
    return 'This timeframe scan is taking longer than usual. The latest available data is shown; retry shortly.';
  }
  return error instanceof Error ? error.message : 'Market data is temporarily unavailable.';
}
