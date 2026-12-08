'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { isTimeframe, type Timeframe } from '@/lib/types';

type TimeframeContextValue = { timeframe: Timeframe; setTimeframe: (timeframe: Timeframe) => void; hydrated: boolean };
const TimeframeContext = createContext<TimeframeContextValue | null>(null);
const STORAGE_KEY = 'stoclio:timeframe:v2';
const LEGACY_STORAGE_KEY = 'stoclio:timeframe';

export default function TimeframeProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/';
  const search = useSearchParams().toString();
  const scope = pathname === '/' ? 'home' : pathname.split('/')[1] || 'home';
  const [timeframes, setTimeframes] = useState<Record<string, Timeframe>>({});
  const [readyScope, setReadyScope] = useState<string | null>(null);

  useEffect(() => {
    const urlTimeframe = new URLSearchParams(search).get('tf');
    let restored: Timeframe | null = isTimeframe(urlTimeframe) ? urlTimeframe : null;
    if (!restored) {
      try {
        const saved = localStorage.getItem(`${STORAGE_KEY}:${scope}`);
        if (isTimeframe(saved)) restored = saved;
        else if (scope === 'home') {
          const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
          if (isTimeframe(legacy)) restored = legacy;
        }
      } catch { /* storage unavailable */ }
    }
    if (restored) setTimeframes(current => ({ ...current, [scope]: restored }));
    setReadyScope(scope);
  }, [scope, search]);

  const setTimeframe = useCallback((next: Timeframe) => {
    setTimeframes(current => ({ ...current, [scope]: next }));
    try { localStorage.setItem(`${STORAGE_KEY}:${scope}`, next); } catch { /* storage unavailable */ }
  }, [scope]);

  return <TimeframeContext.Provider value={{ timeframe: timeframes[scope] ?? '15m', setTimeframe, hydrated: readyScope === scope }}>{children}</TimeframeContext.Provider>;
}

export function useTimeframe() {
  const context = useContext(TimeframeContext);
  if (!context) throw new Error('useTimeframe must be used within TimeframeProvider.');
  return [context.timeframe, context.setTimeframe, context.hydrated] as const;
}
