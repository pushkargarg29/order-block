'use client';
import { useEffect, useRef, useState } from 'react';
import {
  CandlestickSeries,
  ColorType,
  CrosshairMode,
  HistogramSeries,
  LineSeries,
  LineStyle,
  createChart,
  type IChartApi,
  type MouseEventParams,
  type ISeriesApi,
  type LogicalRange,
  type Time,
  type UTCTimestamp
} from 'lightweight-charts';
import type { Analysis, Candle, OptionWalls } from '@/lib/types';
import { calculateTechnicalIndicators, type QuantSignal } from '@/lib/technical';
import { fmtIST } from '@/lib/time';

type Props = { candles: Candle[]; a: Analysis | null; showFvg: boolean; showEma: boolean; showPlan: boolean; daily: boolean; walls?: OptionWalls | null; showWalls?: boolean; showVwap?: boolean; showBollinger?: boolean; showSupertrend?: boolean; showRsi?: boolean; showStochasticRsi?: boolean; showAtr?: boolean; showVolume?: boolean; showMacd?: boolean; signal?: QuantSignal | null; rangeKey?: string; initialCount?: number; interactive?: boolean; height?: number; compact?: boolean };
type ChartData = Pick<Props, 'candles' | 'a' | 'showFvg' | 'showEma' | 'showPlan' | 'daily' | 'walls' | 'showWalls' | 'showVwap' | 'showBollinger' | 'showSupertrend' | 'signal' | 'compact'>;

const utcTime = (timestamp: number): UTCTimestamp => Math.floor(timestamp / 1000) as UTCTimestamp;

