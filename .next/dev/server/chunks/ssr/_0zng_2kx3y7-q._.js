module.exports = [
"[project]/app/options/OptionsClient.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>OptionsClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CandleChart$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/CandleChart.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveBadge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LiveBadge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TfSwitch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TfSwitch.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/fmt.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2d$feed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/upstox-feed.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
const price = (value)=>value == null ? '—' : (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(value);
const quantity = (value)=>value == null ? '—' : Math.round(value).toLocaleString('en-IN');
const iv = (value)=>value == null ? '—' : `${value.toFixed(2)}%`;
function shownPremium(side, marketOpen) {
    if (!side) return null;
    if (marketOpen) return side.ltp != null && side.ltp > 0 ? side.ltp : null;
    const last = side.close != null && side.close > 0 ? side.close : side.ltp;
    return last != null && last > 0 ? last : null;
}
function oiChange(side) {
    if (side?.oi == null || side.previousOi == null) return null;
    return side.oi - side.previousOi;
}
function OptionChartButton({ symbol, expiry, strike, right, onClick, active = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: `option-chart-button${active ? ' active' : ''}`,
        onClick: ()=>onClick({
                strike,
                right
            }),
        "aria-label": `${active ? 'Showing' : 'Show'} chart for ${symbol} ${expiry} ${strike} ${right}`,
        children: active ? 'Chart selected' : 'Chart'
    }, void 0, false, {
        fileName: "[project]/app/options/OptionsClient.tsx",
        lineNumber: 56,
        columnNumber: 10
    }, this);
}
function OptionsClient({ initialSymbol = 'RELIANCE' }) {
    const [universe, setUniverse] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [universeError, setUniverseError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [input, setInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialSymbol);
    const [symbol, setSymbol] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialSymbol);
    const [expiry, setExpiry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [snapshot, setSnapshot] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [strikeFilter, setStrikeFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [selection, setSelection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [chartTf, setChartTf] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('5m');
    const [optionChart, setOptionChart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [chartLoading, setChartLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [chartError, setChartError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const chartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const active = snapshot?.symbol === symbol && (!expiry || snapshot.expiry === expiry) ? snapshot : null;
    const selectedExpiry = expiry || active?.expiry || '';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const controller = new AbortController();
        fetch('/api/universe', {
            cache: 'no-store',
            signal: controller.signal
        }).then(async (response)=>{
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || 'The F&O stock directory could not be loaded.');
            if (!Array.isArray(result.symbols)) throw new Error('The F&O stock directory response was invalid.');
            setUniverse(result.symbols);
            setUniverseError('');
        }).catch((cause)=>{
            if (cause instanceof DOMException && cause.name === 'AbortError') return;
            setUniverseError(cause instanceof Error ? cause.message : 'The F&O stock directory could not be loaded.');
        });
        return ()=>controller.abort();
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let disposed = false;
        let pending = false;
        let firstRequest = true;
        let lastRequest = 0;
        let controller = null;
        const load = async ()=>{
            if (pending) return;
            pending = true;
            lastRequest = Date.now();
            controller = new AbortController();
            try {
                const params = new URLSearchParams({
                    symbol
                });
                if (expiry) params.set('expiry', expiry);
                const response = await fetch(`/api/options?${params}`, {
                    cache: 'no-store',
                    signal: controller.signal
                });
                const result = await response.json();
                if (!response.ok) throw new Error(result.error || 'The option chain could not be loaded.');
                if (!disposed) {
                    setSnapshot(result);
                    setError('');
                }
            } catch (cause) {
                if (cause instanceof DOMException && cause.name === 'AbortError') return;
                if (!disposed) setError(cause instanceof Error ? cause.message : 'The option chain could not be loaded.');
            } finally{
                pending = false;
                if (firstRequest) {
                    firstRequest = false;
                    if (!disposed) setLoading(false);
                }
            }
        };
        setLoading(true);
        setError('');
        void load();
        const timer = setInterval(()=>{
            if (document.visibilityState !== 'visible') return;
            const minimumRefresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["isMarketOpen"])() ? 10_000 : 60_000;
            if (Date.now() - lastRequest >= minimumRefresh) void load();
        }, 5000);
        return ()=>{
            disposed = true;
            clearInterval(timer);
            controller?.abort();
        };
    }, [
        symbol,
        expiry
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!selection || !selectedExpiry) {
            setOptionChart(null);
            setChartError('');
            setChartLoading(false);
            return;
        }
        const controller = new AbortController();
        let disposed = false;
        const loadChart = async ()=>{
            setChartLoading(true);
            setChartError('');
            try {
                const params = new URLSearchParams({
                    symbol,
                    expiry: selectedExpiry,
                    strike: String(selection.strike),
                    right: selection.right,
                    tf: chartTf
                });
                const response = await fetch(`/api/options/chart?${params}`, {
                    cache: 'no-store',
                    signal: controller.signal
                });
                const result = await response.json();
                if (!response.ok) throw new Error(result.error || 'The option contract chart could not be loaded.');
                if (!disposed) setOptionChart(result);
            } catch (cause) {
                if (cause instanceof DOMException && cause.name === 'AbortError') return;
                if (!disposed) {
                    setOptionChart(null);
                    setChartError(cause instanceof Error ? cause.message : 'The option contract chart could not be loaded.');
                }
            } finally{
                if (!disposed) setChartLoading(false);
            }
        };
        void loadChart();
        return ()=>{
            disposed = true;
            controller.abort();
        };
    }, [
        chartTf,
        selectedExpiry,
        selection,
        symbol
    ]);
    const visibleRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!active || !strikeFilter) return active?.rows ?? [];
        const query = Number(strikeFilter);
        return Number.isFinite(query) ? active.rows.filter((row)=>String(row.strike).includes(strikeFilter) || row.strike === query) : active.rows;
    }, [
        active,
        strikeFilter
    ]);
    const selectedSide = selection ? active?.rows.find((row)=>row.strike === selection.strike)?.[selection.right === 'CE' ? 'call' : 'put'] ?? null : null;
    const chartCandles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const candles = optionChart?.candles ?? [];
        const ltp = selectedSide?.ltp;
        if (!active?.marketOpen || chartTf === '1d' || ltp == null || ltp <= 0) return candles;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2d$feed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applyLiveCandle"])(candles, chartTf, {
            ltp,
            at: active.at
        });
    }, [
        active?.at,
        active?.marketOpen,
        chartTf,
        optionChart,
        selectedSide?.ltp
    ]);
    const chooseStock = (event)=>{
        event.preventDefault();
        const next = input.trim().toUpperCase();
        if (!next) return;
        setSymbol(next);
        setInput(next);
        setExpiry('');
        setSelection(null);
        setOptionChart(null);
        setStrikeFilter('');
    };
    const chooseChart = (next)=>{
        setSelection(next);
        requestAnimationFrame(()=>chartRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            }));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "container options-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "page-head",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grad",
                                children: "Options Chain"
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 221,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/options/OptionsClient.tsx",
                            lineNumber: 221,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "muted",
                            style: {
                                marginTop: 6
                            },
                            children: "Browse active F&O stocks, then choose any provider-listed expiry to view its full chain and available strikes."
                        }, void 0, false, {
                            fileName: "[project]/app/options/OptionsClient.tsx",
                            lineNumber: 222,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/options/OptionsClient.tsx",
                    lineNumber: 220,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/options/OptionsClient.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "card options-controls",
                "aria-label": "Option chain controls",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "options-symbol-form",
                        onSubmit: chooseStock,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                htmlFor: "options-symbol",
                                children: [
                                    "F&O stock",
                                    universe.length ? ` · ${universe.length} active` : ''
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 228,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: "options-symbol",
                                className: "input",
                                list: "options-symbol-list",
                                value: input,
                                onChange: (event)=>setInput(event.target.value.toUpperCase()),
                                autoComplete: "off",
                                placeholder: "Search symbol, e.g. RELIANCE"
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 229,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("datalist", {
                                id: "options-symbol-list",
                                children: universe.map((stock)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: stock.symbol,
                                        children: stock.name
                                    }, stock.symbol, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 232,
                                        columnNumber: 36
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 231,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-primary",
                                type: "submit",
                                disabled: !input.trim(),
                                children: "Load chain"
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 234,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/options/OptionsClient.tsx",
                        lineNumber: 227,
                        columnNumber: 9
                    }, this),
                    universeError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "notice err",
                        role: "alert",
                        children: universeError
                    }, void 0, false, {
                        fileName: "[project]/app/options/OptionsClient.tsx",
                        lineNumber: 236,
                        columnNumber: 27
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "options-select-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Expiry",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: selectedExpiry,
                                        disabled: !active?.expiries.length,
                                        onChange: (event)=>{
                                            setExpiry(event.target.value);
                                            setSelection(null);
                                            setOptionChart(null);
                                        },
                                        children: [
                                            active?.expiries.map((date)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: date,
                                                    children: date
                                                }, date, false, {
                                                    fileName: "[project]/app/options/OptionsClient.tsx",
                                                    lineNumber: 245,
                                                    columnNumber: 45
                                                }, this)),
                                            !active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "Loading expiries…"
                                            }, void 0, false, {
                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                lineNumber: 246,
                                                columnNumber: 27
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 240,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 238,
                                columnNumber: 11
                            }, this),
                            active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "options-contract-note",
                                children: [
                                    "Full chain · ",
                                    active.rows.length,
                                    " strikes · lot size ",
                                    active.lotSize || '—'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 249,
                                columnNumber: 22
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/options/OptionsClient.tsx",
                        lineNumber: 237,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/options/OptionsClient.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this),
            loading && !active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "skeleton options-skeleton"
            }, void 0, false, {
                fileName: "[project]/app/options/OptionsClient.tsx",
                lineNumber: 253,
                columnNumber: 30
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notice err options-notice",
                role: "alert",
                children: [
                    error,
                    active ? ' Showing the last available option-chain snapshot.' : ''
                ]
            }, void 0, true, {
                fileName: "[project]/app/options/OptionsClient.tsx",
                lineNumber: 254,
                columnNumber: 17
            }, this),
            active && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "options-status-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveBadge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                at: active.at,
                                sampleLabel: active.marketOpen ? 'Chain snapshot' : 'Last option data'
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 257,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "dim",
                                children: [
                                    "Snapshot ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtIST"])(active.at, true),
                                    " IST"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 258,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "dim",
                                children: active.marketOpen ? 'Timestamped provider-session prices; refreshed on the available cadence.' : 'Market closed; showing the provider-reported last close.'
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 259,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/options/OptionsClient.tsx",
                        lineNumber: 256,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid4 options-summary",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: active.marketOpen ? 'Underlying spot' : 'Last underlying spot'
                                    }, void 0, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 263,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "mono",
                                        children: price(active.spot)
                                    }, void 0, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 263,
                                        columnNumber: 112
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            active.symbol,
                                            " · ",
                                            active.expiry
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 263,
                                        columnNumber: 156
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 263,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "Total call open interest"
                                    }, void 0, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 264,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "mono",
                                        children: quantity(active.metrics.callOi)
                                    }, void 0, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 264,
                                        columnNumber: 72
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "All strikes for this expiry"
                                    }, void 0, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 264,
                                        columnNumber: 129
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 264,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "Total put open interest"
                                    }, void 0, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 265,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "mono",
                                        children: quantity(active.metrics.putOi)
                                    }, void 0, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 265,
                                        columnNumber: 71
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "All strikes for this expiry"
                                    }, void 0, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 265,
                                        columnNumber: 127
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 265,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "Put / call OI · max pain"
                                    }, void 0, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 266,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "mono",
                                        children: [
                                            active.metrics.pcr == null ? '—' : active.metrics.pcr.toFixed(2),
                                            " · ",
                                            price(active.metrics.maxPain)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 266,
                                        columnNumber: 72
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "ATM strike ",
                                            price(active.metrics.atmStrike)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 266,
                                        columnNumber: 196
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 266,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/options/OptionsClient.tsx",
                        lineNumber: 262,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "options-chain-heading",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: [
                                            active.symbol,
                                            " option chain"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 270,
                                        columnNumber: 16
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "dim",
                                        children: [
                                            active.expiry,
                                            " expiry · all available strikes"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 270,
                                        columnNumber: 53
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 270,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "options-strike-search",
                                children: [
                                    "Filter strike",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: "input",
                                        value: strikeFilter,
                                        inputMode: "decimal",
                                        onChange: (event)=>setStrikeFilter(event.target.value.replace(/[^\d.]/g, '')),
                                        placeholder: "Any strike"
                                    }, void 0, false, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 272,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 271,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/options/OptionsClient.tsx",
                        lineNumber: 269,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card options-table-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "options-chain-wrap",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                    className: "tbl options-chain-table",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            colSpan: 5,
                                                            className: "option-call-heading",
                                                            children: "CALLS"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 280,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            className: "option-strike-heading",
                                                            children: "STRIKE"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 280,
                                                            columnNumber: 75
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            colSpan: 5,
                                                            className: "option-put-heading",
                                                            children: "PUTS"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 280,
                                                            columnNumber: 124
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/options/OptionsClient.tsx",
                                                    lineNumber: 279,
                                                    columnNumber: 22
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: active.marketOpen ? 'LTP' : 'LAST CLOSE'
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "OI"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 68
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "OI CHANGE"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 79
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "IV"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 97
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "CHART"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 108
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "PRICE"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 122
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "IV"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 136
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "OI CHANGE"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 147
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "OI"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 165
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: active.marketOpen ? 'LTP' : 'LAST CLOSE'
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 176
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "CHART"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 282,
                                                            columnNumber: 227
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/options/OptionsClient.tsx",
                                                    lineNumber: 281,
                                                    columnNumber: 20
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                            lineNumber: 279,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                            children: visibleRows.map((row)=>{
                                                const atm = active.metrics.atmStrike === row.strike;
                                                const callChange = oiChange(row.call), putChange = oiChange(row.put);
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    className: atm ? 'option-atm-row' : '',
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "mono",
                                                            children: price(shownPremium(row.call, active.marketOpen))
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 288,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "mono",
                                                            children: quantity(row.call?.oi)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 289,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: `mono ${(callChange ?? 0) >= 0 ? 'bull' : 'bear'}`,
                                                            children: callChange == null ? '—' : quantity(callChange)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 290,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "mono",
                                                            children: iv(row.call?.iv)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 291,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(OptionChartButton, {
                                                                symbol: active.symbol,
                                                                expiry: active.expiry,
                                                                strike: row.strike,
                                                                right: "CE",
                                                                onClick: chooseChart,
                                                                active: selection?.strike === row.strike && selection.right === 'CE'
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                                lineNumber: 292,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 292,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "mono option-strike-cell",
                                                            children: [
                                                                price(row.strike),
                                                                atm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "option-atm-badge",
                                                                    children: "ATM"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/options/OptionsClient.tsx",
                                                                    lineNumber: 293,
                                                                    columnNumber: 86
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 293,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "mono",
                                                            children: iv(row.put?.iv)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 294,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: `mono ${(putChange ?? 0) >= 0 ? 'bull' : 'bear'}`,
                                                            children: putChange == null ? '—' : quantity(putChange)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 295,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "mono",
                                                            children: quantity(row.put?.oi)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 296,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "mono",
                                                            children: price(shownPremium(row.put, active.marketOpen))
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 297,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(OptionChartButton, {
                                                                symbol: active.symbol,
                                                                expiry: active.expiry,
                                                                strike: row.strike,
                                                                right: "PE",
                                                                onClick: chooseChart,
                                                                active: selection?.strike === row.strike && selection.right === 'PE'
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                                lineNumber: 298,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                                            lineNumber: 298,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, row.strike, true, {
                                                    fileName: "[project]/app/options/OptionsClient.tsx",
                                                    lineNumber: 287,
                                                    columnNumber: 24
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/app/options/OptionsClient.tsx",
                                            lineNumber: 284,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/options/OptionsClient.tsx",
                                    lineNumber: 278,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 277,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "options-chain-mobile",
                                children: visibleRows.map((row)=>{
                                    const atm = active.metrics.atmStrike === row.strike;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: `option-mobile-row${atm ? ' atm' : ''}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "option-mobile-strike",
                                                children: [
                                                    price(row.strike),
                                                    atm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "option-atm-badge",
                                                        children: "ATM"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 82
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                lineNumber: 307,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "option-mobile-sides",
                                                children: [
                                                    'CE',
                                                    'PE'
                                                ].map((right)=>{
                                                    const side = right === 'CE' ? row.call : row.put;
                                                    const change = oiChange(side);
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                                        className: `option-mobile-side ${right === 'CE' ? 'call' : 'put'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "option-mobile-side-title",
                                                                children: right === 'CE' ? 'CALL' : 'PUT'
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                                lineNumber: 313,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "option-mobile-premium",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: active.marketOpen ? 'LTP' : 'LAST CLOSE'
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                                                        lineNumber: 314,
                                                                        columnNumber: 62
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                        className: "mono",
                                                                        children: price(shownPremium(side, active.marketOpen))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                                                        lineNumber: 314,
                                                                        columnNumber: 117
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                                lineNumber: 314,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                children: [
                                                                    "OI ",
                                                                    quantity(side?.oi)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                                lineNumber: 315,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                children: [
                                                                    "OI Δ ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: (change ?? 0) >= 0 ? 'bull' : 'bear',
                                                                        children: change == null ? '—' : quantity(change)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                                                        lineNumber: 316,
                                                                        columnNumber: 35
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                                lineNumber: 316,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                children: [
                                                                    "IV ",
                                                                    iv(side?.iv)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                                lineNumber: 317,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(OptionChartButton, {
                                                                symbol: active.symbol,
                                                                expiry: active.expiry,
                                                                strike: row.strike,
                                                                right: right,
                                                                onClick: chooseChart,
                                                                active: selection?.strike === row.strike && selection.right === right
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                                lineNumber: 318,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, right, true, {
                                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                                        lineNumber: 312,
                                                        columnNumber: 28
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                lineNumber: 308,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, row.strike, true, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 306,
                                        columnNumber: 22
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 303,
                                columnNumber: 11
                            }, this),
                            !visibleRows.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "muted options-empty",
                                children: "No strikes match this filter."
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 325,
                                columnNumber: 35
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/options/OptionsClient.tsx",
                        lineNumber: 276,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "card options-chart-card",
                        id: "selected-option-chart",
                        ref: chartRef,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "options-chart-head",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                children: selection ? `${active.symbol} ${active.expiry} ${selection.strike} ${selection.right}` : 'Option contract chart'
                                            }, void 0, false, {
                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                lineNumber: 331,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "dim",
                                                children: selection ? `Premium history · ${chartTf.toUpperCase()}` : 'Choose Chart on any call or put to load its premium history.'
                                            }, void 0, false, {
                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                lineNumber: 332,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 330,
                                        columnNumber: 13
                                    }, this),
                                    selection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "options-chart-timeframe",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: "TIMEFRAME"
                                            }, void 0, false, {
                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                lineNumber: 334,
                                                columnNumber: 68
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TfSwitch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                value: chartTf,
                                                onChange: setChartTf
                                            }, void 0, false, {
                                                fileName: "[project]/app/options/OptionsClient.tsx",
                                                lineNumber: 334,
                                                columnNumber: 92
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/options/OptionsClient.tsx",
                                        lineNumber: 334,
                                        columnNumber: 27
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 329,
                                columnNumber: 11
                            }, this),
                            chartError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "notice err",
                                role: "alert",
                                children: chartError
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 336,
                                columnNumber: 26
                            }, this),
                            chartLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "skeleton options-chart-skeleton"
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 337,
                                columnNumber: 27
                            }, this) : optionChart && chartCandles.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CandleChart$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                candles: chartCandles,
                                a: null,
                                showFvg: false,
                                showEma: false,
                                showPlan: false,
                                daily: chartTf === '1d',
                                height: 360,
                                initialCount: 100,
                                rangeKey: `${symbol}:${selectedExpiry}:${selection?.strike}:${selection?.right}:${chartTf}`
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 338,
                                columnNumber: 52
                            }, this) : !selection ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "options-chart-placeholder",
                                children: "Select any strike's CE or PE chart to view the contract independently."
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 340,
                                columnNumber: 30
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "options-chart-placeholder",
                                children: "Option premium history is not available for this contract yet."
                            }, void 0, false, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 341,
                                columnNumber: 19
                            }, this),
                            optionChart && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "dim options-chart-time",
                                children: [
                                    "Historical series checked ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fmtIST"])(optionChart.at, true),
                                    " IST",
                                    selectedSide ? ` · current ${active.marketOpen ? 'LTP' : 'last close'} ${price(shownPremium(selectedSide, active.marketOpen))}` : ''
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/options/OptionsClient.tsx",
                                lineNumber: 342,
                                columnNumber: 27
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/options/OptionsClient.tsx",
                        lineNumber: 328,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "dim options-disclaimer",
                        children: "Chain quotes, open interest and Greeks are provider data and can be delayed or unavailable. Charts load on demand for the selected contract to keep data requests bounded. This is market information, not investment advice."
                    }, void 0, false, {
                        fileName: "[project]/app/options/OptionsClient.tsx",
                        lineNumber: 345,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/options/OptionsClient.tsx",
                lineNumber: 255,
                columnNumber: 18
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/options/OptionsClient.tsx",
        lineNumber: 218,
        columnNumber: 5
    }, this);
}
}),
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

//# sourceMappingURL=_0zng_2kx3y7-q._.js.map