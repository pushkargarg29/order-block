import type { ScanResult } from '@/lib/types';

export default function ScanOverview({ data }: { data: ScanResult }) {
  const bullish = data.rows.filter(row => !row.choppy && row.bias === 'bullish').length;
  const bearish = data.rows.filter(row => !row.choppy && row.bias === 'bearish').length;
  const rangeBound = data.rows.length - bullish - bearish;
  const coverage = Math.min(1, Math.max(0, data.scanCoverage ?? data.scanned / Math.max(data.total, 1)));

  return (
    <section className="scan-overview" aria-label="Current market scan summary">
      <div className="scan-overview-cell scan-overview-coverage">
        <small>UNIVERSE ANALYZED</small>
        <b>{data.scanned.toLocaleString('en-IN')}<span> / {data.total.toLocaleString('en-IN')}</span></b>
        <p>{(coverage * 100).toFixed(1)}% scan coverage · {data.failed} unavailable</p>
        <div className="scan-overview-track" role="img" aria-label={`${(coverage * 100).toFixed(1)} percent of the universe analyzed`}>
          <span style={{ width: `${coverage * 100}%` }} />
        </div>
      </div>
      <div className="scan-overview-cell">
        <small>BULLISH BIAS</small>
        <b className="bull">{bullish.toLocaleString('en-IN')}</b>
        <p>non-range-bound symbols</p>
      </div>
      <div className="scan-overview-cell">
        <small>BEARISH BIAS</small>
        <b className="bear">{bearish.toLocaleString('en-IN')}</b>
        <p>non-range-bound symbols</p>
      </div>
      <div className="scan-overview-cell">
        <small>RANGE-BOUND</small>
        <b>{rangeBound.toLocaleString('en-IN')}</b>
        <p>neutral or choppy symbols</p>
      </div>
    </section>
  );
}
