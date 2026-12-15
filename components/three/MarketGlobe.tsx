'use client';
import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { ScanResult, ScanRow, Timeframe } from '@/lib/types';
import { useScan } from '../useScan';
import { P, hexRgb, proj, rot, rgba, type V3, type View } from './engine';
import { useOrbit } from './useOrbit';
import Controls3D from './Controls';
import TfSwitch from '../TfSwitch';
import { useTimeframe } from '../TimeframeProvider';
import LiveBadge from '../LiveBadge';
import { f2, pct } from '../fmt';

const RADIUS = 6;
const BULL = hexRgb('#34d399');
const BEAR = hexRgb('#f87171');
const NEUTRAL = hexRgb('#a1a1aa');

type GlobePoint = { row: ScanRow; p: V3; color: [number, number, number]; featured: boolean };
type Hit = { x: number; y: number; r: number; depth: number; row: ScanRow };
type PointFilter = 'all' | 'bullish' | 'bearish' | 'neutral';

function globePoint(row: ScanRow): V3 {
  let hash = 0;
  for (let i = 0; i < row.symbol.length; i++) hash = (hash * 31 + row.symbol.charCodeAt(i)) >>> 0;
  const longitude = hash / 0x100000000 * Math.PI * 2;
  const latitude = Math.max(-1, Math.min(1, row.signed / 100)) * Math.PI * 0.42;
  const ring = Math.cos(latitude);
  return [Math.sin(longitude) * ring * RADIUS, Math.sin(latitude) * RADIUS, Math.cos(longitude) * ring * RADIUS];
}

export default function MarketGlobe() {
  const [tf, setTf] = useTimeframe();
  const { data, error, loading } = useScan(tf);

  if (loading && !data) return <div className="skeleton" style={{ height: 420 }} />;
  if (error && !data) return <div className="notice err" role="alert">⚠ {error}</div>;
  if (!data?.rows.length) return <div className="notice">Market data will appear after the next scan is complete.</div>;

  return <MarketGlobeContent data={data} tf={tf} setTf={setTf} />;
}