function drawOverlays(canvas: HTMLCanvasElement, chart: IChartApi, series: ISeriesApi<'Candlestick'>, data: ChartData) {
  const pane = chart.paneSize();
  if (!pane.width || !pane.height) return;
  const dpr = window.devicePixelRatio || 1;
  const pixelWidth = Math.round(pane.width * dpr);
  const pixelHeight = Math.round(pane.height * dpr);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  canvas.style.width = `${pane.width}px`;
  canvas.style.height = `${pane.height}px`;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, pane.width, pane.height);
  if (!data.candles.length) return;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, pane.width, pane.height);
  ctx.clip();

  const timeScale = chart.timeScale();
  const xAt = (time: number) => timeScale.timeToCoordinate(utcTime(time));
  const yAt = (price: number) => series.priceToCoordinate(price);
  const index = new Map(data.candles.map((candle, i) => [candle.t, i]));

  if (data.a) {
  for (const zone of (data.compact ? (data.a.activeZone ? [data.a.activeZone] : []) : data.a.zones)) {
    const start = index.get(zone.startT);
    if (start == null) continue;
    const startX = xAt(zone.startT);
    if (startX == null) continue;
    const end = zone.endT == null ? pane.width : xAt(zone.endT) ?? pane.width;
    const top = yAt(zone.top), bottom = yAt(zone.bottom);
    if (top == null || bottom == null) continue;
    const left = Math.max(0, Math.min(startX, end));
    const right = Math.min(pane.width, Math.max(startX, end));
    if (right <= left) continue;

    const bull = zone.side === 'bull';
    const alpha = zone.invalidated ? 0.06 : 0.12 + zone.strength * 0.18;
    ctx.fillStyle = bull ? `rgba(52,211,153,${alpha})` : `rgba(248,113,113,${alpha})`;
    ctx.fillRect(left, Math.min(top, bottom), right - left, Math.abs(bottom - top));
    ctx.strokeStyle = zone.invalidated ? 'rgba(133,134,138,.5)' : bull ? '#34d399' : '#f87171';
    ctx.setLineDash(zone.invalidated ? [3, 3] : []);
    ctx.strokeRect(left, Math.min(top, bottom), right - left, Math.abs(bottom - top));
    ctx.setLineDash([]);
    if (!data.compact && !zone.invalidated && top >= 0 && top <= pane.height) {
      ctx.fillStyle = bull ? '#6ee7b7' : '#fca5a5';
      ctx.font = 'bold 11px Arial,sans-serif';
      ctx.fillText(`${bull ? 'Bull' : 'Bear'} OB ${zone.bottom.toFixed(2)}–${zone.top.toFixed(2)} · ${(zone.strength * 100).toFixed(0)}%`, left + 4, bull ? bottom + 13 : top - 5);
    }
  }

  if (data.showFvg) {
    for (const fvg of data.a.fvgs) {
      const start = index.get(fvg.t);
      if (start == null || start >= data.candles.length) continue;
      const x = xAt(fvg.t), top = yAt(fvg.top), bottom = yAt(fvg.bottom);
      if (x == null || top == null || bottom == null) continue;
      ctx.fillStyle = fvg.side === 'bull' ? 'rgba(52,211,153,.10)' : 'rgba(251,146,60,.10)';
      ctx.fillRect(Math.max(0, x), Math.min(top, bottom), pane.width - Math.max(0, x), Math.abs(bottom - top));
    }
  }

  const hline = (price: number | null, color: string, title: string, dash: number[]) => {
    if (price == null) return;
    const y = yAt(price);
    if (y == null || y < 0 || y > pane.height) return;
    ctx.strokeStyle = color;
    ctx.setLineDash(dash);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(pane.width, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 1;
    if (!data.compact) {
      ctx.fillStyle = color;
      ctx.font = 'bold 11px Arial,sans-serif';
      ctx.fillText(`${title} ${price.toFixed(2)}`, 6, y - 4);
    }
  };

  if (!data.compact) {
    hline(data.a.resistance, '#b4c3df', 'Resistance', [5, 5]);
    hline(data.a.support, '#b4c3df', 'Support', [5, 5]);
    for (const level of data.a.liquidity) {
      hline(level.price, 'rgba(251,191,36,.65)', `${level.side === 'buy' ? 'BSL' : 'SSL'}${level.count > 1 ? ` ×${level.count}` : ''}`, [2, 4]);
    }
    hline(data.a.liquidityLevel, '#fbbf24', 'Liquidity', [8, 5]);
    if (data.showWalls && data.walls) {
      hline(data.walls.callWall, 'rgba(248,113,113,.85)', 'Call OI wall', [10, 4]);
      hline(data.walls.putWall, 'rgba(52,211,153,.85)', 'Put OI wall', [10, 4]);
      hline(data.walls.maxPain, 'rgba(167,139,250,.8)', 'Max pain', [2, 6]);
    }
    if (data.showPlan && data.a.plan) {
      hline(data.a.plan.entry, '#d4d4d8', 'Entry', []);
      hline(data.a.plan.sl, '#f87171', 'SL', [4, 3]);
      data.a.plan.tps.slice(1).forEach((target, i) => hline(target.price, '#34d399', `TP${i + 2}`, [4, 3]));
      hline(data.a.plan.target, '#34d399', 'TP1', [4, 3]);
    }
    ctx.font = 'bold 10px Arial,sans-serif';
    for (const event of data.a.events) {
      const x = xAt(event.t), pivotX = xAt(event.pivotT), y = yAt(event.level);
      if (x == null || pivotX == null || y == null || x < 0 || pivotX > pane.width || y < 0 || y > pane.height) continue;
      ctx.strokeStyle = event.dir === 'bull' ? 'rgba(52,211,153,.7)' : 'rgba(248,113,113,.7)';
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(Math.max(0, pivotX), y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.fillText(event.kind, (Math.max(0, pivotX) + x) / 2 - 12, y + (event.dir === 'bull' ? -4 : 12));
    }
    for (const sweep of data.a.sweeps) {
      const x = xAt(sweep.t), y = yAt(sweep.price);
      if (x == null || y == null || x < 0 || x > pane.width || y < 0 || y > pane.height) continue;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  }
  if (data.signal) {
    const x = xAt(data.signal.time), y = yAt(data.signal.entry);
    if (x != null && y != null && x >= 0 && x <= pane.width && y >= 0 && y <= pane.height) {
      ctx.fillStyle = data.signal.direction === 'long' ? '#34d399' : '#f87171';
      ctx.beginPath();
      ctx.moveTo(x, y + (data.signal.direction === 'long' ? 8 : -8));
      ctx.lineTo(x - 6, y + (data.signal.direction === 'long' ? 18 : -18));
      ctx.lineTo(x + 6, y + (data.signal.direction === 'long' ? 18 : -18));
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

export default function CandleChart({ candles, a, showFvg, showEma, showPlan, daily, walls, showWalls = true, showVwap = false, showBollinger = false, showSupertrend = false, showRsi = false, showStochasticRsi = false, showAtr = false, showVolume = false, showMacd = false, signal = null, rangeKey = daily ? 'daily' : 'intraday', initialCount = 120, interactive = true, height, compact = false }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const chartElement = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const ema20Ref = useRef<ISeriesApi<'Line'> | null>(null);
  const ema50Ref = useRef<ISeriesApi<'Line'> | null>(null);
  const vwapRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bollingerUpperRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bollingerMiddleRef = useRef<ISeriesApi<'Line'> | null>(null);
  const bollingerLowerRef = useRef<ISeriesApi<'Line'> | null>(null);
  const supertrendRef = useRef<ISeriesApi<'Line'> | null>(null);
  const rsiRef = useRef<ISeriesApi<'Line'> | null>(null);
  const macdRef = useRef<ISeriesApi<'Line'> | null>(null);
  const macdSignalRef = useRef<ISeriesApi<'Line'> | null>(null);
  const macdHistogramRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const stochasticKRef = useRef<ISeriesApi<'Line'> | null>(null);
  const stochasticDRef = useRef<ISeriesApi<'Line'> | null>(null);
  const atrRef = useRef<ISeriesApi<'Line'> | null>(null);
  const volumeRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const candlesByTime = useRef(new Map<number, Candle>());
  const overlayData = useRef<ChartData>({ candles, a, showFvg, showEma, showPlan, daily, walls, showWalls, showVwap, showBollinger, showSupertrend, signal, compact });
  const drawRef = useRef<() => void>(() => {});
  const candleCount = useRef(0);
  const savedRange = useRef<LogicalRange | null>(null);
  const savedRangeKey = useRef<string | null>(null);
  const [hover, setHover] = useState<Candle | null>(null);

  useEffect(() => {
    const element = chartElement.current;
    const canvas = overlay.current;
    if (!element || !canvas) return;
    const chart = createChart(element, {
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: '#080809' },
        textColor: '#a1a1aa',
        attributionLogo: true
      },
      grid: {
        vertLines: { color: 'rgba(255,255,255,.07)' },
        horzLines: { color: 'rgba(255,255,255,.07)' }
      },
      rightPriceScale: {
        borderColor: 'rgba(255,255,255,.12)',
        minimumWidth: 76,
        scaleMargins: { top: 0.08, bottom: 0.08 }
      },
      leftPriceScale: { visible: false },
      timeScale: {
        borderColor: 'rgba(255,255,255,.12)',
        timeVisible: !daily,
        secondsVisible: false,
        rightOffset: 4,
        tickMarkFormatter: (time: Time) => {
          if (typeof time !== 'number') return '';
          return daily
            ? new Date(time * 1000).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short' })
            : fmtIST(time * 1000);
        }
      },
      localization: {
        locale: 'en-IN',
        priceFormatter: (price: number) => price.toFixed(2),
        timeFormatter: (time: Time) => typeof time === 'number' ? fmtIST(time * 1000, true) : String(time)
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: { color: 'rgba(212,212,216,.35)', style: LineStyle.Dashed },
        horzLine: { color: 'rgba(212,212,216,.35)', style: LineStyle.Dashed }
      },
      handleScroll: interactive ? { mouseWheel: false, pressedMouseMove: true, horzTouchDrag: true, vertTouchDrag: false } : false,
      handleScale: interactive ? { mouseWheel: true, pinch: true, axisPressedMouseMove: true, axisDoubleClickReset: true } : false
    });
    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#34d399',
      downColor: '#f87171',
      borderUpColor: '#34d399',
      borderDownColor: '#f87171',
      wickUpColor: '#34d399',
      wickDownColor: '#f87171',
      priceFormat: { type: 'price', precision: 2, minMove: 0.01 },
      priceLineColor: '#d4d4d8',
      priceLineStyle: LineStyle.Dotted,
      lastValueVisible: true
    });
    const ema20 = chart.addSeries(LineSeries, {
      color: 'rgba(212,212,216,.9)',
      lineWidth: 2,
      priceLineVisible: false,
      lastValueVisible: false,
      crosshairMarkerVisible: false
    });
    const ema50 = chart.addSeries(LineSeries, {
      color: 'rgba(167,139,250,.85)',
      lineWidth: 2,
      priceLineVisible: false,
      lastValueVisible: false,
      crosshairMarkerVisible: false
    });
    const addIndicatorLine = (color: string, lineWidth: 1 | 2 = 1) => chart.addSeries(LineSeries, {
      color, lineWidth, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false
    });
    const vwap = addIndicatorLine('#fbbf24', 2);
    const bollingerUpper = addIndicatorLine('rgba(96,165,250,.8)');
    const bollingerMiddle = addIndicatorLine('rgba(96,165,250,.5)');
    const bollingerLower = addIndicatorLine('rgba(96,165,250,.8)');
    const supertrend = addIndicatorLine('#fb923c', 2);
    const rsiPane = showRsi ? chart.addPane() : null;
    const rsi = rsiPane?.addSeries(LineSeries, {
      title: 'RSI 14', color: '#38bdf8', lineWidth: 2, priceLineVisible: false,
      lastValueVisible: true, crosshairMarkerVisible: false
    }) ?? null;
    if (rsiPane && rsi) {
      rsiPane.setHeight(70);
      rsi.createPriceLine({ price: 70, color: 'rgba(248,113,113,.65)', lineStyle: LineStyle.Dashed, axisLabelVisible: false, title: '70' });
      rsi.createPriceLine({ price: 30, color: 'rgba(52,211,153,.65)', lineStyle: LineStyle.Dashed, axisLabelVisible: false, title: '30' });
    }
    const macdPane = showMacd ? chart.addPane() : null;
    const macdHistogram = macdPane?.addSeries(HistogramSeries, {
      title: 'Histogram', base: 0, priceLineVisible: false, lastValueVisible: false,
      priceFormat: { type: 'price', precision: 2, minMove: 0.01 }
    }) ?? null;
    const macd = macdPane?.addSeries(LineSeries, {
      title: 'MACD', color: '#a78bfa', lineWidth: 2, priceLineVisible: false,
      lastValueVisible: true, crosshairMarkerVisible: false
    }) ?? null;
    const macdSignal = macdPane?.addSeries(LineSeries, {
      title: 'Signal', color: '#fbbf24', lineWidth: 1, priceLineVisible: false,
      lastValueVisible: true, crosshairMarkerVisible: false
    }) ?? null;
    if (macdPane) {
      macdPane.setHeight(78);
      macdHistogram?.createPriceLine({ price: 0, color: 'rgba(161,161,170,.45)', lineStyle: LineStyle.Dashed, axisLabelVisible: false });
    }
    const stochasticPane = showStochasticRsi ? chart.addPane() : null;
    const stochasticK = stochasticPane?.addSeries(LineSeries, { title: 'Stoch RSI %K', color: '#38bdf8', lineWidth: 2, priceLineVisible: false, lastValueVisible: true, crosshairMarkerVisible: false }) ?? null;
    const stochasticD = stochasticPane?.addSeries(LineSeries, { title: 'Stoch RSI %D', color: '#fbbf24', lineWidth: 1, priceLineVisible: false, lastValueVisible: true, crosshairMarkerVisible: false }) ?? null;
    if (stochasticPane) {
      stochasticPane.setHeight(78);
      stochasticK?.createPriceLine({ price: 80, color: 'rgba(248,113,113,.65)', lineStyle: LineStyle.Dashed, axisLabelVisible: false, title: '80' });
      stochasticK?.createPriceLine({ price: 20, color: 'rgba(52,211,153,.65)', lineStyle: LineStyle.Dashed, axisLabelVisible: false, title: '20' });
    }
    const atrPane = showAtr ? chart.addPane() : null;
    const atrSeries = atrPane?.addSeries(LineSeries, { title: 'ATR 14', color: '#fb923c', lineWidth: 2, priceLineVisible: false, lastValueVisible: true, crosshairMarkerVisible: false }) ?? null;
    if (atrPane) atrPane.setHeight(64);
    const volumePane = showVolume ? chart.addPane() : null;
    const volumeSeries = volumePane?.addSeries(HistogramSeries, { title: 'Volume', priceFormat: { type: 'volume' }, priceLineVisible: false, lastValueVisible: false }) ?? null;
    if (volumePane) volumePane.setHeight(58);
    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;
    ema20Ref.current = ema20;
    ema50Ref.current = ema50;
    vwapRef.current = vwap;
    bollingerUpperRef.current = bollingerUpper;
    bollingerMiddleRef.current = bollingerMiddle;
    bollingerLowerRef.current = bollingerLower;
    supertrendRef.current = supertrend;
    rsiRef.current = rsi;
    macdRef.current = macd;
    macdSignalRef.current = macdSignal;
    macdHistogramRef.current = macdHistogram;
    stochasticKRef.current = stochasticK;
    stochasticDRef.current = stochasticD;
    atrRef.current = atrSeries;
    volumeRef.current = volumeSeries;

    let frame = 0;
    const draw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (overlay.current) drawOverlays(overlay.current, chart, candleSeries, overlayData.current);
      });
    };
    drawRef.current = draw;
    chart.timeScale().subscribeVisibleLogicalRangeChange(draw);
    const onDoubleClick = () => chart.timeScale().fitContent();
    chart.subscribeDblClick(onDoubleClick);
    const onCrosshair = (param: MouseEventParams<Time>) => {
      if (param.time == null || typeof param.time !== 'number') {
        setHover(null);
        return;
      }
      draw();
      setHover(candlesByTime.current.get(param.time) ?? null);
    };
    chart.subscribeCrosshairMove(onCrosshair);
    const observer = new ResizeObserver(draw);
    observer.observe(element);

    return () => {
      observer.disconnect();
      chart.timeScale().unsubscribeVisibleLogicalRangeChange(draw);
      chart.unsubscribeDblClick(onDoubleClick);
      chart.unsubscribeCrosshairMove(onCrosshair);
      cancelAnimationFrame(frame);
      savedRange.current = chart.timeScale().getVisibleLogicalRange();
      savedRangeKey.current = rangeKey;
      chart.remove();
      chartRef.current = null;
      candleSeriesRef.current = null;
      ema20Ref.current = null;
      ema50Ref.current = null;
      vwapRef.current = null;
      bollingerUpperRef.current = null;
      bollingerMiddleRef.current = null;
      bollingerLowerRef.current = null;
      supertrendRef.current = null;
      rsiRef.current = null;
      macdRef.current = null;
      macdSignalRef.current = null;
      macdHistogramRef.current = null;
      drawRef.current = () => {};
      candleCount.current = 0;
    };
  }, [daily, initialCount, interactive, rangeKey, showMacd, showRsi, showStochasticRsi, showAtr, showVolume]);

  useEffect(() => {
    const chart = chartRef.current;
    const candleSeries = candleSeriesRef.current;
    const ema20 = ema20Ref.current;
    const ema50 = ema50Ref.current;
    const vwap = vwapRef.current;
    const bollingerUpper = bollingerUpperRef.current;
    const bollingerMiddle = bollingerMiddleRef.current;
    const bollingerLower = bollingerLowerRef.current;
    const supertrend = supertrendRef.current;
    if (!chart || !candleSeries || !ema20 || !ema50 || !vwap || !bollingerUpper || !bollingerMiddle || !bollingerLower || !supertrend) return;
    overlayData.current = { candles, a, showFvg, showEma, showPlan, daily, walls, showWalls, showVwap, showBollinger, showSupertrend, signal, compact };
    candlesByTime.current = new Map(candles.map(candle => [utcTime(candle.t), candle]));
    const indicators = calculateTechnicalIndicators(candles);

    const previousRange = chart.timeScale().getVisibleLogicalRange();
    const wasAtLatest = !previousRange || previousRange.to >= candleCount.current - 1.5;
    candleSeries.setData(candles.map(candle => ({
      time: utcTime(candle.t),
      open: candle.o,
      high: candle.h,
      low: candle.l,
      close: candle.c
    })));
    ema20.setData(candles.flatMap((candle, i) => {
      const value = indicators.ema20[i];
      return value == null ? [] : [{ time: utcTime(candle.t), value }];
    }));
    ema50.setData(candles.flatMap((candle, i) => {
      const value = indicators.ema50[i];
      return value == null ? [] : [{ time: utcTime(candle.t), value }];
    }));
    ema20.applyOptions({ visible: !compact && showEma });
    ema50.applyOptions({ visible: !compact && showEma });
    const setLine = (series: ISeriesApi<'Line'>, values: (number | null)[]) => series.setData(candles.flatMap((candle, i) => {
      const value = values[i];
      return value != null && Number.isFinite(value) ? [{ time: utcTime(candle.t), value }] : [];
    }));
    setLine(vwap, indicators.vwap);
    setLine(bollingerUpper, indicators.bollinger.upper);
    setLine(bollingerMiddle, indicators.bollinger.middle);
    setLine(bollingerLower, indicators.bollinger.lower);
    setLine(supertrend, indicators.supertrend.value);
    vwap.applyOptions({ visible: !compact && showVwap });
    bollingerUpper.applyOptions({ visible: !compact && showBollinger });
    bollingerMiddle.applyOptions({ visible: !compact && showBollinger });
    bollingerLower.applyOptions({ visible: !compact && showBollinger });
    supertrend.applyOptions({ visible: !compact && showSupertrend });
    if (rsiRef.current) setLine(rsiRef.current, indicators.rsi);
    if (stochasticKRef.current) setLine(stochasticKRef.current, indicators.stochasticRsi.k);
    if (stochasticDRef.current) setLine(stochasticDRef.current, indicators.stochasticRsi.d);
    if (atrRef.current) setLine(atrRef.current, indicators.atr);
    if (volumeRef.current) volumeRef.current.setData(candles.map((candle, i) => ({
      time: utcTime(candle.t),
      value: candle.v,
      color: candle.c >= candle.o ? 'rgba(52,211,153,.55)' : 'rgba(248,113,113,.55)'
    })));
    if (macdRef.current) setLine(macdRef.current, indicators.macd.value);
    if (macdSignalRef.current) setLine(macdSignalRef.current, indicators.macd.signal);
    if (macdHistogramRef.current) macdHistogramRef.current.setData(candles.flatMap((candle, i) => {
      const value = indicators.macd.histogram[i];
      return value == null || !Number.isFinite(value) ? [] : [{
        time: utcTime(candle.t), value,
        color: value >= 0 ? 'rgba(52,211,153,.6)' : 'rgba(248,113,113,.6)'
      }];
    }));

    if (!candles.length) {
      candleCount.current = 0;
      setHover(null);
    } else if (candleCount.current === 0) {
      if (savedRange.current && savedRangeKey.current === rangeKey) chart.timeScale().setVisibleLogicalRange(savedRange.current);
      else chart.timeScale().setVisibleLogicalRange({
          from: Math.max(0, candles.length - initialCount),
          to: candles.length + 3
        });
      savedRange.current = null;
      savedRangeKey.current = null;
    } else if (wasAtLatest) {
      chart.timeScale().scrollToRealTime();
    } else if (previousRange) {
      chart.timeScale().setVisibleLogicalRange(previousRange);
    }
    candleCount.current = candles.length;
    drawRef.current();
  }, [a, candles, compact, daily, initialCount, rangeKey, showBollinger, showEma, showFvg, showMacd, showPlan, showRsi, showStochasticRsi, showAtr, showVolume, showSupertrend, showVwap, showWalls, signal, walls]);

  return (
    <div ref={wrap} className={`chart-wrap${compact ? ' compact-chart' : ''}`} style={height ? { height } : undefined} role="img" aria-label="Order block candlestick chart">
      <div ref={chartElement} className="chart-engine" />
      <canvas ref={overlay} className="chart-overlay" aria-hidden="true" />
      {hover && !compact && (
        <div className="chart-crosshair-info">
          <b>{fmtIST(hover.t, true)}</b>
          <span>O {hover.o.toFixed(2)}</span>
          <span>H {hover.h.toFixed(2)}</span>
          <span>L {hover.l.toFixed(2)}</span>
          <span>C {hover.c.toFixed(2)}</span>
          <span>V {hover.v.toLocaleString('en-IN')}</span>
        </div>
      )}
      {!candles.length && <div className="notice chart-empty">Chart data is not available for this timeframe.</div>}
    </div>
  );
}
