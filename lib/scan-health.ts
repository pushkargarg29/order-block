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
