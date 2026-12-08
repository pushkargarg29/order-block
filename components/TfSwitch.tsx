'use client';
import { useEffect, useRef } from 'react';
import { TIMEFRAMES, type Timeframe } from '@/lib/types';
import { prefetchScan } from './useScan';
const label: Record<Timeframe, string> = { '1m': '1m', '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1H', '4h': '4H', '1d': '1D' };
export default function TfSwitch({ value, onChange, onIntent }: { value: Timeframe; onChange: (t: Timeframe) => void; onIntent?: (t: Timeframe) => void }) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelWarm = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
  const warm = (tf: Timeframe) => {
    cancelWarm();
    if (tf !== value) timer.current = setTimeout(() => { onIntent?.(tf); prefetchScan(tf); }, 600);
  };
  useEffect(() => cancelWarm, []);
  return <div className="seg tf-switch" role="tablist" aria-label="Analysis timeframe">{TIMEFRAMES.map(t => <button key={t} className={t === value ? 'on' : ''} onPointerEnter={() => warm(t)} onPointerLeave={cancelWarm} onClick={() => { cancelWarm(); onChange(t); }} role="tab" aria-selected={t === value}>{label[t]}</button>)}</div>;
}