function MarketGlobeContent({ data, tf, setTf }: {
  data: ScanResult;
  tf: Timeframe;
  setTf: (timeframe: Timeframe) => void;
}) {
  const [filter, setFilter] = useState<PointFilter>('all');
  const router = useRouter();
  const [tip, setTip] = useState<{ x: number; y: number; row: ScanRow } | null>(null);
  const hits = useRef<Hit[]>([]);

  const points = useMemo<GlobePoint[]>(() => {
    const rows = data?.rows ?? [];
    const featured = new Set(
      [...rows].filter(row => !row.choppy && row.bias !== 'neutral')
        .sort((a, b) => b.rank - a.rank).slice(0, 8).map(row => row.symbol)
    );
    return rows.map(row => ({
      row,
      p: globePoint(row),
      color: row.choppy || row.bias === 'neutral' ? NEUTRAL : row.bias === 'bullish' ? BULL : BEAR,
      featured: featured.has(row.symbol)
    }));
  }, [data?.rows]);

  const pick = (x: number, y: number) => {
    let best: Hit | null = null;
    for (const hit of hits.current) {
      if (Math.hypot(hit.x - x, hit.y - y) <= hit.r + 5 && (!best || hit.depth < best.depth)) best = hit;
    }
    return best;
  };

  const render = (ctx: CanvasRenderingContext2D, view: View) => {
    const center = P([0, 0, 0], view);
    const edge = P([RADIUS, 0, 0], view);
    const radius = Math.hypot(edge[0] - center[0], edge[1] - center[1]);
    if (radius < 1) return;

    const orbit: V3[] = [];
    for (let i = 0; i <= 144; i++) {
      const angle = i / 144 * Math.PI * 2;
      orbit.push([Math.cos(angle) * (RADIUS + 0.55), Math.sin(angle) * (RADIUS + 0.55) * 0.32, Math.sin(angle) * (RADIUS + 0.55)]);
    }
    ctx.beginPath();
    orbit.forEach((point, index) => {
      const projected = P(point, view);
      if (index === 0) ctx.moveTo(projected[0], projected[1]);
      else ctx.lineTo(projected[0], projected[1]);
    });
    ctx.strokeStyle = 'rgba(255,255,255,.16)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    const globeFill = ctx.createRadialGradient(
      center[0] - radius * 0.38, center[1] - radius * 0.4, radius * 0.04,
      center[0], center[1], radius
    );
    globeFill.addColorStop(0, 'rgba(255,255,255,.12)');
    globeFill.addColorStop(0.42, 'rgba(255,255,255,.035)');
    globeFill.addColorStop(0.78, 'rgba(8,8,9,.72)');
    globeFill.addColorStop(1, 'rgba(0,0,0,.96)');
    ctx.beginPath();
    ctx.arc(center[0], center[1], radius, 0, Math.PI * 2);
    ctx.fillStyle = globeFill;
    ctx.fill();
    ctx.shadowColor = 'rgba(255,255,255,.18)';
    ctx.shadowBlur = 18;
    ctx.strokeStyle = 'rgba(255,255,255,.3)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.shadowBlur = 0;

    const drawGridPath = (path: V3[]) => {
      let segment: [number, number][] = [];
      const stroke = () => {
        if (segment.length > 1) {
          ctx.beginPath();
          ctx.moveTo(segment[0][0], segment[0][1]);
          for (let i = 1; i < segment.length; i++) ctx.lineTo(segment[i][0], segment[i][1]);
          ctx.stroke();
        }
        segment = [];
      };
      for (const point of path) {
        const turned = rot(point, view);
        if (turned[2] > 0) {
          stroke();
          continue;
        }
        const projected = proj(turned, view);
        segment.push([projected[0], projected[1]]);
      }
      stroke();
    };

    ctx.lineWidth = 0.8;
    ctx.strokeStyle = 'rgba(255,255,255,.14)';
    for (const latitude of [-60, -30, 0, 30, 60]) {
      const lat = latitude * Math.PI / 180;
      const path: V3[] = [];
      for (let i = 0; i <= 72; i++) {
        const lon = i / 72 * Math.PI * 2;
        path.push([RADIUS * Math.cos(lat) * Math.sin(lon), RADIUS * Math.sin(lat), RADIUS * Math.cos(lat) * Math.cos(lon)]);
      }
      drawGridPath(path);
    }
    for (let longitude = 0; longitude < Math.PI; longitude += Math.PI / 6) {
      const path: V3[] = [];
      for (let i = 0; i <= 48; i++) {
        const lat = (i / 48 - 0.5) * Math.PI;
        path.push([RADIUS * Math.cos(lat) * Math.sin(longitude), RADIUS * Math.sin(lat), RADIUS * Math.cos(lat) * Math.cos(longitude)]);
      }
      drawGridPath(path);
    }

    const scanLongitude = (Date.now() * 0.00045) % Math.PI;
    const scanPath: V3[] = [];
    for (let i = 0; i <= 64; i++) {
      const latitude = (i / 64 - 0.5) * Math.PI;
      scanPath.push([
        RADIUS * Math.cos(latitude) * Math.sin(scanLongitude),
        RADIUS * Math.sin(latitude),
        RADIUS * Math.cos(latitude) * Math.cos(scanLongitude)
      ]);
    }
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,.68)';
    ctx.lineWidth = 1.4;
    ctx.shadowColor = 'rgba(255,255,255,.6)';
    ctx.shadowBlur = 12;
    drawGridPath(scanPath);
    ctx.restore();

    const scanSweep = 0.5 + 0.5 * Math.sin(Date.now() * 0.0014);
    hits.current = [];
    const visible = points.filter(({ row }) => filter === 'all'
      || (filter === 'neutral' ? row.choppy || row.bias === 'neutral' : !row.choppy && row.bias === filter))
      .map(point => {
      const turned = rot(point.p, view);
      return { point, turned, screen: proj(turned, view) };
    }).filter(item => item.turned[2] <= 0);
    visible.sort((a, b) => b.turned[2] - a.turned[2]);

    for (const item of visible) {
      const [x, y, scale] = item.screen;
      const { point } = item;
      const size = Math.max(2.2, Math.min(5.2, (2.2 + point.row.score * 0.035) * scale / 38));
      if (point.featured) {
        const pulse = 0.32 + scanSweep * 0.2;
        const glow = ctx.createRadialGradient(x, y, 0, x, y, size * (2.5 + scanSweep));
        glow.addColorStop(0, rgba(point.color, 1, pulse));
        glow.addColorStop(1, rgba(point.color, 1, 0));
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, size * (2.5 + scanSweep), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fillStyle = rgba(point.color, 1.15, 0.92);
      ctx.fill();
      if (point.featured) {
        ctx.beginPath();
        ctx.arc(x, y, size + 1.5, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(point.color, 1, 0.75);
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      hits.current.push({ x, y, r: size + 1.5, depth: item.turned[2], row: point.row });
    }
  };

  const { wrapRef, canvasRef, zoomBy, reset } = useOrbit(render, [points, filter], {
    auto: true,
    onHover: (x, y) => {
      const hit = pick(x, y);
      setTip(hit ? { x: hit.x, y: hit.y, row: hit.row } : null);
      if (canvasRef.current) canvasRef.current.style.cursor = hit ? 'pointer' : 'grab';
    },
    onLeave: () => setTip(null),
    onClick: (x, y) => {
      const hit = pick(x, y);
      if (hit) router.push(`/chart/${encodeURIComponent(hit.row.symbol)}?tf=${tf}`);
    }
  });

  const bulls = data.rows.filter(row => !row.choppy && row.bias === 'bullish').length;
  const bears = data.rows.filter(row => !row.choppy && row.bias === 'bearish').length;
  const neutral = data.rows.length - bulls - bears;
  const leader = [...data.rows].filter(row => !row.choppy && row.bias !== 'neutral')
    .sort((a, b) => b.rank - a.rank)[0];
  const tipRow = tip?.row;
  const coverage = data.scanCoverage ?? data.scanned / Math.max(data.total, 1);
  const filters: { id: PointFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: data.rows.length },
    { id: 'bullish', label: 'Bullish', count: bulls },
    { id: 'bearish', label: 'Bearish', count: bears },
    { id: 'neutral', label: 'Range-bound', count: neutral }
  ];

  return (
    <div className="market-globe">
      <div className="market-globe-header">
        <div className="market-globe-status">
          <span className="market-globe-eyebrow">MARKET INTELLIGENCE · {tf.toUpperCase()}</span>
          <LiveBadge at={data.quoteAt === undefined ? data.at : data.quoteAt} coverage={data.quoteCoverage} scanCoverage={data.scanCoverage} sampleLabel="Scan" />
        </div>
        <div className="market-globe-timeframe">
          <small>TIMEFRAME</small>
          <TfSwitch value={tf} onChange={setTf} />
        </div>
      </div>
      <div className="market-globe-filters" role="group" aria-label="Filter globe markers by market direction">
        {filters.map(option => (
          <button
            key={option.id}
            type="button"
            className={filter === option.id ? 'active' : ''}
            aria-pressed={filter === option.id}
            onClick={() => { setFilter(option.id); setTip(null); hits.current = []; }}
          >
            {option.label}<span>{option.count}</span>
          </button>
        ))}
        <span className="market-globe-count">{visibleCount(points, filter)} markers visible</span>
      </div>
      <div className="market-globe-stage scene3d-stage" ref={wrapRef}>
        <div className="market-globe-label"><span className="live-dot" /> NSE F&amp;O SCAN <span>{data.scanned} / {data.total}</span></div>
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="img"
          aria-label={`Interactive market globe showing ${data.rows.length} NSE F&O stocks on ${tf}. Drag or use arrow keys to rotate; select a point to open its chart.`}
        />
        {tipRow && tip && (
          <div
            className="tip3d market-globe-tip"
            style={{
              left: Math.max(8, Math.min(tip.x + 14, (wrapRef.current?.clientWidth ?? 280) - 232)),
              top: Math.max(46, Math.min(tip.y + 14, (wrapRef.current?.clientHeight ?? 360) - 124))
            }}
            role="status"
          >
            <div className="market-globe-tip-head">
              <b>{tipRow.symbol}</b>
              <span className={`mono ${(tipRow.changePct ?? 0) >= 0 ? 'bull' : 'bear'}`}>{pct(tipRow.changePct)}</span>
            </div>
            <div className="market-globe-tip-price mono">{f2(tipRow.ltp)} <span className="dim">{tf.toUpperCase()}</span></div>
            <div className="market-globe-tip-score">
              <span>{tipRow.choppy ? 'Range-bound' : tipRow.bias} · Score</span><b>{tipRow.score}</b>
              <span className="market-globe-score-track"><i style={{ width: `${tipRow.score}%` }} /></span>
            </div>
            <div className="market-globe-tip-metrics">
              <span>RSI <b>{tipRow.rsi.toFixed(1)}</b></span>
              <span>RVOL <b>{tipRow.rvol.toFixed(2)}×</b></span>
              <span>HTF <b>{tipRow.ctx.htf ? tipRow.ctx.htf.align.toFixed(2) : '—'}</b></span>
            </div>
            {tipRow.ctx.oi && <div className="market-globe-tip-context">Futures OI · {tipRow.ctx.oi.buildup}</div>}
            <div className="market-globe-tip-context">Click marker to open chart</div>
          </div>
        )}
      </div>
      <aside className="market-globe-aside">
        <div className="market-globe-stat">
          <small>SCAN COVERAGE</small>
          <b>{(coverage * 100).toFixed(0)}<span>%</span></b>
          <p>{data.scanned} of {data.total} contracts analyzed · {data.failed} unavailable</p>
          <div className="market-globe-breadth scan-coverage-track" aria-label={`${(coverage * 100).toFixed(1)}% scan coverage`}>
            <span style={{ width: `${Math.min(100, Math.max(0, coverage * 100))}%` }} />
          </div>
        </div>
        <div className="market-globe-stat">
          <small>MARKET BREADTH</small>
          <b><span className="bull">{bulls}</span><span className="globe-separator"> / </span><span className="bear">{bears}</span></b>
          <p>qualifying bullish / bearish setups</p>
          <div className="market-globe-breadth" aria-label={`${bulls} bullish and ${bears} bearish setups`}>
            <span className="bull-fill" style={{ width: `${bulls / Math.max(data.rows.length, 1) * 100}%` }} />
            <span className="bear-fill" style={{ width: `${bears / Math.max(data.rows.length, 1) * 100}%` }} />
          </div>
        </div>
        <div className="market-globe-stat leader-stat">
          <small>TOP-RANKED SETUP</small>
          {leader ? (
            <button type="button" onClick={() => router.push(`/chart/${encodeURIComponent(leader.symbol)}?tf=${tf}`)}>
              <b>{leader.symbol}</b><span className={leader.bias === 'bullish' ? 'bull' : 'bear'}>{leader.bias} · {leader.score}</span>
            </button>
          ) : <p>No directional setups right now.</p>}
        </div>
        <div className="market-globe-stat market-globe-index">
          <small>INDEX / VOLATILITY</small>
          <div><span>NIFTY 50</span><b className="mono">{f2(data.regime?.nifty.ltp)}</b><em className={(data.regime?.nifty.chgPct ?? 0) >= 0 ? 'bull' : 'bear'}>{pct(data.regime?.nifty.chgPct)}</em></div>
          <div><span>INDIA VIX</span><b className="mono">{f2(data.regime?.vix.ltp)}</b><em>{data.regime?.vix.level ?? 'unavailable'}</em></div>
        </div>
        <div className="market-globe-legend">
          <span><i className="bull-dot" /> Bullish</span>
          <span><i className="bear-dot" /> Bearish</span>
          <span><i className="neutral-dot" /> Range-bound</span>
        </div>
      </aside>
      <Controls3D zoomBy={zoomBy} reset={reset} hint="Drag to rotate · use filters and timeframe to refine the scan" />
    </div>
  );
}

function visibleCount(points: GlobePoint[], filter: PointFilter) {
  return points.filter(({ row }) => filter === 'all'
    || (filter === 'neutral' ? row.choppy || row.bias === 'neutral' : !row.choppy && row.bias === filter)).length;
}
