module.exports = [
"[project]/components/CandleChart.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CandleChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lightweight-charts/dist/lightweight-charts.development.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$technical$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/technical.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const utcTime = (timestamp)=>Math.floor(timestamp / 1000);
function drawOverlays(canvas, chart, series, data) {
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
    const xAt = (time)=>timeScale.timeToCoordinate(utcTime(time));
    const yAt = (price)=>series.priceToCoordinate(price);
    const index = new Map(data.candles.map((candle, i)=>[
            candle.t,
            i
        ]));
    if (data.a) {
        for (const zone of data.compact ? data.a.activeZone ? [
            data.a.activeZone
        ] : [] : data.a.zones){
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
            ctx.setLineDash(zone.invalidated ? [
                3,
                3
            ] : []);
            ctx.strokeRect(left, Math.min(top, bottom), right - left, Math.abs(bottom - top));
            ctx.setLineDash([]);
            if (!data.compact && !zone.invalidated && top >= 0 && top <= pane.height) {
                ctx.fillStyle = bull ? '#6ee7b7' : '#fca5a5';
                ctx.font = 'bold 11px Arial,sans-serif';
                ctx.fillText(`${bull ? 'Bull' : 'Bear'} OB ${zone.bottom.toFixed(2)}–${zone.top.toFixed(2)} · ${(zone.strength * 100).toFixed(0)}%`, left + 4, bull ? bottom + 13 : top - 5);
            }
        }
        if (data.showFvg) {
            for (const fvg of data.a.fvgs){
                const start = index.get(fvg.t);
                if (start == null || start >= data.candles.length) continue;
                const x = xAt(fvg.t), top = yAt(fvg.top), bottom = yAt(fvg.bottom);
                if (x == null || top == null || bottom == null) continue;
                ctx.fillStyle = fvg.side === 'bull' ? 'rgba(52,211,153,.10)' : 'rgba(251,146,60,.10)';
                ctx.fillRect(Math.max(0, x), Math.min(top, bottom), pane.width - Math.max(0, x), Math.abs(bottom - top));
            }
        }
        const hline = (price, color, title, dash)=>{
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
            hline(data.a.resistance, '#b4c3df', 'Resistance', [
                5,
                5
            ]);
            hline(data.a.support, '#b4c3df', 'Support', [
                5,
                5
            ]);
            for (const level of data.a.liquidity){
                hline(level.price, 'rgba(251,191,36,.65)', `${level.side === 'buy' ? 'BSL' : 'SSL'}${level.count > 1 ? ` ×${level.count}` : ''}`, [
                    2,
                    4
                ]);
            }
            hline(data.a.liquidityLevel, '#fbbf24', 'Liquidity', [
                8,
                5
            ]);
            if (data.showWalls && data.walls) {
                hline(data.walls.callWall, 'rgba(248,113,113,.85)', 'Call OI wall', [
                    10,
                    4
                ]);
                hline(data.walls.putWall, 'rgba(52,211,153,.85)', 'Put OI wall', [
                    10,
                    4
                ]);
                hline(data.walls.maxPain, 'rgba(167,139,250,.8)', 'Max pain', [
                    2,
                    6
                ]);
            }
            if (data.showPlan && data.a.plan) {
                hline(data.a.plan.entry, '#d4d4d8', 'Entry', []);
                hline(data.a.plan.sl, '#f87171', 'SL', [
                    4,
                    3
                ]);
                data.a.plan.tps.slice(1).forEach((target, i)=>hline(target.price, '#34d399', `TP${i + 2}`, [
                        4,
                        3
                    ]));
                hline(data.a.plan.target, '#34d399', 'TP1', [
                    4,
                    3
                ]);
            }
            ctx.font = 'bold 10px Arial,sans-serif';
            for (const event of data.a.events){
                const x = xAt(event.t), pivotX = xAt(event.pivotT), y = yAt(event.level);
                if (x == null || pivotX == null || y == null || x < 0 || pivotX > pane.width || y < 0 || y > pane.height) continue;
                ctx.strokeStyle = event.dir === 'bull' ? 'rgba(52,211,153,.7)' : 'rgba(248,113,113,.7)';
                ctx.setLineDash([
                    2,
                    2
                ]);
                ctx.beginPath();
                ctx.moveTo(Math.max(0, pivotX), y);
                ctx.lineTo(x, y);
                ctx.stroke();
                ctx.setLineDash([]);
                ctx.fillStyle = ctx.strokeStyle;
                ctx.fillText(event.kind, (Math.max(0, pivotX) + x) / 2 - 12, y + (event.dir === 'bull' ? -4 : 12));
            }
            for (const sweep of data.a.sweeps){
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
function CandleChart({ candles, a, showFvg, showEma, showPlan, daily, walls, showWalls = true, showVwap = false, showBollinger = false, showSupertrend = false, showRsi = false, showStochasticRsi = false, showAtr = false, showVolume = false, showMacd = false, signal = null, rangeKey = daily ? 'daily' : 'intraday', initialCount = 120, interactive = true, height, compact = false }) {
    const wrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const chartElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const overlay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const chartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const candleSeriesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ema20Ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ema50Ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const vwapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bollingerUpperRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bollingerMiddleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bollingerLowerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const supertrendRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rsiRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const macdRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const macdSignalRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const macdHistogramRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const stochasticKRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const stochasticDRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const atrRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const volumeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const candlesByTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const overlayData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        candles,
        a,
        showFvg,
        showEma,
        showPlan,
        daily,
        walls,
        showWalls,
        showVwap,
        showBollinger,
        showSupertrend,
        signal,
        compact
    });
    const drawRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(()=>{});
    const candleCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const savedRange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const savedRangeKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [hover, setHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const element = chartElement.current;
        const canvas = overlay.current;
        if (!element || !canvas) return;
        const chart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createChart"])(element, {
            autoSize: true,
            layout: {
                background: {
                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ColorType"].Solid,
                    color: '#080809'
                },
                textColor: '#a1a1aa',
                attributionLogo: true
            },
            grid: {
                vertLines: {
                    color: 'rgba(255,255,255,.07)'
                },
                horzLines: {
                    color: 'rgba(255,255,255,.07)'
                }
            },
            rightPriceScale: {
                borderColor: 'rgba(255,255,255,.12)',
                minimumWidth: 76,
                scaleMargins: {
                    top: 0.08,
                    bottom: 0.08
                }
            },
            leftPriceScale: {
                visible: false
            },
            timeScale: {
                borderColor: 'rgba(255,255,255,.12)',
                timeVisible: !daily,
                secondsVisible: false,
                rightOffset: 4,
                tickMarkFormatter: (time)=>{
                    if (typeof time !== 'number') return '';
                    return daily ? new Date(time * 1000).toLocaleDateString('en-IN', {
                        timeZone: 'Asia/Kolkata',
                        day: '2-digit',
                        month: 'short'
                    }) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtIST"])(time * 1000);
                }
            },
            localization: {
                locale: 'en-IN',
                priceFormatter: (price)=>price.toFixed(2),
                timeFormatter: (time)=>typeof time === 'number' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtIST"])(time * 1000, true) : String(time)
            },
            crosshair: {
                mode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CrosshairMode"].Normal,
                vertLine: {
                    color: 'rgba(212,212,216,.35)',
                    style: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineStyle"].Dashed
                },
                horzLine: {
                    color: 'rgba(212,212,216,.35)',
                    style: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineStyle"].Dashed
                }
            },
            handleScroll: interactive ? {
                mouseWheel: false,
                pressedMouseMove: true,
                horzTouchDrag: true,
                vertTouchDrag: false
            } : false,
            handleScale: interactive ? {
                mouseWheel: true,
                pinch: true,
                axisPressedMouseMove: true,
                axisDoubleClickReset: true
            } : false
        });
        const candleSeries = chart.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CandlestickSeries"], {
            upColor: '#34d399',
            downColor: '#f87171',
            borderUpColor: '#34d399',
            borderDownColor: '#f87171',
            wickUpColor: '#34d399',
            wickDownColor: '#f87171',
            priceFormat: {
                type: 'price',
                precision: 2,
                minMove: 0.01
            },
            priceLineColor: '#d4d4d8',
            priceLineStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineStyle"].Dotted,
            lastValueVisible: true
        });
        const ema20 = chart.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineSeries"], {
            color: 'rgba(212,212,216,.9)',
            lineWidth: 2,
            priceLineVisible: false,
            lastValueVisible: false,
            crosshairMarkerVisible: false
        });
        const ema50 = chart.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineSeries"], {
            color: 'rgba(167,139,250,.85)',
            lineWidth: 2,
            priceLineVisible: false,
            lastValueVisible: false,
            crosshairMarkerVisible: false
        });
        const addIndicatorLine = (color, lineWidth = 1)=>chart.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineSeries"], {
                color,
                lineWidth,
                priceLineVisible: false,
                lastValueVisible: false,
                crosshairMarkerVisible: false
            });
        const vwap = addIndicatorLine('#fbbf24', 2);
        const bollingerUpper = addIndicatorLine('rgba(96,165,250,.8)');
        const bollingerMiddle = addIndicatorLine('rgba(96,165,250,.5)');
        const bollingerLower = addIndicatorLine('rgba(96,165,250,.8)');
        const supertrend = addIndicatorLine('#fb923c', 2);
        const rsiPane = showRsi ? chart.addPane() : null;
        const rsi = rsiPane?.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineSeries"], {
            title: 'RSI 14',
            color: '#38bdf8',
            lineWidth: 2,
            priceLineVisible: false,
            lastValueVisible: true,
            crosshairMarkerVisible: false
        }) ?? null;
        if (rsiPane && rsi) {
            rsiPane.setHeight(70);
            rsi.createPriceLine({
                price: 70,
                color: 'rgba(248,113,113,.65)',
                lineStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineStyle"].Dashed,
                axisLabelVisible: false,
                title: '70'
            });
            rsi.createPriceLine({
                price: 30,
                color: 'rgba(52,211,153,.65)',
                lineStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineStyle"].Dashed,
                axisLabelVisible: false,
                title: '30'
            });
        }
        const macdPane = showMacd ? chart.addPane() : null;
        const macdHistogram = macdPane?.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HistogramSeries"], {
            title: 'Histogram',
            base: 0,
            priceLineVisible: false,
            lastValueVisible: false,
            priceFormat: {
                type: 'price',
                precision: 2,
                minMove: 0.01
            }
        }) ?? null;
        const macd = macdPane?.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineSeries"], {
            title: 'MACD',
            color: '#a78bfa',
            lineWidth: 2,
            priceLineVisible: false,
            lastValueVisible: true,
            crosshairMarkerVisible: false
        }) ?? null;
        const macdSignal = macdPane?.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineSeries"], {
            title: 'Signal',
            color: '#fbbf24',
            lineWidth: 1,
            priceLineVisible: false,
            lastValueVisible: true,
            crosshairMarkerVisible: false
        }) ?? null;
        if (macdPane) {
            macdPane.setHeight(78);
            macdHistogram?.createPriceLine({
                price: 0,
                color: 'rgba(161,161,170,.45)',
                lineStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineStyle"].Dashed,
                axisLabelVisible: false
            });
        }
        const stochasticPane = showStochasticRsi ? chart.addPane() : null;
        const stochasticK = stochasticPane?.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineSeries"], {
            title: 'Stoch RSI %K',
            color: '#38bdf8',
            lineWidth: 2,
            priceLineVisible: false,
            lastValueVisible: true,
            crosshairMarkerVisible: false
        }) ?? null;
        const stochasticD = stochasticPane?.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineSeries"], {
            title: 'Stoch RSI %D',
            color: '#fbbf24',
            lineWidth: 1,
            priceLineVisible: false,
            lastValueVisible: true,
            crosshairMarkerVisible: false
        }) ?? null;
        if (stochasticPane) {
            stochasticPane.setHeight(78);
            stochasticK?.createPriceLine({
                price: 80,
                color: 'rgba(248,113,113,.65)',
                lineStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineStyle"].Dashed,
                axisLabelVisible: false,
                title: '80'
            });
            stochasticK?.createPriceLine({
                price: 20,
                color: 'rgba(52,211,153,.65)',
                lineStyle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineStyle"].Dashed,
                axisLabelVisible: false,
                title: '20'
            });
        }
        const atrPane = showAtr ? chart.addPane() : null;
        const atrSeries = atrPane?.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineSeries"], {
            title: 'ATR 14',
            color: '#fb923c',
            lineWidth: 2,
            priceLineVisible: false,
            lastValueVisible: true,
            crosshairMarkerVisible: false
        }) ?? null;
        if (atrPane) atrPane.setHeight(64);
        const volumePane = showVolume ? chart.addPane() : null;
        const volumeSeries = volumePane?.addSeries(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lightweight$2d$charts$2f$dist$2f$lightweight$2d$charts$2e$development$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HistogramSeries"], {
            title: 'Volume',
            priceFormat: {
                type: 'volume'
            },
            priceLineVisible: false,
            lastValueVisible: false
        }) ?? null;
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
        const draw = ()=>{
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(()=>{
                if (overlay.current) drawOverlays(overlay.current, chart, candleSeries, overlayData.current);
            });
        };
        drawRef.current = draw;
        chart.timeScale().subscribeVisibleLogicalRangeChange(draw);
        const onDoubleClick = ()=>chart.timeScale().fitContent();
        chart.subscribeDblClick(onDoubleClick);
        const onCrosshair = (param)=>{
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
        return ()=>{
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
            drawRef.current = ()=>{};
            candleCount.current = 0;
        };
    }, [
        daily,
        initialCount,
        interactive,
        rangeKey,
        showMacd,
        showRsi,
        showStochasticRsi,
        showAtr,
        showVolume
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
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
        overlayData.current = {
            candles,
            a,
            showFvg,
            showEma,
            showPlan,
            daily,
            walls,
            showWalls,
            showVwap,
            showBollinger,
            showSupertrend,
            signal,
            compact
        };
        candlesByTime.current = new Map(candles.map((candle)=>[
                utcTime(candle.t),
                candle
            ]));
        const indicators = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$technical$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculateTechnicalIndicators"])(candles);
        const previousRange = chart.timeScale().getVisibleLogicalRange();
        const wasAtLatest = !previousRange || previousRange.to >= candleCount.current - 1.5;
        candleSeries.setData(candles.map((candle)=>({
                time: utcTime(candle.t),
                open: candle.o,
                high: candle.h,
                low: candle.l,
                close: candle.c
            })));
        ema20.setData(candles.flatMap((candle, i)=>{
            const value = indicators.ema20[i];
            return value == null ? [] : [
                {
                    time: utcTime(candle.t),
                    value
                }
            ];
        }));
        ema50.setData(candles.flatMap((candle, i)=>{
            const value = indicators.ema50[i];
            return value == null ? [] : [
                {
                    time: utcTime(candle.t),
                    value
                }
            ];
        }));
        ema20.applyOptions({
            visible: !compact && showEma
        });
        ema50.applyOptions({
            visible: !compact && showEma
        });
        const setLine = (series, values)=>series.setData(candles.flatMap((candle, i)=>{
                const value = values[i];
                return value != null && Number.isFinite(value) ? [
                    {
                        time: utcTime(candle.t),
                        value
                    }
                ] : [];
            }));
        setLine(vwap, indicators.vwap);
        setLine(bollingerUpper, indicators.bollinger.upper);
        setLine(bollingerMiddle, indicators.bollinger.middle);
        setLine(bollingerLower, indicators.bollinger.lower);
        setLine(supertrend, indicators.supertrend.value);
        vwap.applyOptions({
            visible: !compact && showVwap
        });
        bollingerUpper.applyOptions({
            visible: !compact && showBollinger
        });
        bollingerMiddle.applyOptions({
            visible: !compact && showBollinger
        });
        bollingerLower.applyOptions({
            visible: !compact && showBollinger
        });
        supertrend.applyOptions({
            visible: !compact && showSupertrend
        });
        if (rsiRef.current) setLine(rsiRef.current, indicators.rsi);
        if (stochasticKRef.current) setLine(stochasticKRef.current, indicators.stochasticRsi.k);
        if (stochasticDRef.current) setLine(stochasticDRef.current, indicators.stochasticRsi.d);
        if (atrRef.current) setLine(atrRef.current, indicators.atr);
        if (volumeRef.current) volumeRef.current.setData(candles.map((candle, i)=>({
                time: utcTime(candle.t),
                value: candle.v,
                color: candle.c >= candle.o ? 'rgba(52,211,153,.55)' : 'rgba(248,113,113,.55)'
            })));
        if (macdRef.current) setLine(macdRef.current, indicators.macd.value);
        if (macdSignalRef.current) setLine(macdSignalRef.current, indicators.macd.signal);
        if (macdHistogramRef.current) macdHistogramRef.current.setData(candles.flatMap((candle, i)=>{
            const value = indicators.macd.histogram[i];
            return value == null || !Number.isFinite(value) ? [] : [
                {
                    time: utcTime(candle.t),
                    value,
                    color: value >= 0 ? 'rgba(52,211,153,.6)' : 'rgba(248,113,113,.6)'
                }
            ];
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
    }, [
        a,
        candles,
        compact,
        daily,
        initialCount,
        rangeKey,
        showBollinger,
        showEma,
        showFvg,
        showMacd,
        showPlan,
        showRsi,
        showStochasticRsi,
        showAtr,
        showVolume,
        showSupertrend,
        showVwap,
        showWalls,
        signal,
        walls
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: wrap,
        className: `chart-wrap${compact ? ' compact-chart' : ''}`,
        style: height ? {
            height
        } : undefined,
        role: "img",
        "aria-label": "Order block candlestick chart",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: chartElement,
                className: "chart-engine"
            }, void 0, false, {
                fileName: "[project]/components/CandleChart.tsx",
                lineNumber: 479,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: overlay,
                className: "chart-overlay",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/CandleChart.tsx",
                lineNumber: 480,
                columnNumber: 7
            }, this),
            hover && !compact && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "chart-crosshair-info",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtIST"])(hover.t, true)
                    }, void 0, false, {
                        fileName: "[project]/components/CandleChart.tsx",
                        lineNumber: 483,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "O ",
                            hover.o.toFixed(2)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CandleChart.tsx",
                        lineNumber: 484,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "H ",
                            hover.h.toFixed(2)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CandleChart.tsx",
                        lineNumber: 485,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "L ",
                            hover.l.toFixed(2)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CandleChart.tsx",
                        lineNumber: 486,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "C ",
                            hover.c.toFixed(2)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CandleChart.tsx",
                        lineNumber: 487,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "V ",
                            hover.v.toLocaleString('en-IN')
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/CandleChart.tsx",
                        lineNumber: 488,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/CandleChart.tsx",
                lineNumber: 482,
                columnNumber: 9
            }, this),
            !candles.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notice chart-empty",
                children: "Chart data is not available for this timeframe."
            }, void 0, false, {
                fileName: "[project]/components/CandleChart.tsx",
                lineNumber: 491,
                columnNumber: 27
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/CandleChart.tsx",
        lineNumber: 478,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/Context.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CtxChips",
    ()=>CtxChips,
    "EnrichmentCoverage",
    ()=>EnrichmentCoverage,
    "HtfPanel",
    ()=>HtfPanel,
    "ModelBadge",
    ()=>ModelBadge,
    "OiPanel",
    ()=>OiPanel,
    "RegimeBar",
    ()=>RegimeBar,
    "RegimePanel",
    ()=>RegimePanel,
    "ScanDiagnostics",
    ()=>ScanDiagnostics,
    "ScoreBreakdown",
    ()=>ScoreBreakdown,
    "ScoreDetails",
    ()=>ScoreDetails,
    "WallsPanel",
    ()=>WallsPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/fmt.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/scan-health.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Icon.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const trendLabel = (t)=>t > 0.2 ? 'Up' : t < -0.2 ? 'Down' : 'Flat';
const trendCls = (t)=>t > 0.2 ? 'bull' : t < -0.2 ? 'bear' : 'muted';
const biasCls = (b)=>b === 'bullish' ? 'bullp' : b === 'bearish' ? 'bearp' : 'neutp';
function EnrichmentCoverage({ enrichment }) {
    if (!enrichment) return null;
    const { oi, options } = enrichment;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "dim",
        title: "Available data / eligible candidates enriched during this scan",
        children: [
            "Context data: OI ",
            oi.available,
            "/",
            oi.requested,
            " · options ",
            options.available,
            "/",
            options.requested
        ]
    }, void 0, true, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
function ScanDiagnostics({ data }) {
    if (!data) return null;
    const quoteAt = typeof data.quoteAt === 'number' && Number.isFinite(data.quoteAt) && data.quoteAt > 0 ? data.quoteAt : null;
    const regime = data.regime;
    const value = (label, text)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                    children: label
                }, void 0, false, {
                    fileName: "[project]/components/Context.tsx",
                    lineNumber: 29,
                    columnNumber: 67
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                    children: text
                }, void 0, false, {
                    fileName: "[project]/components/Context.tsx",
                    lineNumber: 29,
                    columnNumber: 83
                }, this)
            ]
        }, label, true, {
            fileName: "[project]/components/Context.tsx",
            lineNumber: 29,
            columnNumber: 50
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
        className: "scan-diagnostics",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                children: "Data diagnostics"
            }, void 0, false, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                className: "scan-diagnostics-grid",
                children: [
                    value('Universe', `${data.total} active F&O symbols`),
                    value('Analysis completed', `${data.scanned}/${data.total} · ${data.failed} failed`),
                    value('Scan coverage', (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["coverageLabel"])(data.scanCoverage)),
                    value('Quote coverage', (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["coverageLabel"])(data.quoteCoverage)),
                    value('Oldest quote sample', quoteAt == null ? 'Not available' : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtIST"])(quoteAt, true)} IST`),
                    value('Index regime', regime ? 'Available' : 'Unavailable'),
                    value('NIFTY quote', regime?.nifty.ltp == null ? 'Unavailable' : 'Available'),
                    value('BANK NIFTY quote', regime?.bank.ltp == null ? 'Unavailable' : 'Available'),
                    value('India VIX quote', regime?.vix.ltp == null ? 'Unavailable' : 'Available'),
                    value('F&O ban list', regime?.ban == null ? 'Unavailable' : `${regime.ban.length} symbols listed`),
                    value('Results calendar', regime?.earnings == null ? 'Unavailable' : 'Available'),
                    value('Futures OI enrichment', data.enrichment ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["availabilityLabel"])(data.enrichment.oi.available, data.enrichment.oi.requested) : 'Not reported'),
                    value('Options enrichment', data.enrichment ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["availabilityLabel"])(data.enrichment.options.available, data.enrichment.options.requested) : 'Not reported')
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "scan-diagnostics-note",
                children: "OI and options enrichment is requested only for the strongest eligible candidates; counts are not full-universe coverage."
            }, void 0, false, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
