'use client';
import { useEffect } from 'react';
import { prefetchChart } from './chartCache';
import { prefetchScan } from './useScan';
import { useTimeframe } from './TimeframeProvider';

/**
 * Makes navigation feel instant:
 *  - preloads a stock's chart the moment the user hovers, focuses or touches a chart link;
 *  - loads the selected timeframe scan in the background on first idle.
 */
export default function Prefetcher() {
  const [tf, , hydrated] = useTimeframe();
  useEffect(() => {
    const onIntent = (ev: Event) => {
      const a = (ev.target as Element | null)?.closest?.('a[href^="/chart/"]') as HTMLAnchorElement | null;
      if (!a) return;
      const u = new URL(a.href, location.origin);
      const sym = decodeURIComponent(u.pathname.split('/')[2] ?? '').toUpperCase();
      if (/^[A-Z0-9&\-]{1,20}$/.test(sym)) prefetchChart(sym, u.searchParams.get('tf') ?? tf).catch(() => {});
    };
    document.addEventListener('pointerover', onIntent, { passive: true });
    document.addEventListener('touchstart', onIntent, { passive: true });
    document.addEventListener('focusin', onIntent);
    return () => {
      document.removeEventListener('pointerover', onIntent);
      document.removeEventListener('touchstart', onIntent);
      document.removeEventListener('focusin', onIntent);
    };
  }, [tf]);
  useEffect(() => {
    if (!hydrated) return;
    const idle = (cb: () => void) => ('requestIdleCallback' in window ? (window as unknown as { requestIdleCallback: (f: () => void) => number }).requestIdleCallback(cb) : setTimeout(cb, 800));
    idle(() => prefetchScan(tf));
  }, [tf, hydrated]);
  return null;
}
