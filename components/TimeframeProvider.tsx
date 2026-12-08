'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { isTimeframe, type Timeframe } from '@/lib/types';

type TimeframeContextValue = { timeframe: Timeframe; setTimeframe: (timeframe: Timeframe) => void; hydrated: boolean };
const TimeframeContext = createContext<TimeframeContextValue | null>(null);
const STORAGE_KEY = 'stoclio:timeframe';

export default function TimeframeProvider({ children }: { children: ReactNode }) {
  const [timeframe, setTimeframeState] = useState<Timeframe>('15m');
  const [hydrated, setHydrated] = useState(false);
  const setTimeframe = useCallback((next: Timeframe) => {
    setTimeframeState(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* storage unavailable */ }
  }, []);

  useEffect(() => {
    const urlTimeframe = new URLSearchParams(window.location.search).get('tf');
    let restored: Timeframe | null = isTimeframe(urlTimeframe) ? urlTimeframe : null;
    if (!restored && urlTimeframe != null) restored = '15m';
    if (!restored) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (isTimeframe(saved)) restored = saved;
      } catch { /* storage unavailable */ }
    }
    if (restored) setTimeframe(restored);
    setHydrated(true);
  }, [setTimeframe]);

  return <TimeframeContext.Provider value={{ timeframe, setTimeframe, hydrated }}>{children}</TimeframeContext.Provider>;
}

export function useTimeframe() {
  const context = useContext(TimeframeContext);
  if (!context) throw new Error('useTimeframe must be used within TimeframeProvider.');
  return [context.timeframe, context.setTimeframe, context.hydrated] as const;
}
