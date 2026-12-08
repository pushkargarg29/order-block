export const MAX_WATCHLIST_SIZE = 30;
const SYMBOL_PATTERN = /^[A-Z0-9&-]{1,20}$/;

export function normalizeWatchlist(value: unknown, allowedSymbols: ReadonlySet<string>): string[] {
  if (!Array.isArray(value)) return [];
  const symbols: string[] = [];
  for (const candidate of value) {
    if (typeof candidate !== 'string') continue;
    const symbol = candidate.trim().toUpperCase();
    if (SYMBOL_PATTERN.test(symbol) && allowedSymbols.has(symbol) && !symbols.includes(symbol)) {
      symbols.push(symbol);
      if (symbols.length === MAX_WATCHLIST_SIZE) break;
    }
  }
  return symbols;
}

export function addWatchlistSymbol(
  current: string[],
  candidate: string,
  allowedSymbols: ReadonlySet<string>
): string[] {
  const symbol = candidate.trim().toUpperCase();
  if (!SYMBOL_PATTERN.test(symbol) || !allowedSymbols.has(symbol) || current.includes(symbol)
    || current.length >= MAX_WATCHLIST_SIZE) return current;
  return [...current, symbol];
}

export function removeWatchlistSymbol(current: string[], symbol: string): string[] {
  return current.filter(item => item !== symbol);
}
