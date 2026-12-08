'use client';
import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { ScanRow } from '@/lib/types';
import { useScan } from '../useScan';
import { P, hexRgb, proj, rot, rgba, type V3, type View } from './engine';
import { useOrbit } from './useOrbit';
import Controls3D from './Controls';
import { f2, pct } from '../fmt';

const RADIUS = 6;
const BULL = hexRgb('#34d399');
const BEAR = hexRgb('#f87171');
const NEUTRAL = hexRgb('#a1a1aa');

type GlobePoint = { row: ScanRow; p: V3; color: [number, number, number]; featured: boolean };
type Hit = { x: number; y: number; r: number; depth: number; row: ScanRow };

function globePoint(index: number, total: number): V3 {
  const y = 1 - 2 * (index + 0.5) / total;
  const ring = Math.sqrt(1 - y * y);
  const angle = index * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(angle) * ring * RADIUS, y * RADIUS, Math.sin(angle) * ring * RADIUS];
}

export default function MarketGlobe() {
  const { data, error, loading } = useScan('15m');
  const router = useRouter();
  const [tip, setTip] = useState<{ x: number; y: number; row: ScanRow } | null>(null);
  const hits = useRef<Hit[]>([]);

  const points = useMemo<GlobePoint[]>(() => {
    const rows = data?.rows ?? [];
    const featured = new Set(
      [...rows].filter(row => !row.choppy && row.bias !== 'neutral')
        .sort((a, b) => b.rank - a.rank).slice(0, 8).map(row => row.symbol)
    );
    return rows.map((row, index) => ({
      row,
      p: globePoint(index, rows.length),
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

    const globeFill = ctx.createRadialGradient(
      center[0] - radius * 0.38, center[1] - radius * 0.4, radius * 0.04,
      center[0], center[1], radius
    );
    globeFill.addColorStop(0, 'rgba(255,255,255,.09)');
    globeFill.addColorStop(0.5, 'rgba(255,255,255,.025)');
    globeFill.addColorStop(1, 'rgba(0,0,0,.7)');
    ctx.beginPath();
    ctx.arc(center[0], center[1], radius, 0, Math.PI * 2);
    ctx.fillStyle = globeFill;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.2)';
    ctx.lineWidth = 1;
    ctx.stroke();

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

    hits.current = [];
    const visible = points.map(point => {
      const turned = rot(point.p, view);
      return { point, turned, screen: proj(turned, view) };
    }).filter(item => item.turned[2] <= 0);
    visible.sort((a, b) => b.turned[2] - a.turned[2]);

    for (const item of visible) {
      const [x, y, scale] = item.screen;
      const { point } = item;
      const size = Math.max(2.2, Math.min(5.2, (2.2 + point.row.score * 0.035) * scale / 38));
      if (point.featured) {
        const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 3);
        glow.addColorStop(0, rgba(point.color, 1, 0.45));
        glow.addColorStop(1, rgba(point.color, 1, 0));
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, size * 3, 0, Math.PI * 2);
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

  const { wrapRef, canvasRef, zoomBy, reset } = useOrbit(render, [points], {
    auto: true,
    onHover: (x, y) => {
      const hit = pick(x, y);
      setTip(hit ? { x: hit.x, y: hit.y, row: hit.row } : null);
      if (canvasRef.current) canvasRef.current.style.cursor = hit ? 'pointer' : 'grab';
    },
    onLeave: () => setTip(null),
    onClick: (x, y) => {
      const hit = pick(x, y);
      if (hit) router.push(`/chart/${encodeURIComponent(hit.row.symbol)}?tf=15m`);
    }
  });

  if (loading && !data) return <div className="skeleton" style={{ height: 420 }} />;
  if (error && !data) return <div className="notice err" role="alert">⚠ {error}</div>;
  if (!data?.rows.length) return <div className="notice">Market data will appear after the next scan is complete.</div>;

  const bulls = data.rows.filter(row => !row.choppy && row.bias === 'bullish').length;
  const bears = data.rows.filter(row => !row.choppy && row.bias === 'bearish').length;
  const leader = [...data.rows].filter(row => !row.choppy && row.bias !== 'neutral')
    .sort((a, b) => b.rank - a.rank)[0];
  const tipRow = tip?.row;

  return (
    <div className="market-globe">
      <div className="market-globe-stage scene3d-stage" ref={wrapRef}>
        <div className="market-globe-label"><span className="live-dot" /> LIVE NSE F&amp;O <span>15M SCAN</span></div>
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="img"
          aria-label={`Interactive market globe showing ${data.rows.length} active NSE F&O stocks. Drag or use arrow keys to rotate; select a point to open its chart.`}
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
            <b>{tipRow.symbol}</b> <span className="mono">{f2(tipRow.ltp)}</span>
            <span className={`mono ${(tipRow.changePct ?? 0) >= 0 ? 'bull' : 'bear'}`}>{pct(tipRow.changePct)}</span>
            <div className="dim">{tipRow.choppy ? 'Range-bound' : tipRow.bias} · Score {tipRow.score}</div>
            <div className="dim">Select point to open chart</div>
          </div>
        )}
      </div>
      <aside className="market-globe-aside">
        <div className="market-globe-stat">
          <small>ACTIVE CONTRACTS</small>
          <b>{data.scanned}<span> / {data.total}</span></b>
          <p>stocks scanned this cycle</p>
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
            <button type="button" onClick={() => router.push(`/chart/${encodeURIComponent(leader.symbol)}?tf=15m`)}>
              <b>{leader.symbol}</b><span className={leader.bias === 'bullish' ? 'bull' : 'bear'}>{leader.bias} · {leader.score}</span>
            </button>
          ) : <p>No directional setups right now.</p>}
        </div>
        <div className="market-globe-legend">
          <span><i className="bull-dot" /> Bullish</span>
          <span><i className="bear-dot" /> Bearish</span>
          <span><i className="neutral-dot" /> Range-bound</span>
        </div>
      </aside>
      <Controls3D zoomBy={zoomBy} reset={reset} hint="Drag to rotate · select a stock to open its chart" />
    </div>
  );
}