function ModelBadge({ fitted, trainedAt }) {
    return fitted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "pill bullp",
        title: `Model weights fitted on ${trainedAt ?? 'historical data'}; probability calibration is not guaranteed`,
        children: "Model fitted"
    }, void 0, false, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 58,
        columnNumber: 7
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "pill neutp",
        title: "Scores use prior weights; probability calibration is not established",
        children: "Prior model · not fitted"
    }, void 0, false, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 59,
        columnNumber: 7
    }, this);
}
function RegimeBar({ r }) {
    if (!r) return null;
    const vixCls = r.vix.level === 'high' ? 'bear' : r.vix.level === 'elevated' ? 'gold' : 'bull';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card regime",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "NIFTY 50"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 67,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: "mono",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.nifty.ltp)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 67,
                        columnNumber: 35
                    }, this),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `mono ${(r.nifty.chgPct ?? 0) >= 0 ? 'bull' : 'bear'}`,
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(r.nifty.chgPct)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 67,
                        columnNumber: 77
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: trendCls(r.nifty.tfTrend),
                        children: [
                            "Timeframe ",
                            trendLabel(r.nifty.tfTrend)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: trendCls(r.nifty.dayTrend),
                        children: [
                            "Daily ",
                            trendLabel(r.nifty.dayTrend)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 68,
                        columnNumber: 95
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "BANK NIFTY"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 69,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: "mono",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.bank.ltp)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 69,
                        columnNumber: 37
                    }, this),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `mono ${(r.bank.chgPct ?? 0) >= 0 ? 'bull' : 'bear'}`,
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(r.bank.chgPct)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 69,
                        columnNumber: 78
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: trendCls(r.bank.tfTrend),
                        children: [
                            "Timeframe ",
                            trendLabel(r.bank.tfTrend)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: trendCls(r.bank.dayTrend),
                        children: [
                            "Daily ",
                            trendLabel(r.bank.dayTrend)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 70,
                        columnNumber: 93
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 69,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "INDIA VIX"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 71,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: `mono ${vixCls}`,
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.vix.ltp)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 71,
                        columnNumber: 36
                    }, this),
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono dim",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(r.vix.chgPct)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 71,
                        columnNumber: 88
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: vixCls,
                        children: r.vix.level
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 71,
                        columnNumber: 141
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "F&O BAN"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 72,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: r.ban == null ? '—' : r.ban.length
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 72,
                        columnNumber: 38
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: "dim",
                        title: r.ban?.join(', '),
                        children: r.ban == null ? 'unavailable' : r.ban.slice(0, 3).join(', ') || 'none'
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 72,
                        columnNumber: 81
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Results (10 days)"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 73,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: r.earnings == null ? '—' : Object.keys(r.earnings).length
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 73,
                        columnNumber: 44
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: "dim",
                        children: r.earnings == null ? 'calendar unavailable' : 'stocks flagged'
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 73,
                        columnNumber: 110
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
function CtxChips({ c, max = 4 }) {
    const chips = [];
    if (c.flags.ban) chips.push({
        key: 'ban',
        t: 'F&O BAN',
        cls: 'bearp',
        title: 'Under an F&O ban; new derivative positions are not permitted'
    });
    if (c.flags.earnings) chips.push({
        key: 'earnings',
        t: `Results ${c.flags.earnings.slice(5)}`,
        cls: 'goldp'
    });
    if (c.oi && c.oi.buildup !== 'Neutral') chips.push({
        key: 'oi',
        t: c.oi.buildup,
        cls: c.oi.signal > 0 ? 'bullp' : 'bearp',
        title: `Futures open-interest change: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(c.oi.oiChgPct)}`
    });
    if (c.htf) for (const f of c.htf.frames)chips.push({
        key: `htf-${f.tf}`,
        t: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                f.tf.toUpperCase(),
                " ",
                f.label === 'neutral' ? '–' : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    name: f.label === 'bullish' ? 'trend-up' : 'trend-down',
                    size: 12
                }, void 0, false, {
                    fileName: "[project]/components/Context.tsx",
                    lineNumber: 86,
                    columnNumber: 62
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Context.tsx",
            lineNumber: 86,
            columnNumber: 8
        }, this),
        cls: biasCls(f.label)
    });
    if (c.regime?.against) chips.push({
        key: 'regime',
        t: `Against ${c.regime.ref}`,
        cls: 'bearp',
        title: 'Signal conflicts with the reference index trend'
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "chips",
        children: chips.slice(0, max).map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `chip ${x.cls}`,
                title: x.title,
                children: x.t
            }, x.key, false, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 90,
                columnNumber: 64
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 90,
        columnNumber: 10
    }, this);
}
function ScoreBreakdown({ p, score, ctx, fitted }) {
    if (p == null) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "muted",
        children: "No active order block aligns with the current trend, so no score is available."
    }, void 0, false, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 94,
        columnNumber: 25
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "breakdown",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "score-note",
                children: [
                    "The model output is adjusted by context factors to produce the final score. ",
                    fitted ? 'Probability calibration is not guaranteed.' : 'Prior weights are not calibrated probabilities.'
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: fitted ? 'Estimated +1R outcome probability' : 'Prior-model output (not a probability)'
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 98,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: "mono",
                        children: fitted ? `${(p * 100).toFixed(1)}%` : `${(p * 100).toFixed(1)}/100`
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 98,
                        columnNumber: 114
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            ctx?.adjustments.map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: a.label
                        }, void 0, false, {
                            fileName: "[project]/components/Context.tsx",
                            lineNumber: 99,
                            columnNumber: 61
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            className: `mono ${a.delta >= 0 ? 'bull' : 'bear'}`,
                            children: [
                                a.delta >= 0 ? '+' : '',
                                a.delta.toFixed(2),
                                " log-odds"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Context.tsx",
                            lineNumber: 99,
                            columnNumber: 83
                        }, this)
                    ]
                }, a.key + a.label, true, {
                    fileName: "[project]/components/Context.tsx",
                    lineNumber: 99,
                    columnNumber: 34
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "total",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Final score"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 100,
                        columnNumber: 30
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: "mono grad",
                        children: score
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 100,
                        columnNumber: 54
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 96,
        columnNumber: 5
    }, this);
}
function ScoreDetails({ pModel, score, rank, fitted, ctx }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
        className: "score-details",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                children: "Why this score?"
            }, void 0, false, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            pModel == null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "No active order block is available. The score falls back to directional bias, and context adjustments are not applied."
            }, void 0, false, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 112,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: fitted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "Fitted model estimate: ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: [
                                        (pModel * 100).toFixed(1),
                                        "%"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Context.tsx",
                                    lineNumber: 116,
                                    columnNumber: 40
                                }, this),
                                " for reaching +1R before the stop loss. Probability calibration is not guaranteed."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Context.tsx",
                            lineNumber: 116,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "Prior-model output: ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: [
                                        (pModel * 100).toFixed(1),
                                        "/100"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Context.tsx",
                                    lineNumber: 117,
                                    columnNumber: 37
                                }, this),
                                ". This is not a calibrated probability."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Context.tsx",
                            lineNumber: 117,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Context adjustments (log-odds):"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 118,
                        columnNumber: 11
                    }, this),
                    ctx.adjustments.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        children: ctx.adjustments.map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    a.label,
                                    ": ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: a.delta >= 0 ? 'bull' : 'bear',
                                        children: [
                                            a.delta >= 0 ? '+' : '',
                                            a.delta.toFixed(2)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Context.tsx",
                                        lineNumber: 120,
                                        columnNumber: 80
                                    }, this)
                                ]
                            }, a.key + a.label, true, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 120,
                                columnNumber: 43
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 120,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "No context adjustments were applied."
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 121,
                        columnNumber: 15
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 114,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Unavailable or stale modules are not shown as favorable adjustments. Missing context should be treated as unknown, not as confirmation."
            }, void 0, false, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    "Final score: ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: [
                            score,
                            "/100"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 125,
                        columnNumber: 23
                    }, this),
                    ". Rank: ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: rank
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 125,
                        columnNumber: 49
                    }, this),
                    ". Ranking also accounts for proximity to the active order block."
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 109,
        columnNumber: 5
    }, this);
}
function OiPanel({ c }) {
    const oi = c?.oi;
    if (!oi) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "muted",
        children: "Futures open-interest data is unavailable before market open or when no data is available for this contract."
    }, void 0, false, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 132,
        columnNumber: 19
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "kv",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Build-up"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 135,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: oi.signal > 0 ? 'bull' : oi.signal < 0 ? 'bear' : '',
                        children: oi.buildup
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 135,
                        columnNumber: 35
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Futures price change"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 136,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(oi.priceChgPct)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 136,
                        columnNumber: 47
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Open-interest change"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 137,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(oi.oiChgPct)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 137,
                        columnNumber: 47
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 137,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Open interest"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 138,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: oi.oi.toLocaleString('en-IN')
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 138,
                        columnNumber: 40
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 134,
        columnNumber: 5
    }, this);
}
function HtfPanel({ c }) {
    const h = c?.htf;
    if (!h) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "muted",
        children: "Higher-timeframe data is currently unavailable."
    }, void 0, false, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 145,
        columnNumber: 18
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "kv",
        children: [
            h.frames.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                            children: [
                                f.tf.toUpperCase(),
                                " trend"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Context.tsx",
                            lineNumber: 148,
                            columnNumber: 42
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            className: trendCls(f.trend),
                            children: [
                                f.label,
                                " (",
                                f.trend.toFixed(2),
                                ")"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Context.tsx",
                            lineNumber: 148,
                            columnNumber: 83
                        }, this)
                    ]
                }, f.tf, true, {
                    fileName: "[project]/components/Context.tsx",
                    lineNumber: 148,
                    columnNumber: 26
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Alignment"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 149,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: trendCls(h.align),
                        children: h.align.toFixed(2)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 149,
                        columnNumber: 36
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Order-block confluence"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 150,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: h.confluence ? 'bull' : 'muted',
                        children: h.confluence ? 'Yes' : 'No'
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 150,
                        columnNumber: 49
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 147,
        columnNumber: 5
    }, this);
}
function RegimePanel({ c }) {
    const r = c?.regime;
    if (!r) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "muted",
        children: "Index-regime data is currently unavailable."
    }, void 0, false, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 157,
        columnNumber: 18
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "kv",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Reference index"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 160,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: r.ref
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 160,
                        columnNumber: 42
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Correlation / beta"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 161,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: [
                            r.corr.toFixed(2),
                            " / ",
                            r.beta.toFixed(2)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 161,
                        columnNumber: 45
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 161,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Index trend"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 162,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: trendCls(r.refTrend),
                        children: r.refTrend.toFixed(2)
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 162,
                        columnNumber: 38
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 162,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Signal vs. index"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 163,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: r.against ? 'bear' : 'bull',
                        children: r.against ? 'Conflicts' : 'No conflict'
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 163,
                        columnNumber: 43
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 163,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "India VIX adjustment"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 164,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: r.vixPenalty ? 'bear' : 'bull',
                        children: r.vixPenalty ? 'Risk adjustment applied' : 'No risk adjustment'
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 164,
                        columnNumber: 47
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 164,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Market flags"
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 165,
                        columnNumber: 12
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: c?.flags.ban ? 'F&O ban' : c?.flags.earnings ? `Results ${c.flags.earnings}` : 'None'
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 165,
                        columnNumber: 39
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 159,
        columnNumber: 5
    }, this);
}
function WallsPanel({ c }) {
    const w = c?.walls;
    if (!w) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        className: "muted",
        children: "Options-chain data is unavailable."
    }, void 0, false, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 172,
        columnNumber: 18
    }, this);
    const rankings = Array.from({
        length: 3
    }, (_, i)=>({
            call: w.topCalls[i],
            put: w.topPuts[i]
        }));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "kv",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Call wall (resistance)"
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 177,
                                columnNumber: 14
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "bear",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(w.callWall)
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 177,
                                columnNumber: 51
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 177,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Put wall (support)"
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 178,
                                columnNumber: 14
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "bull",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(w.putWall)
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 178,
                                columnNumber: 47
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 178,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Put-call ratio"
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 179,
                                columnNumber: 14
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: w.pcr == null ? '—' : w.pcr.toFixed(2)
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 179,
                                columnNumber: 43
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 179,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Maximum pain level"
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 180,
                                columnNumber: 14
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(w.maxPain)
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 180,
                                columnNumber: 47
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 180,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "At-the-money implied volatility"
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 181,
                                columnNumber: 14
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: w.atmIv == null ? '—' : w.atmIv.toFixed(1) + '%'
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 181,
                                columnNumber: 60
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Expiry"
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 182,
                                columnNumber: 14
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: w.expiry
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 182,
                                columnNumber: 35
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 182,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "options-wall-rankings",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                        className: "tbl options-wall-table",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            children: "Highest call open interest"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Context.tsx",
                                            lineNumber: 185,
                                            columnNumber: 62
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            children: "Change"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Context.tsx",
                                            lineNumber: 185,
                                            columnNumber: 97
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            children: "Highest put open interest"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Context.tsx",
                                            lineNumber: 185,
                                            columnNumber: 112
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            children: "Change"
                                        }, void 0, false, {
                                            fileName: "[project]/components/Context.tsx",
                                            lineNumber: 185,
                                            columnNumber: 146
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Context.tsx",
                                    lineNumber: 185,
                                    columnNumber: 58
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 185,
                                columnNumber: 51
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                children: rankings.map(({ call, put }, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "mono",
                                                children: call ? `${call.strike} · ${call.oi.toLocaleString('en-IN')}` : '—'
                                            }, void 0, false, {
                                                fileName: "[project]/components/Context.tsx",
                                                lineNumber: 187,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: `mono ${(call?.chgOi ?? 0) >= 0 ? 'bull' : 'bear'}`,
                                                children: call?.chgOi.toLocaleString('en-IN') ?? '—'
                                            }, void 0, false, {
                                                fileName: "[project]/components/Context.tsx",
                                                lineNumber: 188,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "mono",
                                                children: put ? `${put.strike} · ${put.oi.toLocaleString('en-IN')}` : '—'
                                            }, void 0, false, {
                                                fileName: "[project]/components/Context.tsx",
                                                lineNumber: 189,
                                                columnNumber: 13
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: `mono ${(put?.chgOi ?? 0) >= 0 ? 'bull' : 'bear'}`,
                                                children: put?.chgOi.toLocaleString('en-IN') ?? '—'
                                            }, void 0, false, {
                                                fileName: "[project]/components/Context.tsx",
                                                lineNumber: 190,
                                                columnNumber: 13
                                            }, this)
                                        ]
                                    }, i, true, {
                                        fileName: "[project]/components/Context.tsx",
                                        lineNumber: 186,
                                        columnNumber: 54
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 186,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 185,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "options-wall-mobile",
                        children: rankings.map(({ call, put }, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "options-wall-mobile-row",
                                children: [
                                    {
                                        label: 'CALL',
                                        value: call,
                                        side: 'call'
                                    },
                                    {
                                        label: 'PUT',
                                        value: put,
                                        side: 'put'
                                    }
                                ].map(({ label, value, side })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `options-wall-mobile-side ${side}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: [
                                                    label,
                                                    " OI · #",
                                                    i + 1
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Context.tsx",
                                                lineNumber: 197,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                className: "mono",
                                                children: value ? `${value.strike} · ${value.oi.toLocaleString('en-IN')}` : '—'
                                            }, void 0, false, {
                                                fileName: "[project]/components/Context.tsx",
                                                lineNumber: 198,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: (value?.chgOi ?? 0) >= 0 ? 'bull' : 'bear',
                                                children: [
                                                    "Change ",
                                                    value?.chgOi.toLocaleString('en-IN') ?? '—'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/Context.tsx",
                                                lineNumber: 199,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, side, true, {
                                        fileName: "[project]/components/Context.tsx",
                                        lineNumber: 196,
                                        columnNumber: 17
                                    }, this))
                            }, i, false, {
                                fileName: "[project]/components/Context.tsx",
                                lineNumber: 194,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/Context.tsx",
                        lineNumber: 192,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Context.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Context.tsx",
        lineNumber: 175,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/LiveBadge.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LiveBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function LiveBadge({ at, coverage, scanCoverage, coverageScope = 'the F&O universe', sampleLabel = 'Updated' }) {
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setNow(Date.now());
        const id = setInterval(()=>setNow(Date.now()), 1000);
        return ()=>clearInterval(id);
    }, []);
    if (now == null) return null;
    const open = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isMarketOpen"])(new Date(now));
    const scanAt = typeof at === 'number' && Number.isFinite(at) && at > 0 ? at : null;
    const age = scanAt == null ? null : Math.max(0, now - scanAt);
    const fresh = age != null && age < 120000;
    const partialScan = scanCoverage != null && scanCoverage < 1;
    const state = !open ? 'closed' : coverage === 0 ? 'missing' : scanAt == null ? 'waiting' : !fresh ? 'delayed' : partialScan ? 'partial-scan' : coverage != null && coverage < 1 ? 'partial' : 'live';
    const label = state === 'live' ? 'LIVE' : state === 'delayed' ? 'DATA DELAYED' : state === 'partial-scan' ? 'PARTIAL SCAN' : state === 'partial' ? 'PARTIAL QUOTES' : state === 'missing' ? 'NO LIVE QUOTES' : state === 'waiting' ? 'AWAITING FIRST SCAN' : 'MARKET CLOSED';
    const updated = age == null || scanAt == null ? null : age < 60000 ? `${sampleLabel} just now` : age < 3600000 ? `${sampleLabel} ${Math.floor(age / 60000)} min ago` : age < 86400000 ? `${sampleLabel} ${Math.floor(age / 3600000)} hr ago` : `Last quote sample: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtIST"])(scanAt, true)} IST`;
    const percent = coverage == null ? null : Math.round(coverage * 1000) / 10;
    const scanPercent = scanCoverage == null ? null : Math.round(scanCoverage * 1000) / 10;
    const title = `${coverage == null ? scanAt != null ? `Latest data sample: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtIST"])(scanAt, true)} IST` : 'Waiting for the first market scan' : `Current price quotes are available for ${percent}% of ${coverageScope}`}${scanPercent == null ? '' : ` · scan coverage ${scanPercent}%`}${scanAt != null ? ` · sampled ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtIST"])(scanAt, true)} IST` : ''}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `pill live-badge ${state}`,
        title: title,
        role: "status",
        "aria-label": label + (updated ? `: ${updated}` : ''),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: `live-dot ${state === 'live' ? '' : state === 'delayed' || state === 'partial' || state === 'partial-scan' ? 'warn' : 'off'}`
            }, void 0, false, {
                fileName: "[project]/components/LiveBadge.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                children: label
            }, void 0, false, {
                fileName: "[project]/components/LiveBadge.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            updated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "live-age",
                children: updated
            }, void 0, false, {
                fileName: "[project]/components/LiveBadge.tsx",
                lineNumber: 31,
                columnNumber: 19
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/LiveBadge.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/LiveSetup.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LiveSetup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CandleChart$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/CandleChart.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveBadge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LiveBadge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/fmt.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TimeframeProvider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TfSwitch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TfSwitch.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/refresh-policy.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Icon.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
function LiveSetup({ initial = null }) {
    const [tf, setTf, hydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTimeframe"])();
    const [d, setD] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initial);
    const [err, setErr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!hydrated) return;
        let stop = false;
        let pending = false;
        let retryAt = 0;
        const load = async ()=>{
            if (pending || Date.now() < retryAt) return;
            pending = true;
            try {
                const r = await fetch(`/api/top?tf=${tf}`, {
                    signal: AbortSignal.timeout(20000)
                });
                if (!r.ok) throw new Error('Homepage market data request failed.');
                const j = await r.json();
                if (j.tf !== tf) throw new Error('Hero scan timeframe mismatch.');
                if (!stop) {
                    setD(j);
                    setErr(false);
                }
            } catch  {
                retryAt = Date.now() + 30000;
                if (!stop) setErr(true);
            } finally{
                pending = false;
            }
        };
        if (!initial || initial.tf !== tf || Date.now() - initial.at > (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["scanRefreshMs"])(tf)) load();
        const id = setInterval(()=>{
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isMarketOpen"])() && document.visibilityState === 'visible') load();
        }, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["scanRefreshMs"])(tf));
        return ()=>{
            stop = true;
            clearInterval(id);
        };
    }, [
        initial,
        tf,
        hydrated
    ]);
    const current = d?.tf === tf ? d : null;
    const row = current?.row ?? null, a = current?.analysis ?? null;
    const bull = row?.bias === 'bullish';
    const state = err && !current ? 'error' : !current ? 'loading' : !row ? 'empty' : 'ready';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-setup-toolbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "TIMEFRAME"
                    }, void 0, false, {
                        fileName: "[project]/components/LiveSetup.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TfSwitch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        value: tf,
                        onChange: setTf
                    }, void 0, false, {
                        fileName: "[project]/components/LiveSetup.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/LiveSetup.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "setup-head",
                children: row ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            className: "setup-sym",
                            children: row.symbol
                        }, void 0, false, {
                            fileName: "[project]/components/LiveSetup.tsx",
                            lineNumber: 63,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "mono muted",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(row.ltp)
                        }, void 0, false, {
                            fileName: "[project]/components/LiveSetup.tsx",
                            lineNumber: 63,
                            columnNumber: 54
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `mono ${(row.changePct ?? 0) >= 0 ? 'bull' : 'bear'}`,
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(row.changePct)
                        }, void 0, false, {
                            fileName: "[project]/components/LiveSetup.tsx",
                            lineNumber: 64,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "spacer"
                        }, void 0, false, {
                            fileName: "[project]/components/LiveSetup.tsx",
                            lineNumber: 65,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveBadge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            at: current?.at,
                            sampleLabel: "Scan updated"
                        }, void 0, false, {
                            fileName: "[project]/components/LiveSetup.tsx",
                            lineNumber: 65,
                            columnNumber: 40
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "pill neutp",
                            children: [
                                tf.toUpperCase(),
                                " scan"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/LiveSetup.tsx",
                            lineNumber: 65,
                            columnNumber: 97
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: `pill ${bull ? 'bullp' : 'bearp'}`,
                            children: [
                                "Rank 1 · ",
                                bull ? 'Bullish' : 'Bearish',
                                " · Score ",
                                row.score
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/LiveSetup.tsx",
                            lineNumber: 66,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/LiveSetup.tsx",
                    lineNumber: 62,
                    columnNumber: 11
                }, this) : state === 'loading' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "muted",
                    children: "Loading current market data…"
                }, void 0, false, {
                    fileName: "[project]/components/LiveSetup.tsx",
                    lineNumber: 68,
                    columnNumber: 35
                }, this) : null
            }, void 0, false, {
                fileName: "[project]/components/LiveSetup.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            state === 'ready' && row && d.candles.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: `/chart/${encodeURIComponent(row.symbol)}?tf=${tf}`,
                "aria-label": `Open ${row.symbol} chart`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CandleChart$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    candles: current.candles,
                    a: a,
                    showFvg: false,
                    showEma: false,
                    showPlan: false,
                    daily: tf === '1d',
                    walls: null,
                    showWalls: false,
                    initialCount: 60,
                    interactive: false,
                    height: 300,
                    compact: true
                }, void 0, false, {
                    fileName: "[project]/components/LiveSetup.tsx",
                    lineNumber: 72,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/LiveSetup.tsx",
                lineNumber: 71,
                columnNumber: 9
            }, this) : state === 'loading' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "skeleton",
                style: {
                    height: 300
                }
            }, void 0, false, {
                fileName: "[project]/components/LiveSetup.tsx",
                lineNumber: 75,
                columnNumber: 33
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                className: "hero-preview-fallback",
                href: row ? `/chart/${encodeURIComponent(row.symbol)}?tf=${tf}` : `/board?tf=${tf}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hero-preview-icon",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            name: "arrow-up-right",
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/components/LiveSetup.tsx",
                            lineNumber: 77,
                            columnNumber: 47
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/LiveSetup.tsx",
                        lineNumber: 77,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hero-preview-copy",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: row ? 'SETUP SELECTED' : state === 'empty' ? 'MARKET SCAN' : 'MARKET WORKSPACE'
                            }, void 0, false, {
                                fileName: "[project]/components/LiveSetup.tsx",
                                lineNumber: 79,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: row ? `Explore ${row.symbol}` : state === 'empty' ? 'Review all ranked setups' : 'Explore the market'
                            }, void 0, false, {
                                fileName: "[project]/components/LiveSetup.tsx",
                                lineNumber: 80,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: row ? 'Open the full chart and analysis.' : 'Browse ranked NSE setups and market context.'
                            }, void 0, false, {
                                fileName: "[project]/components/LiveSetup.tsx",
                                lineNumber: 81,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LiveSetup.tsx",
                        lineNumber: 78,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hero-preview-arrow",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            name: "arrow-right",
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/components/LiveSetup.tsx",
                            lineNumber: 83,
                            columnNumber: 48
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/LiveSetup.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/LiveSetup.tsx",
                lineNumber: 76,
                columnNumber: 11
            }, this),
            row && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "kv kv-3",
                style: {
                    marginTop: 14
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Order block"
                            }, void 0, false, {
                                fileName: "[project]/components/LiveSetup.tsx",
                                lineNumber: 87,
                                columnNumber: 16
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: bull ? 'bull' : 'bear',
                                children: row.zone ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(row.zone.bottom)}–${(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(row.zone.top)}` : '—'
                            }, void 0, false, {
                                fileName: "[project]/components/LiveSetup.tsx",
                                lineNumber: 87,
                                columnNumber: 42
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LiveSetup.tsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: bull ? 'Support' : 'Resistance'
                            }, void 0, false, {
                                fileName: "[project]/components/LiveSetup.tsx",
                                lineNumber: 88,
                                columnNumber: 16
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(bull ? a?.support ?? row.support : a?.resistance ?? row.resistance)
                            }, void 0, false, {
                                fileName: "[project]/components/LiveSetup.tsx",
                                lineNumber: 88,
                                columnNumber: 64
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LiveSetup.tsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Liquidity"
                            }, void 0, false, {
                                fileName: "[project]/components/LiveSetup.tsx",
                                lineNumber: 89,
                                columnNumber: 16
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "gold",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(a?.liquidityLevel ?? row.liquidity)
                            }, void 0, false, {
                                fileName: "[project]/components/LiveSetup.tsx",
                                lineNumber: 89,
                                columnNumber: 40
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/LiveSetup.tsx",
                        lineNumber: 89,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/LiveSetup.tsx",
                lineNumber: 86,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/LiveSetup.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ScanSeed.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScanProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/useScan.ts [app-ssr] (ecmascript)");
'use client';
;
;
function ScanProvider({ data, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScanSeedContext"].Provider, {
        value: data,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ScanSeed.tsx",
        lineNumber: 7,
        columnNumber: 10
    }, this);
}
}),
"[project]/components/ScrollReveal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScrollReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
function ScrollReveal({ children, className, style }) {
    const section = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const element = section.current;
        if (!element) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
            element.classList.add('is-visible');
            return;
        }
        element.classList.add('is-pending');
        const observer = new IntersectionObserver(([entry])=>{
            if (!entry.isIntersecting) return;
            element.classList.remove('is-pending');
            element.classList.add('is-visible');
            observer.unobserve(element);
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });
        observer.observe(element);
        return ()=>observer.disconnect();
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: section,
        className: `scroll-reveal ${className}`,
        style: style,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/ScrollReveal.tsx",
        lineNumber: 30,
        columnNumber: 10
    }, this);
}
}),
"[project]/components/TfSwitch.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TfSwitch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/useScan.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const label = {
    '5m': '5m',
    '15m': '15m',
    '30m': '30m',
    '1h': '1H',
    '4h': '4H',
    '1d': '1D'
};
function TfSwitch({ value, onChange, onIntent }) {
    const timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cancelWarm = ()=>{
        if (timer.current) clearTimeout(timer.current);
        timer.current = null;
    };
    const warm = (tf)=>{
        cancelWarm();
        if (tf !== value) timer.current = setTimeout(()=>{
            onIntent?.(tf);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prefetchScan"])(tf);
        }, 600);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>cancelWarm, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "seg tf-switch",
        role: "tablist",
        "aria-label": "Analysis timeframe",
        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TIMEFRAMES"].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: t === value ? 'on' : '',
                onPointerEnter: ()=>warm(t),
                onPointerLeave: cancelWarm,
                onClick: ()=>{
                    cancelWarm();
                    onChange(t);
                },
                role: "tab",
                "aria-selected": t === value,
                children: label[t]
            }, t, false, {
                fileName: "[project]/components/TfSwitch.tsx",
                lineNumber: 14,
                columnNumber: 109
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/TfSwitch.tsx",
        lineNumber: 14,
        columnNumber: 10
    }, this);
}
}),
"[project]/components/fmt.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "f2",
    ()=>f2,
    "pct",
    ()=>pct
]);
const f2 = (x)=>x == null || !Number.isFinite(x) ? '—' : x.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
const pct = (x)=>x == null || !Number.isFinite(x) ? '—' : `${x > 0 ? '+' : ''}${x.toFixed(2)}%`;
}),
"[project]/components/home/HomeLive.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LiveLeaders",
    ()=>LiveLeaders,
    "LivePulse",
    ()=>LivePulse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/useScan.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveBadge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LiveBadge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Context.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/fmt.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TimeframeProvider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Icon.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
const chg = (x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `mono ${(x ?? 0) >= 0 ? 'bull' : 'bear'}`,
        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(x)
    }, void 0, false, {
        fileName: "[project]/components/home/HomeLive.tsx",
        lineNumber: 13,
        columnNumber: 47
    }, ("TURBOPACK compile-time value", void 0));
function LivePulse() {
    const [tf] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTimeframe"])();
    const { data, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScan"])(tf);
    const r = data?.regime;
    const counts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const rows = data?.rows ?? [];
        return {
            bull: rows.filter((x)=>x.bias === 'bullish' && !x.choppy).length,
            bear: rows.filter((x)=>x.bias === 'bearish' && !x.choppy).length,
            chop: rows.filter((x)=>x.choppy || x.bias === 'neutral').length
        };
    }, [
        data
    ]);
    if (error && !data) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "notice err",
        children: [
            "⚠ ",
            error
        ]
    }, void 0, true, {
        fileName: "[project]/components/home/HomeLive.tsx",
        lineNumber: 24,
        columnNumber: 30
    }, this);
    const cell = (k, v, s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pulse-cell",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                    children: k
                }, void 0, false, {
                    fileName: "[project]/components/home/HomeLive.tsx",
                    lineNumber: 25,
                    columnNumber: 88
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                    children: v
                }, void 0, false, {
                    fileName: "[project]/components/home/HomeLive.tsx",
                    lineNumber: 25,
                    columnNumber: 106
                }, this),
                s && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: s
                }, void 0, false, {
                    fileName: "[project]/components/home/HomeLive.tsx",
                    lineNumber: 25,
                    columnNumber: 122
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/home/HomeLive.tsx",
            lineNumber: 25,
            columnNumber: 60
        }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            error && data && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notice err pulse-error",
                children: [
                    "⚠ ",
                    error,
                    " The most recent available scan is displayed."
                ]
            }, void 0, true, {
                fileName: "[project]/components/home/HomeLive.tsx",
                lineNumber: 28,
                columnNumber: 25
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pulse-status",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveBadge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        at: data?.quoteAt === undefined ? data?.at : data.quoteAt,
                        coverage: data?.quoteCoverage,
                        scanCoverage: data?.scanCoverage,
                        sampleLabel: "Quotes sampled"
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 29,
                        columnNumber: 37
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScanDiagnostics"], {
                        data: data
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 29,
                        columnNumber: 203
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/home/HomeLive.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card glass pulse",
                "aria-live": "polite",
                children: [
                    cell('NIFTY 50', data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r?.nifty.ltp)
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 31,
                        columnNumber: 34
                    }, this) : '—', r ? chg(r.nifty.chgPct) : null),
                    cell('BANK NIFTY', data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r?.bank.ltp)
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 32,
                        columnNumber: 36
                    }, this) : '—', r ? chg(r.bank.chgPct) : null),
                    cell('INDIA VIX', data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `mono ${r?.vix.level === 'high' ? 'bear' : r?.vix.level === 'elevated' ? 'gold' : ''}`,
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r?.vix.ltp)
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 33,
                        columnNumber: 35
                    }, this) : '—', r?.vix.level && r.vix.level !== 'unknown' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "dim",
                        children: r.vix.level
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 33,
                        columnNumber: 215
                    }, this) : null),
                    cell('Stocks scanned', data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono",
                        children: [
                            data.scanned,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "dim",
                                children: [
                                    "/",
                                    data.total
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/home/HomeLive.tsx",
                                lineNumber: 34,
                                columnNumber: 77
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 34,
                        columnNumber: 40
                    }, this) : '—', /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "dim",
                        children: [
                            "NSE F&O · ",
                            tf.toUpperCase()
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 34,
                        columnNumber: 134
                    }, this)),
                    cell('Bullish', data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono bull",
                        children: counts.bull
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 35,
                        columnNumber: 33
                    }, this) : '—', /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "dim",
                        children: "qualifying setups"
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 35,
                        columnNumber: 89
                    }, this)),
                    cell('Bearish', data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono bear",
                        children: counts.bear
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 36,
                        columnNumber: 33
                    }, this) : '—', /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "dim",
                        children: "qualifying setups"
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 36,
                        columnNumber: 89
                    }, this)),
                    cell('Range-bound', data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono muted",
                        children: counts.chop
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 37,
                        columnNumber: 37
                    }, this) : '—', /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "dim",
                        children: "not included in bullish or bearish totals"
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 37,
                        columnNumber: 94
                    }, this)),
                    cell('Updated', data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtIST"])(data.at)
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 38,
                        columnNumber: 33
                    }, this) : '—', data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: data.model.fitted ? 'bull' : 'dim',
                        children: data.model.fitted ? 'model fitted' : 'prior model · not fitted'
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 38,
                        columnNumber: 95
                    }, this) : null)
                ]
            }, void 0, true, {
                fileName: "[project]/components/home/HomeLive.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/home/HomeLive.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
function LeaderList({ rows, side, live, tf }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card glass leaders",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: side,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        name: side === 'bull' ? 'trend-up' : 'trend-down',
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 47,
                        columnNumber: 28
                    }, this),
                    "Highest-ranked ",
                    side === 'bull' ? 'bullish' : 'bearish',
                    " setups"
                ]
            }, void 0, true, {
                fileName: "[project]/components/home/HomeLive.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            rows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "muted",
                style: {
                    marginTop: 12
                },
                children: [
                    "No qualifying ",
                    side === 'bull' ? 'bullish' : 'bearish',
                    " setups are available."
                ]
            }, void 0, true, {
                fileName: "[project]/components/home/HomeLive.tsx",
                lineNumber: 48,
                columnNumber: 28
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                children: rows.map((r, i)=>{
                    const q = live[r.symbol];
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: `/chart/${encodeURIComponent(r.symbol)}?tf=${tf}`,
                            className: "leader-row",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mono dim",
                                    children: i + 1
                                }, void 0, false, {
                                    fileName: "[project]/components/home/HomeLive.tsx",
                                    lineNumber: 55,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "leader-sym",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: r.symbol
                                        }, void 0, false, {
                                            fileName: "[project]/components/home/HomeLive.tsx",
                                            lineNumber: 56,
                                            columnNumber: 48
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            className: "dim",
                                            children: r.zone ? `Order block ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.zone.bottom)}–${(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.zone.top)}` : '—'
                                        }, void 0, false, {
                                            fileName: "[project]/components/home/HomeLive.tsx",
                                            lineNumber: 56,
                                            columnNumber: 65
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/home/HomeLive.tsx",
                                    lineNumber: 56,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "leader-px",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mono",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(q?.ltp ?? r.ltp)
                                        }, void 0, false, {
                                            fileName: "[project]/components/home/HomeLive.tsx",
                                            lineNumber: 57,
                                            columnNumber: 47
                                        }, this),
                                        chg(q?.changePct ?? r.changePct)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/home/HomeLive.tsx",
                                    lineNumber: 57,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "leader-score",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "bar",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    width: `${r.score}%`,
                                                    background: side === 'bull' ? 'linear-gradient(90deg,#34d399,#6ee7b7)' : 'linear-gradient(90deg,#f87171,#fb923c)'
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/home/HomeLive.tsx",
                                                lineNumber: 58,
                                                columnNumber: 72
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/home/HomeLive.tsx",
                                            lineNumber: 58,
                                            columnNumber: 50
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mono",
                                            children: r.score
                                        }, void 0, false, {
                                            fileName: "[project]/components/home/HomeLive.tsx",
                                            lineNumber: 58,
                                            columnNumber: 235
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/home/HomeLive.tsx",
                                    lineNumber: 58,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/home/HomeLive.tsx",
                            lineNumber: 54,
                            columnNumber: 17
                        }, this)
                    }, r.symbol, false, {
                        fileName: "[project]/components/home/HomeLive.tsx",
                        lineNumber: 53,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/home/HomeLive.tsx",
                lineNumber: 49,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/home/HomeLive.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
function LiveLeaders() {
    const [tf] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTimeframe"])();
    const { data } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScan"])(tf);
    const { bulls, bears } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const rows = (data?.rows ?? []).filter((x)=>!x.choppy && x.zone && !x.ctx.flags.ban);
        const pick = (b)=>rows.filter((x)=>x.bias === b).sort((a, c)=>c.rank - a.rank).slice(0, 5);
        return {
            bulls: pick('bullish'),
            bears: pick('bearish')
        };
    }, [
        data
    ]);
    const live = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLiveQuotes"])([
        ...bulls,
        ...bears
    ].map((r)=>r.symbol));
    if (!data) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "skeleton",
                style: {
                    height: 330
                }
            }, void 0, false, {
                fileName: "[project]/components/home/HomeLive.tsx",
                lineNumber: 79,
                columnNumber: 44
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "skeleton",
                style: {
                    height: 330
                }
            }, void 0, false, {
                fileName: "[project]/components/home/HomeLive.tsx",
                lineNumber: 79,
                columnNumber: 96
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/home/HomeLive.tsx",
        lineNumber: 79,
        columnNumber: 21
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LeaderList, {
                rows: bulls,
                side: "bull",
                live: live,
                tf: tf
            }, void 0, false, {
                fileName: "[project]/components/home/HomeLive.tsx",
                lineNumber: 80,
                columnNumber: 33
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LeaderList, {
                rows: bears,
                side: "bear",
                live: live,
                tf: tf
            }, void 0, false, {
                fileName: "[project]/components/home/HomeLive.tsx",
                lineNumber: 80,
                columnNumber: 92
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/home/HomeLive.tsx",
        lineNumber: 80,
        columnNumber: 10
    }, this);
}
}),
"[project]/components/three/Controls.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Controls3D
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Icon.tsx [app-ssr] (ecmascript)");
'use client';
;
;
function Controls3D({ zoomBy, reset, hint }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ctl3d",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "dim",
                children: hint
            }, void 0, false, {
                fileName: "[project]/components/three/Controls.tsx",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    flex: 1
                }
            }, void 0, false, {
                fileName: "[project]/components/three/Controls.tsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": "Zoom in",
                onClick: ()=>zoomBy(1.15),
                children: "+"
            }, void 0, false, {
                fileName: "[project]/components/three/Controls.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": "Zoom out",
                onClick: ()=>zoomBy(1 / 1.15),
                children: "−"
            }, void 0, false, {
                fileName: "[project]/components/three/Controls.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": "Reset view",
                onClick: reset,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    name: "refresh",
                    size: 18
                }, void 0, false, {
                    fileName: "[project]/components/three/Controls.tsx",
                    lineNumber: 11,
                    columnNumber: 69
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/three/Controls.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/three/Controls.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/three/MarketGlobe.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MarketGlobe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/useScan.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/engine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$useOrbit$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/useOrbit.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$Controls$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/Controls.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TfSwitch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TfSwitch.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TimeframeProvider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveBadge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LiveBadge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/fmt.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
const RADIUS = 6;
const BULL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hexRgb"])('#34d399');
const BEAR = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hexRgb"])('#f87171');
const NEUTRAL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hexRgb"])('#a1a1aa');
function globePoint(row) {
    let hash = 0;
    for(let i = 0; i < row.symbol.length; i++)hash = hash * 31 + row.symbol.charCodeAt(i) >>> 0;
    const longitude = hash / 0x100000000 * Math.PI * 2;
    const latitude = Math.max(-1, Math.min(1, row.signed / 100)) * Math.PI * 0.42;
    const ring = Math.cos(latitude);
    return [
        Math.sin(longitude) * ring * RADIUS,
        Math.sin(latitude) * RADIUS,
        Math.cos(longitude) * ring * RADIUS
    ];
}
function MarketGlobe() {
    const [tf, setTf] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTimeframe"])();
    const { data, error, loading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScan"])(tf);
    if (loading && !data) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "skeleton",
        style: {
            height: 420
        }
    }, void 0, false, {
        fileName: "[project]/components/three/MarketGlobe.tsx",
        lineNumber: 36,
        columnNumber: 32
    }, this);
    if (error && !data) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "notice err",
        role: "alert",
        children: [
            "⚠ ",
            error
        ]
    }, void 0, true, {
        fileName: "[project]/components/three/MarketGlobe.tsx",
        lineNumber: 37,
        columnNumber: 30
    }, this);
    if (!data?.rows.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "notice",
        children: "Market data will appear after the next scan is complete."
    }, void 0, false, {
        fileName: "[project]/components/three/MarketGlobe.tsx",
        lineNumber: 38,
        columnNumber: 34
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(MarketGlobeContent, {
        data: data,
        tf: tf,
        setTf: setTf
    }, void 0, false, {
        fileName: "[project]/components/three/MarketGlobe.tsx",
        lineNumber: 40,
        columnNumber: 10
    }, this);
}
function MarketGlobeContent({ data, tf, setTf }) {
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [tip, setTip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const hits = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const points = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const rows = data?.rows ?? [];
        const featured = new Set([
            ...rows
        ].filter((row)=>!row.choppy && row.bias !== 'neutral').sort((a, b)=>b.rank - a.rank).slice(0, 8).map((row)=>row.symbol));
        return rows.map((row)=>({
                row,
                p: globePoint(row),
                color: row.choppy || row.bias === 'neutral' ? NEUTRAL : row.bias === 'bullish' ? BULL : BEAR,
                featured: featured.has(row.symbol)
            }));
    }, [
        data?.rows
    ]);
    const pick = (x, y)=>{
        let best = null;
        for (const hit of hits.current){
            if (Math.hypot(hit.x - x, hit.y - y) <= hit.r + 5 && (!best || hit.depth < best.depth)) best = hit;
        }
        return best;
    };
    const render = (ctx, view)=>{
        const center = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["P"])([
            0,
            0,
            0
        ], view);
        const edge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["P"])([
            RADIUS,
            0,
            0
        ], view);
        const radius = Math.hypot(edge[0] - center[0], edge[1] - center[1]);
        if (radius < 1) return;
        const orbit = [];
        for(let i = 0; i <= 144; i++){
            const angle = i / 144 * Math.PI * 2;
            orbit.push([
                Math.cos(angle) * (RADIUS + 0.55),
                Math.sin(angle) * (RADIUS + 0.55) * 0.32,
                Math.sin(angle) * (RADIUS + 0.55)
            ]);
        }
        ctx.beginPath();
        orbit.forEach((point, index)=>{
            const projected = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["P"])(point, view);
            if (index === 0) ctx.moveTo(projected[0], projected[1]);
            else ctx.lineTo(projected[0], projected[1]);
        });
        ctx.strokeStyle = 'rgba(255,255,255,.16)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
        const globeFill = ctx.createRadialGradient(center[0] - radius * 0.38, center[1] - radius * 0.4, radius * 0.04, center[0], center[1], radius);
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
        const drawGridPath = (path)=>{
            let segment = [];
            const stroke = ()=>{
                if (segment.length > 1) {
                    ctx.beginPath();
                    ctx.moveTo(segment[0][0], segment[0][1]);
                    for(let i = 1; i < segment.length; i++)ctx.lineTo(segment[i][0], segment[i][1]);
                    ctx.stroke();
                }
                segment = [];
            };
            for (const point of path){
                const turned = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rot"])(point, view);
                if (turned[2] > 0) {
                    stroke();
                    continue;
                }
                const projected = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["proj"])(turned, view);
                segment.push([
                    projected[0],
                    projected[1]
                ]);
            }
            stroke();
        };
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = 'rgba(255,255,255,.14)';
        for (const latitude of [
            -60,
            -30,
            0,
            30,
            60
        ]){
            const lat = latitude * Math.PI / 180;
            const path = [];
            for(let i = 0; i <= 72; i++){
                const lon = i / 72 * Math.PI * 2;
                path.push([
                    RADIUS * Math.cos(lat) * Math.sin(lon),
                    RADIUS * Math.sin(lat),
                    RADIUS * Math.cos(lat) * Math.cos(lon)
                ]);
            }
            drawGridPath(path);
        }
        for(let longitude = 0; longitude < Math.PI; longitude += Math.PI / 6){
            const path = [];
            for(let i = 0; i <= 48; i++){
                const lat = (i / 48 - 0.5) * Math.PI;
                path.push([
                    RADIUS * Math.cos(lat) * Math.sin(longitude),
                    RADIUS * Math.sin(lat),
                    RADIUS * Math.cos(lat) * Math.cos(longitude)
                ]);
            }
            drawGridPath(path);
        }
        const scanLongitude = Date.now() * 0.00045 % Math.PI;
        const scanPath = [];
        for(let i = 0; i <= 64; i++){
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
        const visible = points.filter(({ row })=>filter === 'all' || (filter === 'neutral' ? row.choppy || row.bias === 'neutral' : !row.choppy && row.bias === filter)).map((point)=>{
            const turned = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rot"])(point.p, view);
            return {
                point,
                turned,
                screen: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["proj"])(turned, view)
            };
        }).filter((item)=>item.turned[2] <= 0);
        visible.sort((a, b)=>b.turned[2] - a.turned[2]);
        for (const item of visible){
            const [x, y, scale] = item.screen;
            const { point } = item;
            const size = Math.max(2.2, Math.min(5.2, (2.2 + point.row.score * 0.035) * scale / 38));
            if (point.featured) {
                const pulse = 0.32 + scanSweep * 0.2;
                const glow = ctx.createRadialGradient(x, y, 0, x, y, size * (2.5 + scanSweep));
                glow.addColorStop(0, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgba"])(point.color, 1, pulse));
                glow.addColorStop(1, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgba"])(point.color, 1, 0));
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(x, y, size * (2.5 + scanSweep), 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgba"])(point.color, 1.15, 0.92);
            ctx.fill();
            if (point.featured) {
                ctx.beginPath();
                ctx.arc(x, y, size + 1.5, 0, Math.PI * 2);
                ctx.strokeStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgba"])(point.color, 1, 0.75);
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
            hits.current.push({
                x,
                y,
                r: size + 1.5,
                depth: item.turned[2],
                row: point.row
            });
        }
    };
    const { wrapRef, canvasRef, zoomBy, reset } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$useOrbit$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useOrbit"])(render, [
        points,
        filter
    ], {
        auto: true,
        onHover: (x, y)=>{
            const hit = pick(x, y);
            setTip(hit ? {
                x: hit.x,
                y: hit.y,
                row: hit.row
            } : null);
            if (canvasRef.current) canvasRef.current.style.cursor = hit ? 'pointer' : 'grab';
        },
        onLeave: ()=>setTip(null),
        onClick: (x, y)=>{
            const hit = pick(x, y);
            if (hit) router.push(`/chart/${encodeURIComponent(hit.row.symbol)}?tf=${tf}`);
        }
    });
    const bulls = data.rows.filter((row)=>!row.choppy && row.bias === 'bullish').length;
    const bears = data.rows.filter((row)=>!row.choppy && row.bias === 'bearish').length;
    const neutral = data.rows.length - bulls - bears;
    const leader = [
        ...data.rows
    ].filter((row)=>!row.choppy && row.bias !== 'neutral').sort((a, b)=>b.rank - a.rank)[0];
    const tipRow = tip?.row;
    const coverage = data.scanCoverage ?? data.scanned / Math.max(data.total, 1);
    const filters = [
        {
            id: 'all',
            label: 'All',
            count: data.rows.length
        },
        {
            id: 'bullish',
            label: 'Bullish',
            count: bulls
        },
        {
            id: 'bearish',
            label: 'Bearish',
            count: bears
        },
        {
            id: 'neutral',
            label: 'Range-bound',
            count: neutral
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "market-globe",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "market-globe-header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "market-globe-status",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "market-globe-eyebrow",
                                children: [
                                    "MARKET INTELLIGENCE · ",
                                    tf.toUpperCase()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 247,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveBadge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                at: data.quoteAt === undefined ? data.at : data.quoteAt,
                                coverage: data.quoteCoverage,
                                scanCoverage: data.scanCoverage,
                                sampleLabel: "Scan"
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 248,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 246,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "market-globe-timeframe",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "TIMEFRAME"
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 251,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TfSwitch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                value: tf,
                                onChange: setTf
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 252,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 250,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/three/MarketGlobe.tsx",
                lineNumber: 245,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "market-globe-filters",
                role: "group",
                "aria-label": "Filter globe markers by market direction",
                children: [
                    filters.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: filter === option.id ? 'active' : '',
                            "aria-pressed": filter === option.id,
                            onClick: ()=>{
                                setFilter(option.id);
                                setTip(null);
                                hits.current = [];
                            },
                            children: [
                                option.label,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: option.count
                                }, void 0, false, {
                                    fileName: "[project]/components/three/MarketGlobe.tsx",
                                    lineNumber: 264,
                                    columnNumber: 27
                                }, this)
                            ]
                        }, option.id, true, {
                            fileName: "[project]/components/three/MarketGlobe.tsx",
                            lineNumber: 257,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "market-globe-count",
                        children: [
                            visibleCount(points, filter),
                            " markers visible"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 267,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/three/MarketGlobe.tsx",
                lineNumber: 255,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "market-globe-stage scene3d-stage",
                ref: wrapRef,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "market-globe-label",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "live-dot"
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 270,
                                columnNumber: 45
                            }, this),
                            " NSE F&O SCAN ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    data.scanned,
                                    " / ",
                                    data.total
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 270,
                                columnNumber: 92
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 270,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                        ref: canvasRef,
                        tabIndex: 0,
                        role: "img",
                        "aria-label": `Interactive market globe showing ${data.rows.length} NSE F&O stocks on ${tf}. Drag or use arrow keys to rotate; select a point to open its chart.`
                    }, void 0, false, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 271,
                        columnNumber: 9
                    }, this),
                    tipRow && tip && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "tip3d market-globe-tip",
                        style: {
                            left: Math.max(8, Math.min(tip.x + 14, (wrapRef.current?.clientWidth ?? 280) - 232)),
                            top: Math.max(46, Math.min(tip.y + 14, (wrapRef.current?.clientHeight ?? 360) - 124))
                        },
                        role: "status",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "market-globe-tip-head",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: tipRow.symbol
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 287,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `mono ${(tipRow.changePct ?? 0) >= 0 ? 'bull' : 'bear'}`,
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(tipRow.changePct)
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 288,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 286,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "market-globe-tip-price mono",
                                children: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(tipRow.ltp),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "dim",
                                        children: tf.toUpperCase()
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 290,
                                        columnNumber: 75
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 290,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "market-globe-tip-score",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            tipRow.choppy ? 'Range-bound' : tipRow.bias,
                                            " · Score"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 292,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: tipRow.score
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 292,
                                        columnNumber: 81
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "market-globe-score-track",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            style: {
                                                width: `${tipRow.score}%`
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/three/MarketGlobe.tsx",
                                            lineNumber: 293,
                                            columnNumber: 58
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 293,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 291,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "market-globe-tip-metrics",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "RSI ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: tipRow.rsi.toFixed(1)
                                            }, void 0, false, {
                                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                                lineNumber: 296,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 296,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "RVOL ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: [
                                                    tipRow.rvol.toFixed(2),
                                                    "×"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                                lineNumber: 297,
                                                columnNumber: 26
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 297,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "HTF ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: tipRow.ctx.htf ? tipRow.ctx.htf.align.toFixed(2) : '—'
                                            }, void 0, false, {
                                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                                lineNumber: 298,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 298,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 295,
                                columnNumber: 13
                            }, this),
                            tipRow.ctx.oi && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "market-globe-tip-context",
                                children: [
                                    "Futures OI · ",
                                    tipRow.ctx.oi.buildup
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 300,
                                columnNumber: 31
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "market-globe-tip-context",
                                children: "Click marker to open chart"
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 301,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 278,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/three/MarketGlobe.tsx",
                lineNumber: 269,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "market-globe-aside",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "market-globe-stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "SCAN COVERAGE"
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 307,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: [
                                    (coverage * 100).toFixed(0),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "%"
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 308,
                                        columnNumber: 43
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 308,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    data.scanned,
                                    " of ",
                                    data.total,
                                    " contracts analyzed · ",
                                    data.failed,
                                    " unavailable"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 309,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "market-globe-breadth scan-coverage-track",
                                "aria-label": `${(coverage * 100).toFixed(1)}% scan coverage`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        width: `${Math.min(100, Math.max(0, coverage * 100))}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/three/MarketGlobe.tsx",
                                    lineNumber: 311,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 310,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 306,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "market-globe-stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "MARKET BREADTH"
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 315,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "bull",
                                        children: bulls
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 316,
                                        columnNumber: 14
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "globe-separator",
                                        children: " / "
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 316,
                                        columnNumber: 51
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "bear",
                                        children: bears
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 316,
                                        columnNumber: 95
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 316,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "qualifying bullish / bearish setups"
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 317,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "market-globe-breadth",
                                "aria-label": `${bulls} bullish and ${bears} bearish setups`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "bull-fill",
                                        style: {
                                            width: `${bulls / Math.max(data.rows.length, 1) * 100}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 319,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "bear-fill",
                                        style: {
                                            width: `${bears / Math.max(data.rows.length, 1) * 100}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 320,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 318,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 314,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "market-globe-stat leader-stat",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "TOP-RANKED SETUP"
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 324,
                                columnNumber: 11
                            }, this),
                            leader ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>router.push(`/chart/${encodeURIComponent(leader.symbol)}?tf=${tf}`),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: leader.symbol
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 327,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: leader.bias === 'bullish' ? 'bull' : 'bear',
                                        children: [
                                            leader.bias,
                                            " · ",
                                            leader.score
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 327,
                                        columnNumber: 37
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 326,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "No directional setups right now."
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 329,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 323,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "market-globe-stat market-globe-index",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "INDEX / VOLATILITY"
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 332,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "NIFTY 50"
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 333,
                                        columnNumber: 16
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "mono",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(data.regime?.nifty.ltp)
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 333,
                                        columnNumber: 37
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        className: (data.regime?.nifty.chgPct ?? 0) >= 0 ? 'bull' : 'bear',
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(data.regime?.nifty.chgPct)
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 333,
                                        columnNumber: 89
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 333,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "INDIA VIX"
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 334,
                                        columnNumber: 16
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "mono",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(data.regime?.vix.ltp)
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 334,
                                        columnNumber: 38
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: data.regime?.vix.level ?? 'unavailable'
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 334,
                                        columnNumber: 88
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 334,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 331,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "market-globe-legend",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "bull-dot"
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 337,
                                        columnNumber: 17
                                    }, this),
                                    " Bullish"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 337,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "bear-dot"
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 338,
                                        columnNumber: 17
                                    }, this),
                                    " Bearish"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 338,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: "neutral-dot"
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketGlobe.tsx",
                                        lineNumber: 339,
                                        columnNumber: 17
                                    }, this),
                                    " Range-bound"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketGlobe.tsx",
                                lineNumber: 339,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketGlobe.tsx",
                        lineNumber: 336,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/three/MarketGlobe.tsx",
                lineNumber: 305,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$Controls$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                zoomBy: zoomBy,
                reset: reset,
                hint: "Drag to rotate · use filters and timeframe to refine the scan"
            }, void 0, false, {
                fileName: "[project]/components/three/MarketGlobe.tsx",
                lineNumber: 342,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/three/MarketGlobe.tsx",
        lineNumber: 244,
        columnNumber: 5
    }, this);
}
function visibleCount(points, filter) {
    return points.filter(({ row })=>filter === 'all' || (filter === 'neutral' ? row.choppy || row.bias === 'neutral' : !row.choppy && row.bias === filter)).length;
}
}),
"[project]/components/three/TiltCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TiltCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
function TiltCard({ children, className = '', max = 8 }) {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const move = (e)=>{
        const el = ref.current;
        if (!el || e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--rx', `${(0.5 - py) * max}deg`);
        el.style.setProperty('--ry', `${(px - 0.5) * max}deg`);
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
    };
    const leave = ()=>{
        const el = ref.current;
        if (!el) return;
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: `tilt ${className}`,
        onPointerMove: move,
        onPointerLeave: leave,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/three/TiltCard.tsx",
        lineNumber: 13,
        columnNumber: 10
    }, this);
}
}),
"[project]/components/three/engine.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Tiny dependency-free 3D engine for Canvas2D: orbit camera, perspective projection, shading. */ __turbopack_context__.s([
    "CAM_D",
    ()=>CAM_D,
    "P",
    ()=>P,
    "box",
    ()=>box,
    "hexRgb",
    ()=>hexRgb,
    "label",
    ()=>label,
    "paint",
    ()=>paint,
    "proj",
    ()=>proj,
    "rgba",
    ()=>rgba,
    "rot",
    ()=>rot,
    "seg",
    ()=>seg
]);
const CAM_D = 24;
function rot(p, v) {
    const cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch);
    const x = p[0] * cy + p[2] * sy;
    const z0 = -p[0] * sy + p[2] * cy;
    return [
        x,
        p[1] * cp - z0 * sp,
        p[1] * sp + z0 * cp
    ];
}
function proj(r, v) {
    const depth = Math.max(r[2] + CAM_D, 0.5);
    const f = Math.min(v.w, v.h * 1.25) * 1.45 * v.zoom / depth;
    return [
        v.w / 2 + r[0] * f,
        v.h / 2 - r[1] * f,
        f
    ];
}
const P = (p, v)=>proj(rot(p, v), v);
function hexRgb(h) {
    const s = h.replace('#', '');
    return [
        parseInt(s.slice(0, 2), 16),
        parseInt(s.slice(2, 4), 16),
        parseInt(s.slice(4, 6), 16)
    ];
}
const rgba = (c, k = 1, a = 1)=>`rgba(${Math.round(Math.min(255, c[0] * k))},${Math.round(Math.min(255, c[1] * k))},${Math.round(Math.min(255, c[2] * k))},${a})`;
const LIGHT = (()=>{
    const l = [
        -0.35,
        0.75,
        -0.55
    ];
    const m = Math.hypot(...l);
    return [
        l[0] / m,
        l[1] / m,
        l[2] / m
    ];
})();
// corner index bits: x=1, y=2, z=4
const FACES = [
    {
        idx: [
            0,
            2,
            6,
            4
        ],
        n: [
            -1,
            0,
            0
        ]
    },
    {
        idx: [
            1,
            3,
            7,
            5
        ],
        n: [
            1,
            0,
            0
        ]
    },
    {
        idx: [
            0,
            1,
            5,
            4
        ],
        n: [
            0,
            -1,
            0
        ]
    },
    {
        idx: [
            2,
            3,
            7,
            6
        ],
        n: [
            0,
            1,
            0
        ]
    },
    {
        idx: [
            0,
            1,
            3,
            2
        ],
        n: [
            0,
            0,
            -1
        ]
    },
    {
        idx: [
            4,
            5,
            7,
            6
        ],
        n: [
            0,
            0,
            1
        ]
    }
];
function box(out, min, max, v, color, alpha = 1, stroke) {
    const corners = [];
    for(let i = 0; i < 8; i++)corners.push(rot([
        i & 1 ? max[0] : min[0],
        i & 2 ? max[1] : min[1],
        i & 4 ? max[2] : min[2]
    ], v));
    const scr = corners.map((c)=>proj(c, v));
    for (const f of FACES){
        const n = rot(f.n, v);
        const c = f.idx.reduce((s, i)=>[
                s[0] + corners[i][0] / 4,
                s[1] + corners[i][1] / 4,
                s[2] + corners[i][2] / 4
            ], [
            0,
            0,
            0
        ]);
        const toCam = [
            -c[0],
            -c[1],
            -CAM_D - c[2]
        ];
        if (n[0] * toCam[0] + n[1] * toCam[1] + n[2] * toCam[2] <= 0) continue;
        const light = 0.5 + 0.55 * Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
        out.push({
            kind: 'poly',
            pts: f.idx.map((i)=>[
                    scr[i][0],
                    scr[i][1]
                ]),
            depth: c[2],
            fill: rgba(color, light, alpha),
            stroke
        });
    }
}
function seg(out, a, b, v, color, width = 1, dash) {
    const ra = rot(a, v), rb = rot(b, v);
    const pa = proj(ra, v), pb = proj(rb, v);
    out.push({
        kind: 'seg',
        a: [
            pa[0],
            pa[1]
        ],
        b: [
            pb[0],
            pb[1]
        ],
        depth: (ra[2] + rb[2]) / 2,
        color,
        width,
        dash
    });
}
function paint(ctx, prims) {
    prims.sort((x, y)=>y.depth - x.depth);
    for (const p of prims){
        if (p.kind === 'poly') {
            ctx.beginPath();
            ctx.moveTo(p.pts[0][0], p.pts[0][1]);
            for(let i = 1; i < p.pts.length; i++)ctx.lineTo(p.pts[i][0], p.pts[i][1]);
            ctx.closePath();
            ctx.fillStyle = p.fill;
            ctx.fill();
            if (p.stroke) {
                ctx.strokeStyle = p.stroke;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        } else {
            ctx.strokeStyle = p.color;
            ctx.lineWidth = p.width;
            ctx.setLineDash(p.dash ?? []);
            ctx.beginPath();
            ctx.moveTo(p.a[0], p.a[1]);
            ctx.lineTo(p.b[0], p.b[1]);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    }
}
function label(ctx, text, x, y, color, align = 'left', size = 11, weight = 700) {
    ctx.font = `${weight} ${size}px Inter, system-ui, sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(8,8,9,.82)';
    const w = ctx.measureText(text).width, x0 = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
    ctx.fillRect(x0 - 4, y - size / 2 - 3, w + 8, size + 6);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
}
}),
"[project]/components/three/useOrbit.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useOrbit",
    ()=>useOrbit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
function useOrbit(render, deps, o = {}) {
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const view = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        yaw: o.yaw ?? -0.6,
        pitch: o.pitch ?? -0.38,
        zoom: o.zoom ?? 1,
        w: 600,
        h: 400
    });
    const home = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        ...view.current
    });
    const renderRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(render);
    renderRef.current = render;
    const optsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(o);
    optsRef.current = o;
    const dirty = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(true);
    const lastInteract = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const invalidate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        dirty.current = true;
    }, []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        dirty.current = true;
    }, deps);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const wrap = wrapRef.current, canvas = canvasRef.current;
        if (!wrap || !canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let visible = true, raf = 0;
        const resize = ()=>{
            const dpr = Math.min(window.devicePixelRatio || 1, 2), w = wrap.clientWidth, h = wrap.clientHeight;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            view.current.w = w;
            view.current.h = h;
            dirty.current = true;
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(wrap);
        const io = new IntersectionObserver(([e])=>{
            visible = e.isIntersecting;
            if (visible) dirty.current = true;
        });
        io.observe(wrap);
        const tick = ()=>{
            raf = requestAnimationFrame(tick);
            if (!visible || document.hidden) return;
            if (optsRef.current.auto && !reduced && Date.now() - lastInteract.current > 3000) {
                view.current.yaw += 0.0022;
                dirty.current = true;
            }
            if (!dirty.current) return;
            dirty.current = false;
            ctx.clearRect(0, 0, view.current.w, view.current.h);
            renderRef.current(ctx, view.current);
        };
        raf = requestAnimationFrame(tick);
        let drag = null;
        const pos = (e)=>{
            const r = canvas.getBoundingClientRect();
            return [
                e.clientX - r.left,
                e.clientY - r.top
            ];
        };
        const down = (e)=>{
            drag = {
                x: e.clientX,
                y: e.clientY,
                yaw: view.current.yaw,
                pitch: view.current.pitch,
                moved: false,
                id: e.pointerId
            };
            lastInteract.current = Date.now();
        };
        const move = (e)=>{
            if (drag && drag.id === e.pointerId) {
                const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
                if (!drag.moved && Math.hypot(dx, dy) > 4) {
                    drag.moved = true;
                    try {
                        canvas.setPointerCapture(e.pointerId);
                    } catch  {}
                }
                if (drag.moved) {
                    view.current.yaw = drag.yaw + dx * 0.008;
                    if (e.pointerType === 'mouse') view.current.pitch = Math.max(-1.35, Math.min(0.25, drag.pitch + dy * 0.006));
                    lastInteract.current = Date.now();
                    dirty.current = true;
                    optsRef.current.onLeave?.();
                    return;
                }
            }
            const [x, y] = pos(e);
            optsRef.current.onHover?.(x, y);
        };
        const up = (e)=>{
            if (drag && !drag.moved && drag.id === e.pointerId) {
                const [x, y] = pos(e);
                optsRef.current.onClick?.(x, y);
            }
            drag = null;
        };
        const leave = ()=>{
            if (!drag) optsRef.current.onLeave?.();
        };
        const key = (e)=>{
            const step = 0.12;
            if (e.key === 'ArrowLeft') view.current.yaw -= step;
            else if (e.key === 'ArrowRight') view.current.yaw += step;
            else if (e.key === 'ArrowUp') view.current.pitch = Math.max(-1.35, view.current.pitch - step);
            else if (e.key === 'ArrowDown') view.current.pitch = Math.min(0.25, view.current.pitch + step);
            else return;
            e.preventDefault();
            lastInteract.current = Date.now();
            dirty.current = true;
        };
        canvas.addEventListener('pointerdown', down);
        canvas.addEventListener('pointermove', move);
        canvas.addEventListener('pointerup', up);
        canvas.addEventListener('pointercancel', ()=>{
            drag = null;
        });
        canvas.addEventListener('pointerleave', leave);
        canvas.addEventListener('keydown', key);
        return ()=>{
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            canvas.removeEventListener('pointerdown', down);
            canvas.removeEventListener('pointermove', move);
            canvas.removeEventListener('pointerup', up);
            canvas.removeEventListener('pointerleave', leave);
            canvas.removeEventListener('keydown', key);
        };
    }, []);
    const zoomBy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((k)=>{
        view.current.zoom = Math.max(0.6, Math.min(2.4, view.current.zoom * k));
        lastInteract.current = Date.now();
        dirty.current = true;
    }, []);
    const reset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        const { w, h } = view.current;
        view.current = {
            ...home.current,
            w,
            h
        };
        lastInteract.current = 0;
        dirty.current = true;
    }, []);
    return {
        wrapRef,
        canvasRef,
        view,
        invalidate,
        zoomBy,
        reset
    };
}
}),
"[project]/lib/technical.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MIN_QUANT_HISTORY_BARS",
    ()=>MIN_QUANT_HISTORY_BARS,
    "STRATEGIES",
    ()=>STRATEGIES,
    "STRATEGY_LABELS",
    ()=>STRATEGY_LABELS,
    "backtestQuantStrategy",
    ()=>backtestQuantStrategy,
    "calculateTechnicalIndicators",
    ()=>calculateTechnicalIndicators,
    "candleCloseTime",
    ()=>candleCloseTime,
    "isStrategyId",
    ()=>isStrategyId,
    "latestStrategySignal",
    ()=>latestStrategySignal,
    "strategyAvailable",
    ()=>strategyAvailable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/indicators.ts [app-ssr] (ecmascript)");
;
;
const STRATEGIES = [
    'order-block',
    'ema-crossover',
    'vwap-pullback',
    'rsi-mean-reversion',
    'opening-range-breakout'
];
const STRATEGY_LABELS = {
    'order-block': 'Order-block plan',
    'ema-crossover': 'EMA 20 / 50 crossover',
    'vwap-pullback': 'VWAP pullback',
    'rsi-mean-reversion': 'RSI mean reversion',
    'opening-range-breakout': 'Opening-range breakout'
};
const DAY_MS = 86_400_000;
const IST_OFFSET = 19_800_000;
const OPENING_RANGE_MINUTES = 15;
const RISK_ATR = 1.5;
const TARGET_R = 2;
const MAX_HOLD_BARS = 30;
const COST_PER_SIDE = 0.0006;
const MIN_QUANT_HISTORY_BARS = 50;
function isStrategyId(value) {
    return typeof value === 'string' && STRATEGIES.includes(value);
}
function strategyAvailable(strategy, tf) {
    if (strategy === 'vwap-pullback') return tf === '5m' || tf === '15m' || tf === '30m';
    if (strategy === 'opening-range-breakout') return tf === '5m' || tf === '15m';
    return true;
}
function calculateTechnicalIndicators(candles) {
    const close = candles.map((candle)=>candle.c);
    const ema20 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ema"])(close, 20), ema50 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ema"])(close, 50);
    const bollinger = {
        upper: new Array(candles.length).fill(null),
        middle: new Array(candles.length).fill(null),
        lower: new Array(candles.length).fill(null)
    };
    for(let i = 19; i < close.length; i++){
        const window = close.slice(i - 19, i + 1);
        const mean = window.reduce((sum, value)=>sum + value, 0) / window.length;
        const deviation = Math.sqrt(window.reduce((sum, value)=>sum + (value - mean) ** 2, 0) / window.length);
        bollinger.middle[i] = mean;
        bollinger.upper[i] = mean + 2 * deviation;
        bollinger.lower[i] = mean - 2 * deviation;
    }
    const ranges = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["atr"])(candles, 10);
    const supertrend = {
        value: new Array(candles.length).fill(null),
        direction: new Array(candles.length).fill(null)
    };
    let upper = 0, lower = 0, direction = 1;
    for(let i = 9; i < candles.length; i++){
        const midpoint = (candles[i].h + candles[i].l) / 2;
        const basicUpper = midpoint + 3 * ranges[i];
        const basicLower = midpoint - 3 * ranges[i];
        if (i === 9) {
            upper = basicUpper;
            lower = basicLower;
            direction = candles[i].c >= midpoint ? 1 : -1;
        } else {
            const previousClose = candles[i - 1].c;
            upper = basicUpper < upper || previousClose > upper ? basicUpper : upper;
            lower = basicLower > lower || previousClose < lower ? basicLower : lower;
            if (direction === -1 && candles[i].c > upper) direction = 1;
            else if (direction === 1 && candles[i].c < lower) direction = -1;
        }
        supertrend.direction[i] = direction;
        supertrend.value[i] = direction === 1 ? lower : upper;
    }
    const fast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ema"])(close, 12), slow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ema"])(close, 26);
    const macdValue = close.map((_, i)=>fast[i] == null || slow[i] == null ? null : fast[i] - slow[i]);
    const macdStart = macdValue.findIndex((value)=>value != null);
    const macdSignal = new Array(candles.length).fill(null);
    if (macdStart >= 0) {
        const signalValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ema"])(macdValue.slice(macdStart).map((value)=>value ?? 0), 9);
        signalValues.forEach((value, i)=>{
            macdSignal[macdStart + i] = value;
        });
    }
    const macdHistogram = macdValue.map((value, i)=>value == null || macdSignal[i] == null ? null : value - macdSignal[i]);
    const rsi = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rsiSeries"])(close, 14);
    const stochasticRsi = {
        k: new Array(candles.length).fill(null),
        d: new Array(candles.length).fill(null)
    };
    for(let i = 13; i < candles.length; i++){
        if (i < 13 + 13) continue;
        const window = rsi.slice(i - 13, i + 1);
        const low = Math.min(...window), high = Math.max(...window);
        const raw = high === low ? 0 : (rsi[i] - low) * 100 / (high - low);
        stochasticRsi.k[i] = raw;
    }
    for(let i = 15; i < candles.length; i++){
        const window = stochasticRsi.k.slice(i - 2, i + 1).filter((v)=>v != null);
        if (window.length === 3) stochasticRsi.d[i] = window.reduce((sum, v)=>sum + v, 0) / 3;
    }
    return {
        ema20,
        ema50,
        vwap: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vwapSeries"])(candles),
        bollinger,
        supertrend,
        rsi,
        stochasticRsi,
        macd: {
            value: macdValue,
            signal: macdSignal,
            histogram: macdHistogram
        },
        atr: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["atr"])(candles, 14)
    };
}
function sessionDay(timestamp) {
    return Math.floor((timestamp + IST_OFFSET) / DAY_MS);
}
function candleCloseTime(timestamp, tf) {
    const sessionClose = sessionDay(timestamp) * DAY_MS - IST_OFFSET + 15.5 * 60 * 60_000;
    return tf === '1d' ? sessionClose : Math.min(timestamp + __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TIMEFRAME_DURATION_MS"][tf], sessionClose);
}
function strategyEvents(candles, tf, strategy) {
    if (!strategyAvailable(strategy, tf) || candles.length < 2) return [];
    const indicators = calculateTechnicalIndicators(candles);
    const events = [];
    if (strategy === 'opening-range-breakout') {
        const intervalMinutes = tf === '1d' ? OPENING_RANGE_MINUTES : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INTRADAY_MINUTES"][tf];
        const rangeBars = Math.max(1, Math.ceil(OPENING_RANGE_MINUTES / intervalMinutes));
        const rangeMinutes = rangeBars * intervalMinutes;
        let activeDay = -1, validSession = false, dayBars = [];
        for(let i = 0; i < candles.length; i++){
            const day = sessionDay(candles[i].t);
            if (day !== activeDay) {
                activeDay = day;
                dayBars = [];
                const sessionOpen = day * DAY_MS - IST_OFFSET + 9 * 60 * 60_000 + 15 * 60_000;
                validSession = candles[i].t === sessionOpen;
            }
            if (!validSession) continue;
            dayBars.push(i);
            if (dayBars.length <= rangeBars && candles[i].t !== candles[dayBars[0]].t + (dayBars.length - 1) * intervalMinutes * 60_000) {
                validSession = false;
                continue;
            }
            if (dayBars.length <= rangeBars) continue;
            const openingBars = dayBars.slice(0, rangeBars);
            const openingHigh = Math.max(...openingBars.map((index)=>candles[index].h));
            const openingLow = Math.min(...openingBars.map((index)=>candles[index].l));
            const previous = candles[i - 1], current = candles[i];
            if (previous.c <= openingHigh && current.c > openingHigh) {
                events.push({
                    index: i,
                    direction: 'long',
                    reason: `Close broke the ${rangeMinutes}-minute opening-range high.`
                });
            } else if (previous.c >= openingLow && current.c < openingLow) {
                events.push({
                    index: i,
                    direction: 'short',
                    reason: `Close broke the ${rangeMinutes}-minute opening-range low.`
                });
            }
        }
        return events;
    }
    for(let i = 1; i < candles.length; i++){
        const previousClose = candles[i - 1].c, close = candles[i].c;
        if (strategy === 'ema-crossover') {
            const p20 = indicators.ema20[i - 1], p50 = indicators.ema50[i - 1], c20 = indicators.ema20[i], c50 = indicators.ema50[i];
            if (p20 != null && p50 != null && c20 != null && c50 != null) {
                if (p20 <= p50 && c20 > c50) events.push({
                    index: i,
                    direction: 'long',
                    reason: 'EMA 20 crossed above EMA 50.'
                });
                else if (p20 >= p50 && c20 < c50) events.push({
                    index: i,
                    direction: 'short',
                    reason: 'EMA 20 crossed below EMA 50.'
                });
            }
        } else if (strategy === 'vwap-pullback') {
            const previousVwap = indicators.vwap[i - 1], currentVwap = indicators.vwap[i];
            const trendUp = (indicators.ema20[i] ?? 0) > (indicators.ema50[i] ?? 0);
            const trendDown = (indicators.ema20[i] ?? 0) < (indicators.ema50[i] ?? 0);
            if (trendUp && candles[i - 1].l <= previousVwap && close > currentVwap && previousClose <= previousVwap) {
                events.push({
                    index: i,
                    direction: 'long',
                    reason: 'Price reclaimed session VWAP after a pullback while EMA 20 remained above EMA 50.'
                });
            } else if (trendDown && candles[i - 1].h >= previousVwap && close < currentVwap && previousClose >= previousVwap) {
                events.push({
                    index: i,
                    direction: 'short',
                    reason: 'Price lost session VWAP after a pullback while EMA 20 remained below EMA 50.'
                });
            }
        } else {
            const previousRsi = indicators.rsi[i - 1], currentRsi = indicators.rsi[i];
            if (previousRsi <= 30 && currentRsi > 30) events.push({
                index: i,
                direction: 'long',
                reason: 'RSI 14 crossed back above 30 from oversold territory.'
            });
            else if (previousRsi >= 70 && currentRsi < 70) events.push({
                index: i,
                direction: 'short',
                reason: 'RSI 14 crossed back below 70 from overbought territory.'
            });
        }
    }
    return events;
}
function latestStrategySignal(candles, tf, strategy, now = Date.now()) {
    const last = candles.length - 1;
    if (last < 1 || !strategyAvailable(strategy, tf)) return null;
    const event = strategyEvents(candles, tf, strategy).find((candidate)=>candidate.index === last);
    if (!event) return null;
    const indicators = calculateTechnicalIndicators(candles);
    const volatility = indicators.atr[last];
    if (!(volatility > 0)) return null;
    const candle = candles[last];
    const closed = now >= candleCloseTime(candle.t, tf);
    const distance = volatility * RISK_ATR;
    return {
        strategy,
        direction: event.direction,
        time: candle.t,
        entry: candle.c,
        stop: candle.c + (event.direction === 'long' ? -distance : distance),
        target: candle.c + (event.direction === 'long' ? distance * TARGET_R : -distance * TARGET_R),
        reason: event.reason,
        status: closed ? 'confirmed' : 'forming'
    };
}
function backtestQuantStrategy(candles, tf, strategy) {
    if (!strategyAvailable(strategy, tf)) throw new Error(`${strategy} is not available on ${tf.toUpperCase()}.`);
    const indicators = calculateTechnicalIndicators(candles);
    const events = strategyEvents(candles, tf, strategy);
    const trades = [];
    let nextAvailable = 0;
    for (const event of events){
        const entryIndex = event.index + 1;
        if (entryIndex >= candles.length || entryIndex < nextAvailable) continue;
        const entryCandle = candles[entryIndex], signalCandle = candles[event.index];
        const risk = indicators.atr[event.index] * RISK_ATR;
        if (!(risk > 0) || !(entryCandle.o > 0)) continue;
        const sign = event.direction === 'long' ? 1 : -1;
        const entry = entryCandle.o;
        const stop = entry - sign * risk;
        const target = entry + sign * risk * TARGET_R;
        let exitIndex = candles.length - 1, exit = candles[exitIndex].c;
        let exitReason = 'time';
        for(let i = entryIndex; i < candles.length && i <= entryIndex + MAX_HOLD_BARS; i++){
            if (tf !== '1d' && sessionDay(candles[i].t) !== sessionDay(entryCandle.t)) {
                exitIndex = i - 1;
                exit = candles[exitIndex].c;
                exitReason = 'session';
                break;
            }
            const bar = candles[i];
            const stopped = sign === 1 ? bar.l <= stop : bar.h >= stop;
            const targeted = sign === 1 ? bar.h >= target : bar.l <= target;
            if (stopped) {
                exitIndex = i;
                exit = sign === 1 ? Math.min(stop, bar.o) : Math.max(stop, bar.o);
                exitReason = 'stop';
                break;
            }
            if (targeted) {
                exitIndex = i;
                exit = sign === 1 ? Math.max(target, bar.o) : Math.min(target, bar.o);
                exitReason = 'target';
                break;
            }
            if (i === entryIndex + MAX_HOLD_BARS || i === candles.length - 1) {
                exitIndex = i;
                exit = bar.c;
                exitReason = 'time';
            }
        }
        const resultR = (exit - entry) * sign / risk - COST_PER_SIDE * 2 * entry / risk;
        trades.push({
            signalTime: signalCandle.t,
            entryTime: entryCandle.t,
            exitTime: candles[exitIndex].t,
            direction: event.direction,
            entry,
            stop,
            target,
            exit,
            resultR,
            exitReason
        });
        nextAvailable = exitIndex + 1;
    }
    const results = trades.map((trade)=>trade.resultR);
    const wins = results.filter((result)=>result > 0);
    const losses = -results.filter((result)=>result < 0).reduce((sum, result)=>sum + result, 0);
    let equity = 0, peak = 0, maxDrawdownR = 0;
    for (const result of results){
        equity += result;
        peak = Math.max(peak, equity);
        maxDrawdownR = Math.max(maxDrawdownR, peak - equity);
    }
    return {
        strategy,
        trades: trades.length,
        winRate: trades.length ? wins.length / trades.length : 0,
        expectancyR: results.length ? results.reduce((sum, result)=>sum + result, 0) / results.length : 0,
        profitFactor: losses ? wins.reduce((sum, result)=>sum + result, 0) / losses : wins.length ? null : 0,
        maxDrawdownR,
        recent: trades.slice(-20).reverse()
    };
}
}),
];

//# sourceMappingURL=_1yn92r_s1k_6z._.js.map