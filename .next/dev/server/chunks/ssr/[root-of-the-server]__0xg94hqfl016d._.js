module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[project]/app/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveSetup$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LiveSetup.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$MarketGlobe$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/MarketGlobe.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$TiltCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/TiltCard.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Icon.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$home$2f$HomeLive$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/home/HomeLive.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScanSeed$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ScanSeed.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ScrollReveal.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$StockSearch$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/StockSearch.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$snapshot$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/snapshot.ts [app-rsc] (ecmascript)");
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
const products = [
    {
        title: 'Liquidity Board',
        href: '/board',
        description: 'Ranked setups across NSE F&O.'
    },
    {
        title: 'Watchlist',
        href: '/watchlist',
        description: 'Keep your key stocks in view.'
    },
    {
        title: 'Order Block Charts',
        href: '/chart',
        description: 'Explore market structure in 6 timeframes.'
    },
    {
        title: 'Trade Plans',
        href: '/plans',
        description: 'Clear entries, stops and targets.'
    },
    {
        title: 'Market X-Ray',
        href: '/xray',
        description: 'Scan the full F&O universe.'
    },
    {
        title: 'Option Chain',
        href: '/options',
        description: 'All strikes and expiries with contract charts.'
    }
];
const pipeline = [
    [
        'Scan',
        'Every NSE stock with an active futures contract is analyzed using recent candles and quotes; futures open interest is retrieved for the strongest candidates.'
    ],
    [
        'Detect',
        'Market structure (BOS / CHoCH), order blocks, fair value gaps, liquidity pools and liquidity sweeps, without look-ahead bias.'
    ],
    [
        'Score',
        'A walk-forward logistic model can estimate the chance that the nearest order block holds to +1R. Until fitted, Stoclio uses prior weights that are not calibrated probabilities.'
    ],
    [
        'Confirm',
        'Futures open-interest build-up, higher-timeframe trend, NIFTY / BANK NIFTY market regime, India VIX and options open-interest walls adjust the score.'
    ],
    [
        'Plan & rank',
        'Each valid setup receives an entry, stop loss and TP1–TP3. Setups with the highest scores and greatest proximity to entry rank first.'
    ]
];
const modules = [
    [
        '01',
        'Backtested score',
        'Walk-forward backtest net of 0.06% costs per side. Calibration status is shown on every page.'
    ],
    [
        '02',
        'Futures open-interest build-up',
        'Long build-up, short build-up, short covering or long unwinding compared with the previous session.'
    ],
    [
        '03',
        'Higher-timeframe agreement',
        'Lower-timeframe blocks are weighted by the higher-timeframe trend, with a bonus when zones overlap.'
    ],
    [
        '04',
        'Index and VIX regime',
        'Each stock is matched to NIFTY or BANK NIFTY by correlation; VIX spikes, F&O bans and upcoming results are flagged.'
    ],
    [
        '05',
        'Options open-interest walls',
        'Highest call and put open-interest strikes, put-call ratio and max pain are shown on charts and considered as targets.'
    ]
];
const faq = [
    [
        'Which stocks does Stoclio cover?',
        'NSE equities with an active stock-futures contract. The list refreshes automatically from the exchange instrument list to include additions and remove expired or inactive contracts.'
    ],
    [
        'How frequently is market data updated?',
        'During market hours (09:15–15:30 IST), live prices stream for active F&O stocks, with quote polling as a fallback. Full-universe intraday scans refresh about every three minutes; daily scans refresh about every five minutes. Chart snapshots refresh about once per minute, and daily charts about every five minutes. These are cache targets, not guarantees; cold scans depend on provider response and quota. Check the data-status badge for actual freshness. Outside market hours, the latest available session is shown.'
    ],
    [
        'How are entry, stop loss and TP1–TP3 set?',
        'Entry is set at the order-block edge, with the stop 0.2 ATR beyond the block. TP1, TP2 and TP3 are set at a minimum of 1R, 2R and 3R, respectively, and may align with nearby liquidity, swing levels or options open-interest walls. The plan allocates 50% at TP1, 30% at TP2 and 20% at TP3, moving the stop to entry after TP1. Plans are not shown for range-bound stocks.'
    ],
    [
        'What does the score mean?',
        'The score ranks setups using the model output, market context and distance to the order block. Prior weights are used until a model is fitted, and neither prior nor fitted outputs guarantee calibrated probabilities or future performance.'
    ],
    [
        'Which timeframes are supported?',
        '5-minute, 15-minute, 30-minute, 1-hour, 4-hour and daily. Each timeframe is evaluated against higher timeframes before setups are ranked.'
    ],
    [
        'Do I need an account?',
        'No. Stoclio is free to use and does not require an account or login. It does not use tracking cookies.'
    ],
    [
        'Does Stoclio provide investment advice?',
        'No. Stoclio is an analytics platform, not a SEBI-registered investment adviser. Its levels and scores are algorithmic and may be delayed, incomplete or unverified. Trading derivatives involves a substantial risk of loss.'
    ]
];
async function Home() {
    const [scan, top] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$snapshot$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["initialScan"])('15m'),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$snapshot$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["initialTop"])()
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScanSeed$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        data: scan,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hero-3d",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "floor"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 52,
                                columnNumber: 53
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "orb o1"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 52,
                                columnNumber: 78
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "orb o2"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 52,
                                columnNumber: 104
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "container hero",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hero-copy",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hero-eyebrow",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "live-dot"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 55,
                                                columnNumber: 44
                                            }, this),
                                            " NSE F&O ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 55,
                                                columnNumber: 86
                                            }, this),
                                            " MARKET INTELLIGENCE"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 55,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "hero-title",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Understand"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 57,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "hero-title-highlight",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "hl-box",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "grad",
                                                        children: "the market"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 58,
                                                        columnNumber: 79
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 58,
                                                    columnNumber: 54
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 58,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "before you act."
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 59,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 56,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "lead",
                                        children: "Explore NSE F&O stocks with market structure, liquidity, derivatives context and transparent analytical plans—then verify every result with the methodology and live-data status."
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 61,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "hero-symbol-search",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "hero-symbol-search-label",
                                                children: "Analyze a symbol"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 63,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$StockSearch$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                className: "hero-stock-search",
                                                placeholder: "Search symbol or company…",
                                                label: "Analyze an NSE F&O stock"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 64,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 62,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "cta-row",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/board",
                                                className: "btn btn-primary",
                                                children: [
                                                    "View market leaders ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                        name: "arrow-up-right"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 67,
                                                        columnNumber: 83
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 67,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "/methodology",
                                                className: "btn",
                                                children: [
                                                    "Why these results? ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                        name: "arrow-right"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 68,
                                                        columnNumber: 73
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 68,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 66,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "hero-footnote",
                                        children: [
                                            "Search a stock ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 70,
                                                columnNumber: 57
                                            }, this),
                                            " Review the evidence ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 70,
                                                columnNumber: 83
                                            }, this),
                                            " Check the risk"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 70,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 54,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$TiltCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                max: 4,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "card glass hero-card",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hero-card-head",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "pill neutp",
                                                    children: "MARKET SCANNER"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 75,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "hero-card-title",
                                                            children: "Leading setup"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 76,
                                                            columnNumber: 22
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "muted",
                                                            children: "Ranked from the latest available scan."
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 76,
                                                            columnNumber: 74
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 76,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 74,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveSetup$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            initial: top
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 78,
                                            columnNumber: 15
                                        }, this),
                                        top?.row?.symbol && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hero-setup-actions",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                    href: `/chart/${encodeURIComponent(top.row.symbol)}?tf=15m`,
                                                    children: "Analyze symbol"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 80,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/plans",
                                                    children: "View plan"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 81,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/methodology",
                                                    children: "Why ranked?"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 82,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 79,
                                            columnNumber: 36
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 73,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "container",
                        style: {
                            position: 'relative',
                            zIndex: 1,
                            paddingBottom: 20
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$home$2f$HomeLive$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LivePulse"], {}, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 87,
                            columnNumber: 99
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                className: "container section",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pill center-pill",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "live-dot"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 91,
                                columnNumber: 44
                            }, this),
                            " Market leaders · selected timeframe"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Highest-ranked ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grad",
                                children: "NSE setups"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 92,
                                columnNumber: 28
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sub",
                        children: "Ranked by quantitative score and proximity to the order block. Select any security to open its detailed analysis."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 93,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$home$2f$HomeLive$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LiveLeaders"], {}, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            textAlign: 'center',
                            marginTop: 24
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/board",
                            className: "btn",
                            children: [
                                "See the full Liquidity Board ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    name: "arrow-right"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 95,
                                    columnNumber: 126
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 95,
                            columnNumber: 61
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                className: "container section",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pill center-pill",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "live-dot"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 99,
                                columnNumber: 44
                            }, this),
                            " NSE market globe · live scan"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "One market globe. ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grad",
                                children: "The available scan."
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 100,
                                columnNumber: 31
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 100,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sub",
                        children: "Each point represents a stock included in the available NSE F&O scan. Latitude tracks directional score, color shows bias, and point size reflects setup strength. Rotate, filter by direction and timeframe, or open a chart; missing or stale data is not represented as confirmation."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card glass market-globe-card",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$MarketGlobe$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 102,
                            columnNumber: 55
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 98,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                className: "container section",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pill center-pill",
                        children: "How it works"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Every active F&O stock. ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grad",
                                children: "One consistent analysis."
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 107,
                                columnNumber: 41
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sub",
                        children: "Five steps run on every scan, using the same rules you can read on the methodology page."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                        className: "pipeline",
                        children: pipeline.map(([t, d], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "card glass",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "step",
                                        children: String(i + 1).padStart(2, '0')
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 111,
                                        columnNumber: 48
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: t
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 111,
                                        columnNumber: 110
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: d
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 111,
                                        columnNumber: 122
                                    }, this)
                                ]
                            }, t, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 111,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                className: "container section",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pill center-pill",
                        children: "Why Stoclio"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Built for ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grad",
                                children: "NSE market analysis"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 118,
                                columnNumber: 23
                            }, this),
                            ", not generic market noise."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sub",
                        children: "Stoclio brings structure, liquidity and context into one review workflow—while keeping model and data limitations visible."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 119,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "why-grid",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: "card why-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "01"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 121,
                                        columnNumber: 46
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "One consistent review workflow"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 121,
                                        columnNumber: 61
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Move from universe scan to symbol chart, active levels and trade-plan review without switching analytical frameworks."
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 121,
                                        columnNumber: 100
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 121,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: "card why-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "02"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 122,
                                        columnNumber: 46
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Context, not just a signal"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 122,
                                        columnNumber: 61
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Market structure is reviewed alongside higher timeframes, open-interest build-up, options walls, index regime and availability status."
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 122,
                                        columnNumber: 96
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 122,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: "card why-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "03"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 123,
                                        columnNumber: 46
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Transparent by design"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 123,
                                        columnNumber: 61
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Scores, fitted/prior model states and fixed context adjustments are separated and explainable instead of presented as certainty."
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 123,
                                        columnNumber: 91
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 123,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: "card why-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "04"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 124,
                                        columnNumber: 46
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Built for India’s active F&O universe"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 124,
                                        columnNumber: 61
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Timeframes, NSE sessions, derivatives context and contract terminology are designed around Indian stock-futures and options data."
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 124,
                                        columnNumber: 111
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: "card why-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "05"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 125,
                                        columnNumber: 46
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Fast access, no account gate"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 125,
                                        columnNumber: 61
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Explore public market analytics, methodology and symbol workflows without an account or subscription wall."
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 125,
                                        columnNumber: 98
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 125,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: "card why-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "06"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 126,
                                        columnNumber: 46
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Evidence before conviction"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 126,
                                        columnNumber: 61
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Forming, confirmed, unavailable and stale states help users distinguish a live idea from a complete and actionable review."
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 126,
                                        columnNumber: 96
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 126,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 116,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                className: "container section product-section",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Explore ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grad",
                                children: "Stoclio"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 131,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "product-grid",
                        children: products.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: f.href,
                                className: "card glass product-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "product-card-icon",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow-up-right"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 135,
                                            columnNumber: 51
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 135,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: f.title
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 136,
                                                columnNumber: 20
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: f.description
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 136,
                                                columnNumber: 38
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 136,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, f.title, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 134,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                className: "container section",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pill center-pill",
                        children: "Market analysis engine"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Five layers of ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grad",
                                children: "confirmation"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 144,
                                columnNumber: 28
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sub",
                        children: "Order blocks are evaluated alongside complementary market, volatility and derivatives data."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 145,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid3",
                        children: [
                            modules.map(([n, t, d])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$TiltCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "card mod glass",
                                        style: {
                                            height: '100%'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "num",
                                                children: n
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 148,
                                                columnNumber: 90
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: t
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 148,
                                                columnNumber: 122
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: d
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 148,
                                                columnNumber: 134
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 148,
                                        columnNumber: 31
                                    }, this)
                                }, n, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 148,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "/methodology",
                                className: "card mod glass mod-link",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "num",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            name: "arrow-right"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 151,
                                            columnNumber: 35
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 151,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "grad",
                                        children: "Read the full methodology"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 151,
                                        columnNumber: 69
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Review the rules, model weights and known limitations."
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 151,
                                        columnNumber: 120
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 150,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                className: "container section",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Stoclio ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grad",
                                children: "capabilities"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 157,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sub",
                        children: "Review available platform workflows without implying that Stoclio prevents losses or guarantees outcomes."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 158,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "homepage-capabilities",
                        children: [
                            'Market structure and liquidity in one review',
                            'Supported charts and analytical plans',
                            'Ranked scans with visible limitations',
                            'Methodology and data-status explanations'
                        ].map((text)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "v",
                                        children: "✓"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 161,
                                        columnNumber: 46
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: text
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 161,
                                        columnNumber: 74
                                    }, this)
                                ]
                            }, text, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 161,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 159,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 156,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                className: "container section",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Questions, ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grad",
                                children: "answered"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 167,
                                columnNumber: 24
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "faq",
                        children: faq.map(([q, a])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                className: "card glass",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                        children: [
                                            q,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                children: "+"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 170,
                                                columnNumber: 65
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 170,
                                        columnNumber: 53
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: a
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 170,
                                        columnNumber: 108
                                    }, this)
                                ]
                            }, q, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 170,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 166,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                className: "container section",
                style: {
                    textAlign: 'center'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Review the highest-ranked ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grad",
                                children: "NSE setups"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 176,
                                columnNumber: 39
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 176,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sub",
                        children: "NSE market data, documented methodology and no registration requirement."
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 177,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: "/board",
                        className: "btn btn-primary",
                        children: [
                            "Open Liquidity Board ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                name: "arrow-right"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 178,
                                columnNumber: 78
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 178,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 175,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/components/Icon.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
;
const paths = {
    'arrow-right': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 12h14"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 6,
                columnNumber: 20
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m12 5 7 7-7 7"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 6,
                columnNumber: 41
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 6,
        columnNumber: 18
    }, ("TURBOPACK compile-time value", void 0)),
    'arrow-up-right': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M7 17 17 7"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 7,
                columnNumber: 23
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 7h9v9"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 7,
                columnNumber: 46
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 7,
        columnNumber: 21
    }, ("TURBOPACK compile-time value", void 0)),
    'trend-up': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m3 17 6-6 4 4 8-8"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 8,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M15 7h6v6"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 8,
                columnNumber: 47
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 8,
        columnNumber: 15
    }, ("TURBOPACK compile-time value", void 0)),
    'trend-down': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m3 7 6 6 4-4 8 8"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 9,
                columnNumber: 19
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M15 17h6v-6"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 9,
                columnNumber: 48
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 9,
        columnNumber: 17
    }, ("TURBOPACK compile-time value", void 0)),
    'sort-up': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
        d: "m6 15 6-6 6 6"
    }, void 0, false, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 10,
        columnNumber: 14
    }, ("TURBOPACK compile-time value", void 0)),
    'sort-down': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
        d: "m6 9 6 6 6-6"
    }, void 0, false, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 11,
        columnNumber: 16
    }, ("TURBOPACK compile-time value", void 0)),
    refresh: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M20 7v5h-5"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 12,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M19 12a7 7 0 0 0-12-5L4 10"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 12,
                columnNumber: 37
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 17v-5h5"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 12,
                columnNumber: 76
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 12a7 7 0 0 0 12 5l3-3"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 12,
                columnNumber: 99
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 12,
        columnNumber: 12
    }, ("TURBOPACK compile-time value", void 0)),
    send: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m22 2-7 20-4-9-9-4Z"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 13,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M22 2 11 13"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 13,
                columnNumber: 43
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 13,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0))
};
function Icon({ name, size = 16, className = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: `icon${className ? ` ${className}` : ''}`,
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        focusable: "false",
        children: paths[name]
    }, void 0, false, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/LiveSetup.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/LiveSetup.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/LiveSetup.tsx", "default");
}),
"[project]/components/LiveSetup.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveSetup$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/LiveSetup.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveSetup$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/ScanSeed.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/ScanSeed.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/ScanSeed.tsx", "default");
}),
"[project]/components/ScanSeed.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScanSeed$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/ScanSeed.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScanSeed$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/ScrollReveal.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/ScrollReveal.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/ScrollReveal.tsx", "default");
}),
"[project]/components/ScrollReveal.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/ScrollReveal.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScrollReveal$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/StockSearch.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/StockSearch.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/StockSearch.tsx", "default");
}),
"[project]/components/StockSearch.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$StockSearch$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/StockSearch.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$StockSearch$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/home/HomeLive.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LiveLeaders",
    ()=>LiveLeaders,
    "LivePulse",
    ()=>LivePulse
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const LiveLeaders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call LiveLeaders() from the server but LiveLeaders is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/home/HomeLive.tsx", "LiveLeaders");
const LivePulse = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call LivePulse() from the server but LivePulse is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/home/HomeLive.tsx", "LivePulse");
}),
"[project]/components/home/HomeLive.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$home$2f$HomeLive$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/home/HomeLive.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$home$2f$HomeLive$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/three/MarketGlobe.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/three/MarketGlobe.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/three/MarketGlobe.tsx", "default");
}),
"[project]/components/three/MarketGlobe.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$MarketGlobe$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/three/MarketGlobe.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$MarketGlobe$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/three/TiltCard.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/three/TiltCard.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/three/TiltCard.tsx", "default");
}),
"[project]/components/three/TiltCard.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$TiltCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/three/TiltCard.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$TiltCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/lib/async.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "settleWithin",
    ()=>settleWithin
]);
async function settleWithin(promise, timeoutMs) {
    let timer;
    const timeout = new Promise((resolve)=>{
        timer = setTimeout(()=>resolve({
                status: 'timeout'
            }), timeoutMs);
    });
    const settled = promise.then((value)=>({
            status: 'fulfilled',
            value
        }), (error)=>({
            status: 'rejected',
            error
        }));
    const result = await Promise.race([
        settled,
        timeout
    ]);
    if (timer) clearTimeout(timer);
    return result;
}
}),
"[project]/lib/backtest.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BT_HISTORY",
    ()=>BT_HISTORY,
    "HTF_MAP",
    ()=>HTF_MAP,
    "HTF_WEIGHTS",
    ()=>HTF_WEIGHTS,
    "htfTrendSeries",
    ()=>htfTrendSeries,
    "isDailyPlanTimeExit",
    ()=>isDailyPlanTimeExit,
    "isPlanEntryValid",
    ()=>isPlanEntryValid,
    "isSignal",
    ()=>isSignal,
    "isZoneAvailableAtTouch",
    ()=>isZoneAvailableAtTouch,
    "runBacktest",
    ()=>runBacktest,
    "summarize",
    ()=>summarize
]);
/**
 * Walk-forward, no-look-ahead order-block backtester.
 * For every order block: wait until it becomes available (2 bars after the break), then take the FIRST retest.
 * Features are measured on the bar BEFORE the touch; entry is a limit at the zone edge (or the open if price gaps through).
 * Entry expiry follows live-plan validity; invalidated zones are not entered. Stop = far edge ∓ 0.2 ATR.
 * Intraday exits square off at 15:15; daily trades exit at invalidation, stop, all targets, or after 10 sessions if TP1 was not reached.
 * Trade P&L uses the 50% / 30% / 20% R-multiple ladder (targets are not snapped to live structure or OI levels).
 * Conservative: if stop and target fall inside the same bar, the stop is assumed hit first.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/smc.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/model.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/indicators.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/fit.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const IST = 19800000; // UTC offset for IST
const dayBucket = (t)=>Math.floor((t + IST) / 86400000);
const barCloseMinute = (t, tf)=>{
    const close = new Date(t + IST + __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TIMEFRAME_DURATION_MS"][tf]);
    return close.getUTCHours() * 60 + close.getUTCMinutes();
};
function isPlanEntryValid(tf, availableT, touchT, sessionsElapsed) {
    if (tf === '1d') return sessionsElapsed <= 3;
    const sameSession = dayBucket(availableT) === dayBucket(touchT);
    return sameSession && barCloseMinute(touchT, tf) <= 915;
}
function isDailyPlanTimeExit(sessionsHeld, tp1Reached) {
    return !tp1Reached && sessionsHeld >= 10;
}
function isZoneAvailableAtTouch(invalidatedAt, touchT) {
    return invalidatedAt == null || touchT <= invalidatedAt;
}
const HTF_MAP = {
    '5m': [
        {
            tf: '15m',
            bucket: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["intradayBucket"])(900000)
        },
        {
            tf: '1h',
            bucket: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["intradayBucket"])(3600000)
        }
    ],
    '15m': [
        {
            tf: '1h',
            bucket: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["intradayBucket"])(3600000)
        },
        {
            tf: '1d',
            bucket: dayBucket
        }
    ],
    '30m': [
        {
            tf: '1h',
            bucket: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["intradayBucket"])(3600000)
        },
        {
            tf: '1d',
            bucket: dayBucket
        }
    ],
    '1h': [
        {
            tf: '1d',
            bucket: dayBucket
        },
        {
            tf: '1w',
            bucket: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["weekBucket"]
        }
    ],
    '4h': [
        {
            tf: '1d',
            bucket: dayBucket
        },
        {
            tf: '1w',
            bucket: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["weekBucket"]
        }
    ],
    '1d': [
        {
            tf: '1w',
            bucket: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["weekBucket"]
        }
    ]
};
const HTF_WEIGHTS = (n)=>n === 1 ? [
        1
    ] : [
        0.6,
        0.4
    ];
function htfTrendSeries(c, tf) {
    const frames = HTF_MAP[tf], wts = HTF_WEIGHTS(frames.length);
    const out = new Array(c.length).fill(0);
    frames.forEach((f, fi)=>{
        const hc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resample"])(c, f.bucket);
        if (hc.length < 55) return;
        const hs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["buildSeries"])(hc);
        const keys = hc.map((x)=>f.bucket(x.t));
        let h = -1;
        for(let i = 0; i < c.length; i++){
            const b = f.bucket(c[i].t);
            while(h + 1 < keys.length && keys[h + 1] < b)h++;
            if (h >= 50) out[i] += wts[fi] * (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["htfTrendAt"])(hs, h);
        }
    });
    return out;
}
function runBacktest(c, tf, opts = {}) {
    const n = c.length;
    if (n < 120) return [];
    const intraday = tf !== '1d';
    const costPct = opts.costPct ?? 0.0006;
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["buildSeries"])(c), d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["detect"])(c, s);
    const htf = htfTrendSeries(c, tf);
    const { H, L, O, C, A } = s;
    const sessionAt = new Array(n);
    let session = -1, prevDay = -1;
    for(let i = 0; i < n; i++){
        const day = dayBucket(c[i].t);
        if (day !== prevDay) {
            session++;
            prevDay = day;
        }
        sessionAt[i] = session;
    }
    const trades = [];
    d.zones.forEach((z, zi)=>{
        const a = d.zoneIdx[zi].avail;
        if (a < 60) return;
        const bull = z.side === 'bull', sg = bull ? 1 : -1;
        let j = -1;
        for(let m = a + 1; m < n; m++){
            if (!isPlanEntryValid(tf, c[a].t, c[m].t, sessionAt[m] - sessionAt[a])) break;
            if (!isZoneAvailableAtTouch(z.endT, c[m].t)) break;
            if (bull ? L[m] <= z.top : H[m] >= z.bottom) {
                j = m;
                break;
            }
        }
        if (j < 0) return;
        const i = j - 1;
        const fill = bull ? Math.min(O[j], z.top) : Math.max(O[j], z.bottom);
        const sl = bull ? z.bottom - 0.2 * A[i] : z.top + 0.2 * A[i];
        const risk = (fill - sl) * sg;
        if (risk <= 0.05 * A[i]) return; // gapped beyond stop / degenerate
        const fv = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["zoneFeatures"])(z, a, i, s, d, intraday, htf[i] * sg);
        // R-multiple ladder follows live exit sizing; targets are not snapped to live structure/OI levels.
        const tpR = [
            1,
            2,
            3
        ], size = [
            0.5,
            0.3,
            0.2
        ];
        let filled = 0, stopR = -1, pnl = 0, done = false, mfe = 0, mae = 0, bars = 0, exitIdx = j;
        const remaining = ()=>1 - size.slice(0, filled).reduce((x, y)=>x + y, 0);
        const closeRemaining = (idx)=>{
            pnl += (C[idx] - fill) * sg / risk * remaining();
            done = true;
            exitIdx = idx;
        };
        const invalidatedAtClose = (idx)=>bull ? C[idx] < z.bottom : C[idx] > z.top;
        const squareOffAtClose = (idx)=>intraday && dayBucket(c[idx].t) === dayBucket(c[j].t) && barCloseMinute(c[idx].t, tf) >= 915;
        // The fill bar is treated conservatively: check the original stop, but do not credit targets.
        if (bull ? L[j] <= sl : H[j] >= sl) {
            pnl = -1;
            mae = 1;
            done = true;
        } else if (invalidatedAtClose(j) || squareOffAtClose(j)) closeRemaining(j);
        for(let m = j + 1; !done && m < n; m++){
            bars = m - j;
            const toR = (p)=>(p - fill) * sg / risk;
            const lowR = toR(bull ? L[m] : H[m]), highR = toR(bull ? H[m] : L[m]);
            mfe = Math.max(mfe, highR);
            mae = Math.max(mae, -Math.min(0, lowR));
            // conservative: the current stop is assumed to be hit before any target inside the same bar
            if (lowR <= stopR) {
                const exitR = Math.min(stopR, toR(O[m]) < stopR ? toR(O[m]) : stopR); // gap through stop fills at the open
                pnl += exitR * remaining();
                mae = Math.max(mae, -Math.min(0, exitR));
                done = true;
                exitIdx = m;
                break;
            }
            while(filled < 3 && highR >= tpR[filled]){
                pnl += size[filled] * tpR[filled];
                stopR = filled === 0 ? 0 : tpR[filled - 1];
                filled++;
                if (filled < 3 && lowR <= stopR) {
                    const exitR = Math.min(stopR, toR(O[m]) < stopR ? toR(O[m]) : stopR);
                    pnl += exitR * remaining();
                    done = true;
                    exitIdx = m;
                    break;
                }
            }
            if (done) break;
            if (filled === 3) {
                done = true;
                exitIdx = m;
                break;
            }
            if (invalidatedAtClose(m) || squareOffAtClose(m) || tf === '1d' && isDailyPlanTimeExit(sessionAt[m] - sessionAt[j], filled > 0)) {
                closeRemaining(m);
                break;
            }
        }
        if (!done) closeRemaining(n - 1);
        bars = exitIdx - j;
        const costR = costPct * 2 * fill / risk;
        trades.push({
            t: c[j].t,
            exitT: c[exitIdx].t,
            side: z.side,
            entry: fill,
            sl,
            risk,
            p: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["predict"])(tf, fv),
            hit1R: filled >= 1,
            hit2R: filled >= 2,
            hit3R: filled >= 3,
            r2: pnl - costR,
            mfeR: mfe,
            maeR: mae,
            bars,
            features: fv
        });
    });
    return trades.sort((x, y)=>x.t - y.t);
}
const isSignal = (t)=>t.features[0] >= 0.2 && t.features[1] >= 0.18;
function summarize(trades, costPct = 0.0006) {
    const n = trades.length;
    if (!n) return {
        trades: 0,
        hitRate1R: 0,
        hitRate2R: 0,
        hitRate3R: 0,
        winRate2R: 0,
        expectancy2R: 0,
        profitFactor: 0,
        avgMfeR: 0,
        avgMaeR: 0,
        maxDrawdownR: 0,
        avgBars: 0,
        costR: 0,
        brier: null,
        reliability: []
    };
    const r = trades.map((t)=>t.r2);
    const gp = r.filter((x)=>x > 0).reduce((a, b)=>a + b, 0), gl = -r.filter((x)=>x < 0).reduce((a, b)=>a + b, 0);
    let eq = 0, peak = 0, dd = 0;
    for (const x of r){
        eq += x;
        peak = Math.max(peak, eq);
        dd = Math.max(dd, peak - eq);
    }
    const p = trades.map((t)=>t.p), y = trades.map((t)=>t.hit1R ? 1 : 0);
    return {
        trades: n,
        hitRate1R: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(y),
        hitRate2R: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(trades.map((t)=>t.hit2R ? 1 : 0)),
        hitRate3R: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(trades.map((t)=>t.hit3R ? 1 : 0)),
        winRate2R: r.filter((x)=>x > 0).length / n,
        expectancy2R: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(r),
        profitFactor: gl ? gp / gl : gp ? 99 : 0,
        avgMfeR: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(trades.map((t)=>t.mfeR)),
        avgMaeR: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(trades.map((t)=>t.maeR)),
        maxDrawdownR: dd,
        avgBars: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(trades.map((t)=>t.bars)),
        costR: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(trades.map((t)=>costPct * 2 * t.entry / t.risk)),
        brier: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["brier"])(p, y),
        reliability: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["reliability"])(p, y)
    };
}
const BT_HISTORY = {
    '5m': {
        unit: 'minutes',
        interval: 5,
        days: 90
    },
    '15m': {
        unit: 'minutes',
        interval: 15,
        days: 180
    },
    '30m': {
        unit: 'minutes',
        interval: 30,
        days: 365
    },
    '1h': {
        unit: 'hours',
        interval: 1,
        days: 365
    },
    '4h': {
        unit: 'hours',
        interval: 4,
        days: 1200
    },
    '1d': {
        unit: 'days',
        interval: 1,
        days: 3650
    }
};
}),
"[project]/lib/cache.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Tiny in-memory TTL cache with in-flight de-duplication and stale fallback. */ __turbopack_context__.s([
    "memo",
    ()=>memo,
    "peek",
    ()=>peek,
    "sweepCache",
    ()=>sweepCache
]);
const store = new Map();
const inflight = new Map();
async function memo(key, ttlMs, fn, opts = {
    staleOnError: true
}) {
    const e = store.get(key);
    if (e && Date.now() - e.at < ttlMs) return e.v;
    let p = inflight.get(key);
    if (!p) {
        p = fn().then((v)=>{
            store.set(key, {
                v,
                at: Date.now()
            });
            return v;
        }).finally(()=>inflight.delete(key));
        inflight.set(key, p);
    }
    try {
        return await p;
    } catch (err) {
        if (e && opts.staleOnError !== false) return e.v;
        throw err;
    }
}
function peek(key) {
    return store.get(key)?.v;
}
function sweepCache(maxEntries = 5000) {
    if (store.size <= maxEntries) return;
    const arr = Array.from(store.entries()).sort((a, b)=>a[1].at - b[1].at);
    for(let i = 0; i < arr.length - maxEntries; i++)store.delete(arr[i][0]);
}
}),
"[project]/lib/context.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Analytical context modules layered on top of the model output.
 * Each module contributes a log-odds adjustment (documented on /methodology). Final score = σ(logit(p) + Σ adjustments).
 */ __turbopack_context__.s([
    "ADJ",
    ()=>ADJ,
    "applyContext",
    ()=>applyContext,
    "classifyOi",
    ()=>classifyOi,
    "finalize",
    ()=>finalize,
    "getRegime",
    ()=>getRegime,
    "htfCandles",
    ()=>htfCandles,
    "htfSummary",
    ()=>htfSummary,
    "publicRegime",
    ()=>publicRegime,
    "stockRegime",
    ()=>stockRegime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/indicators.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/smc.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$backtest$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/backtest.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/upstox.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/instruments.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nse$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/nse.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cache.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
const ADJ = {
    oiConfirm: 0.30,
    oiContradict: -0.40,
    htfConfluence: 0.15,
    regimeAgainst: -0.35,
    regimeWith: 0.10,
    vixHigh: -0.15,
    wallConfluence: 0.20,
    wallBlocks: -0.25,
    earnings: -0.20
};
function classifyOi(priceChgPct, oi, prevOi, futKey) {
    const oiChgPct = prevOi ? (oi - prevOi) / prevOi * 100 : 0;
    const up = priceChgPct > 0.1, dn = priceChgPct < -0.1, oiUp = oiChgPct > 1, oiDn = oiChgPct < -1;
    let buildup = 'Neutral', signal = 0;
    if (up && oiUp) {
        buildup = 'Long build-up';
        signal = 1;
    } else if (dn && oiUp) {
        buildup = 'Short build-up';
        signal = -1;
    } else if (up && oiDn) {
        buildup = 'Short covering';
        signal = 0.5;
    } else if (dn && oiDn) {
        buildup = 'Long unwinding';
        signal = -0.5;
    }
    return {
        futKey,
        oi,
        prevOi,
        oiChgPct,
        priceChgPct,
        buildup,
        signal
    };
}
async function htfCandles(key, tf, base, ltp, dayOhlc) {
    const needsDaily = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$backtest$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["HTF_MAP"][tf].some((frame)=>frame.tf === '1d' || frame.tf === '1w');
    const daily = needsDaily ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["patchLast"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDaily"])(key), ltp, '1d', dayOhlc) : null;
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$backtest$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["HTF_MAP"][tf].map((f)=>{
        let c;
        if (f.tf === '1d') c = daily ?? [];
        else if (f.tf === '1w') c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resample"])(daily ?? [], __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["weekBucket"]);
        else c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resample"])(base, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["intradayBucket"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTRADAY_MINUTES"][f.tf] * 60000));
        return {
            tf: f.tf,
            c
        };
    });
}
function htfSummary(frames, side, zone) {
    const wts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$backtest$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["HTF_WEIGHTS"])(frames.length), sg = side === 'bull' ? 1 : -1;
    const done = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMarketOpen"])();
    let align = 0, confluence = false;
    const info = frames.map((f, i)=>{
        const series = done && f.c.length > 1 ? f.c.slice(0, -1) : f.c; // completed bars only while the session is live
        const trend = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["htfTrend"])(series);
        align += wts[i] * trend * sg;
        if (i === 0 && zone && series.length >= 60) {
            const a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["analyze"])(series, {
                intraday: f.tf !== '1d' && f.tf !== '1w'
            });
            confluence = !!a?.zones.some((z)=>!z.invalidated && z.side === side && z.bottom <= zone.top && z.top >= zone.bottom);
        }
        const label = trend > 0.2 ? 'bullish' : trend < -0.2 ? 'bearish' : 'neutral';
        return {
            tf: f.tf,
            trend,
            label
        };
    });
    return {
        frames: info,
        align,
        confluence
    };
}
async function getRegime(tf) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(`regime:${tf}`, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMarketOpen"])() ? 120000 : 900000, async ()=>{
        const q = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getQuotes"])([
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INDEX"].NIFTY,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INDEX"].BANKNIFTY,
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INDEX"].VIX
        ]).catch(()=>new Map());
        const idx = async (key)=>{
            const qq = q.get(key);
            const base = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["patchLast"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCandles"])(key, tf).catch(()=>[]), qq?.ltp, tf, qq ? {
                o: qq.open,
                h: qq.high,
                l: qq.low,
                v: 0
            } : undefined);
            const daily = tf === '1d' ? base : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["patchLast"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDaily"])(key).catch(()=>[]), qq?.ltp, '1d', qq ? {
                o: qq.open,
                h: qq.high,
                l: qq.low,
                v: 0
            } : undefined);
            return {
                tfTrend: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["htfTrend"])(base),
                dayTrend: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["htfTrend"])(daily),
                ltp: qq?.ltp ?? null,
                chgPct: qq?.changePct ?? null,
                candles: base
            };
        };
        const [nifty, bank, ban, earnings] = await Promise.all([
            idx(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INDEX"].NIFTY),
            idx(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INDEX"].BANKNIFTY),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nse$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBanList"])(),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nse$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getEarnings"])()
        ]);
        const v = q.get(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INDEX"].VIX);
        const lvl = v ? v.ltp < 13 ? 'low' : v.ltp < 18 ? 'normal' : v.ltp < 24 ? 'elevated' : 'high' : 'unknown';
        const strip = ({ candles, ...r })=>r;
        return {
            nifty: strip(nifty),
            bank: strip(bank),
            vix: {
                ltp: v?.ltp ?? null,
                chgPct: v?.changePct ?? null,
                level: lvl
            },
            ban,
            earnings,
            at: Date.now(),
            _idx: {
                NIFTY: nifty,
                BANKNIFTY: bank
            }
        };
    });
}
const publicRegime = (r)=>{
    const { _idx, ...rest } = r;
    return rest;
};
function stockRegime(stock, r, side) {
    const pick = (k)=>{
        const [a, b] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["alignCloses"])(stock.slice(-150), r._idx[k].candles);
        return {
            k,
            ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["corrBeta"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["returns"])(a), (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["returns"])(b))
        };
    };
    const n = pick('NIFTY'), b = pick('BANKNIFTY');
    if (!n.corr && !b.corr) return null;
    const best = b.corr > n.corr ? b : n;
    const st = best.k === 'NIFTY' ? r.nifty : r.bank;
    const refTrend = 0.5 * st.tfTrend + 0.5 * st.dayTrend, sg = side === 'bull' ? 1 : -1;
    return {
        ref: best.k,
        corr: best.corr,
        beta: best.beta,
        refTrend,
        against: best.corr > 0.4 && refTrend * sg < -0.3,
        vixPenalty: r.vix.level === 'high' || r.vix.level === 'elevated' && (r.vix.chgPct ?? 0) > 8
    };
}
function applyContext(a, input) {
    const adjustments = [];
    const side = a.biasScore >= 0 ? 'bull' : 'bear', sg = side === 'bull' ? 1 : -1;
    const { oi, htf, regime, walls } = input;
    if (oi && oi.signal !== 0) {
        const s = oi.signal * sg;
        adjustments.push({
            key: 'oi',
            label: `OI: ${oi.buildup}`,
            delta: s > 0 ? ADJ.oiConfirm * Math.abs(oi.signal) : ADJ.oiContradict * Math.abs(oi.signal)
        });
    }
    if (htf?.confluence) adjustments.push({
        key: 'htfConf',
        label: `Order block confluence on ${htf.frames[0]?.tf}`,
        delta: ADJ.htfConfluence
    });
    if (regime) {
        if (regime.against) adjustments.push({
            key: 'regime',
            label: `Against ${regime.ref} trend`,
            delta: ADJ.regimeAgainst
        });
        else if (regime.corr > 0.4 && regime.refTrend * sg > 0.3) adjustments.push({
            key: 'regime',
            label: `With ${regime.ref} trend`,
            delta: ADJ.regimeWith
        });
        if (regime.vixPenalty) adjustments.push({
            key: 'vix',
            label: 'India VIX elevated',
            delta: ADJ.vixHigh
        });
    }
    if (walls && a.activeZone && a.plan) {
        const z = a.activeZone, risk = Math.abs(a.plan.entry - a.plan.sl), tol = 0.5 * a.atr;
        const defend = side === 'bull' ? walls.putWall : walls.callWall, block = side === 'bull' ? walls.callWall : walls.putWall;
        if (defend != null && defend >= z.bottom - tol && defend <= z.top + tol) adjustments.push({
            key: 'wallConf',
            label: `${side === 'bull' ? 'Put' : 'Call'} OI wall ${defend} at order block`,
            delta: ADJ.wallConfluence
        });
        if (block != null && (side === 'bull' ? block > a.plan.entry && block < a.plan.entry + risk : block < a.plan.entry && block > a.plan.entry - risk)) adjustments.push({
            key: 'wallBlock',
            label: `${side === 'bull' ? 'Call' : 'Put'} OI wall ${block} before 1R`,
            delta: ADJ.wallBlocks
        });
    }
    const earn = input.regimeInfo?.earnings?.[input.symbol] ?? null;
    if (earn) {
        const days = (Date.parse(earn) - Date.parse((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])())) / 86400000;
        if (days >= 0 && days <= 3) adjustments.push({
            key: 'earn',
            label: `Results on ${earn}`,
            delta: ADJ.earnings
        });
    }
    const ban = !!input.regimeInfo?.ban?.includes(input.symbol);
    return {
        oi,
        htf,
        regime,
        walls,
        flags: {
            ban,
            earnings: earn
        },
        adjustments
    };
}
function finalize(a, ctx) {
    const out = {
        ...a
    };
    if (a.pModel != null) {
        const z = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["logit"])(a.pModel) + ctx.adjustments.reduce((s, x)=>s + x.delta, 0);
        out.score = Math.round(100 * (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sigmoid"])(z));
    }
    out.rank = Math.round(out.score * (0.55 + 0.45 * a.proximity));
    if (ctx.walls && a.plan && a.support != null && a.resistance != null) {
        // re-plan with option OI walls as additional target levels (same structure / liquidity levels as before)
        const w = ctx.walls;
        const levels = [
            ...a.liquidity.map((l)=>({
                    price: l.price,
                    source: 'Liquidity'
                })),
            ...a.planLevels,
            ...[
                w.callWall,
                w.putWall
            ].filter((x)=>x != null).map((p)=>({
                    price: p,
                    source: 'OI wall'
                }))
        ];
        out.plan = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["buildPlan"])(a.plan.side, a.last, a.atr, a.activeZone, a.support, a.resistance, levels, a.choppy, a.vwap != null);
    }
    return out;
}
}),
"[project]/lib/fit.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BUCKETS",
    ()=>BUCKETS,
    "auc",
    ()=>auc,
    "brier",
    ()=>brier,
    "fitLogistic",
    ()=>fitLogistic,
    "predictWith",
    ()=>predictWith,
    "purgeOverlappingTrades",
    ()=>purgeOverlappingTrades,
    "reliability",
    ()=>reliability,
    "splitWalkForwardTrades",
    ()=>splitWalkForwardTrades
]);
/** L2-regularised logistic regression + evaluation (AUC, Brier, reliability). Pure TS, no deps. */ var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/indicators.ts [app-rsc] (ecmascript)");
;
function fitLogistic(X, y, opts = {}) {
    const n = X.length, p = X[0]?.length ?? 0;
    const l2 = opts.l2 ?? 0.01, iters = opts.iters ?? 3000, lr = opts.lr ?? 0.1;
    const means = Array.from({
        length: p
    }, (_, j)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(X.map((r)=>r[j])));
    const stds = Array.from({
        length: p
    }, (_, j)=>Math.sqrt((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(X.map((r)=>(r[j] - means[j]) ** 2))) || 1);
    const Z = X.map((r)=>r.map((v, j)=>(v - means[j]) / stds[j]));
    const w = new Array(p).fill(0);
    let b = Math.log(((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(y) + 1e-6) / (1 - (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(y) + 1e-6));
    // Adam
    const mw = new Array(p).fill(0), vw = new Array(p).fill(0);
    let mb = 0, vb = 0;
    const b1 = 0.9, b2 = 0.999, eps = 1e-8;
    for(let it = 1; it <= iters; it++){
        const gw = new Array(p).fill(0);
        let gb = 0;
        for(let i = 0; i < n; i++){
            let z = b;
            for(let j = 0; j < p; j++)z += w[j] * Z[i][j];
            const e = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sigmoid"])(z) - y[i];
            gb += e;
            for(let j = 0; j < p; j++)gw[j] += e * Z[i][j];
        }
        gb /= n;
        for(let j = 0; j < p; j++){
            gw[j] = gw[j] / n + l2 * w[j];
            mw[j] = b1 * mw[j] + (1 - b1) * gw[j];
            vw[j] = b2 * vw[j] + (1 - b2) * gw[j] ** 2;
            w[j] -= lr * (mw[j] / (1 - b1 ** it)) / (Math.sqrt(vw[j] / (1 - b2 ** it)) + eps);
        }
        mb = b1 * mb + (1 - b1) * gb;
        vb = b2 * vb + (1 - b2) * gb ** 2;
        b -= lr * (mb / (1 - b1 ** it)) / (Math.sqrt(vb / (1 - b2 ** it)) + eps);
    }
    return {
        means,
        stds,
        w,
        b
    };
}
function predictWith(m, x) {
    let z = m.b;
    for(let j = 0; j < m.w.length; j++)z += m.w[j] * ((x[j] - m.means[j]) / (m.stds[j] || 1));
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sigmoid"])(z);
}
function purgeOverlappingTrades(trades, testStart) {
    return trades.filter((trade)=>trade.exitT < testStart);
}
function splitWalkForwardTrades(trades, trainRatio = 0.7) {
    if (!Number.isFinite(trainRatio) || trainRatio <= 0 || trainRatio >= 1) {
        throw new RangeError('trainRatio must be between 0 and 1');
    }
    const ordered = [
        ...trades
    ].sort((a, b)=>a.t - b.t);
    const cut = Math.floor(ordered.length * trainRatio);
    if (cut === 0 || cut >= ordered.length) return {
        train: [],
        test: []
    };
    const testStart = ordered[cut].t;
    const test = ordered.filter((trade)=>trade.t >= testStart);
    const train = purgeOverlappingTrades(ordered.filter((trade)=>trade.t < testStart), testStart);
    return {
        train,
        test
    };
}
function auc(p, y) {
    if (p.length !== y.length || p.length === 0 || p.some((value)=>!Number.isFinite(value)) || y.some((value)=>value !== 0 && value !== 1)) return 0.5;
    const idx = p.map((v, i)=>i).sort((a, b)=>p[a] - p[b]);
    let sumPos = 0, pos = 0;
    for(let start = 0; start < idx.length;){
        let end = start + 1;
        while(end < idx.length && p[idx[end]] === p[idx[start]])end++;
        const averageRank = (start + 1 + end) / 2;
        for(let k = start; k < end; k++){
            if (y[idx[k]] === 1) {
                sumPos += averageRank;
                pos++;
            }
        }
        start = end;
    }
    const neg = y.length - pos;
    return pos && neg ? (sumPos - pos * (pos + 1) / 2) / (pos * neg) : 0.5;
}
const brier = (p, y)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(p.map((v, i)=>(v - y[i]) ** 2));
const BUCKETS = [
    [
        0,
        0.3
    ],
    [
        0.3,
        0.4
    ],
    [
        0.4,
        0.5
    ],
    [
        0.5,
        0.6
    ],
    [
        0.6,
        0.7
    ],
    [
        0.7,
        1.01
    ]
];
function reliability(p, y) {
    return BUCKETS.map(([a, b])=>{
        const ix = p.map((v, i)=>i).filter((i)=>p[i] >= a && p[i] < b);
        return {
            bucket: `${Math.round(a * 100)}–${Math.min(100, Math.round(b * 100))}%`,
            n: ix.length,
            predicted: ix.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(ix.map((i)=>p[i])) : 0,
            actual: ix.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(ix.map((i)=>y[i])) : 0
        };
    });
}
}),
"[project]/lib/indicators.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "alignCloses",
    ()=>alignCloses,
    "atr",
    ()=>atr,
    "clamp",
    ()=>clamp,
    "corrBeta",
    ()=>corrBeta,
    "ema",
    ()=>ema,
    "erSeries",
    ()=>erSeries,
    "intradayBucket",
    ()=>intradayBucket,
    "logit",
    ()=>logit,
    "mean",
    ()=>mean,
    "resample",
    ()=>resample,
    "returns",
    ()=>returns,
    "rsiSeries",
    ()=>rsiSeries,
    "sigmoid",
    ()=>sigmoid,
    "slopeSeries",
    ()=>slopeSeries,
    "volAvgSeries",
    ()=>volAvgSeries,
    "vwapSeries",
    ()=>vwapSeries,
    "weekBucket",
    ()=>weekBucket
]);
const clamp = (x, a, b)=>Math.max(a, Math.min(b, x));
function mean(a) {
    return a.length ? a.reduce((x, y)=>x + y, 0) / a.length : 0;
}
function ema(src, len) {
    const out = new Array(src.length).fill(null);
    if (src.length < len) return out;
    const k = 2 / (len + 1);
    let s = 0;
    for(let i = 0; i < len; i++)s += src[i];
    let prev = s / len;
    out[len - 1] = prev;
    for(let i = len; i < src.length; i++){
        prev = src[i] * k + prev * (1 - k);
        out[i] = prev;
    }
    return out;
}
function atr(c, len = 14) {
    const out = new Array(c.length).fill(0);
    if (!c.length) return out;
    let prev = c[0].h - c[0].l;
    out[0] = prev;
    for(let i = 1; i < c.length; i++){
        const tr = Math.max(c[i].h - c[i].l, Math.abs(c[i].h - c[i - 1].c), Math.abs(c[i].l - c[i - 1].c));
        prev = i < len ? (prev * i + tr) / (i + 1) : (prev * (len - 1) + tr) / len;
        out[i] = prev;
    }
    return out;
}
function rsiSeries(src, len = 14) {
    const out = new Array(src.length).fill(50);
    if (src.length <= len) return out;
    let g = 0, l = 0;
    for(let i = 1; i <= len; i++){
        const d = src[i] - src[i - 1];
        if (d > 0) g += d;
        else l -= d;
    }
    g /= len;
    l /= len;
    out[len] = l === 0 ? 100 : 100 - 100 / (1 + g / l);
    for(let i = len + 1; i < src.length; i++){
        const d = src[i] - src[i - 1];
        g = (g * (len - 1) + Math.max(d, 0)) / len;
        l = (l * (len - 1) + Math.max(-d, 0)) / len;
        out[i] = l === 0 ? 100 : 100 - 100 / (1 + g / l);
    }
    return out;
}
function erSeries(src, len = 20) {
    const out = new Array(src.length).fill(0);
    let vol = 0;
    for(let i = 1; i < src.length; i++){
        vol += Math.abs(src[i] - src[i - 1]);
        if (i > len) vol -= Math.abs(src[i - len] - src[i - len - 1]);
        if (i >= len) out[i] = vol === 0 ? 0 : Math.abs(src[i] - src[i - len]) / vol;
    }
    return out;
}
function slopeSeries(src, len = 20) {
    const out = new Array(src.length).fill(0);
    const xm = (len - 1) / 2;
    let den = 0;
    for(let i = 0; i < len; i++)den += (i - xm) ** 2;
    for(let e = len - 1; e < src.length; e++){
        let ym = 0;
        for(let i = 0; i < len; i++)ym += src[e - len + 1 + i];
        ym /= len;
        let num = 0;
        for(let i = 0; i < len; i++)num += (i - xm) * (src[e - len + 1 + i] - ym);
        out[e] = num / den;
    }
    return out;
}
const istDay = (t)=>Math.floor((t + 19800000) / 86400000);
const IST_OFFSET = 19800000, SESSION_OPEN = 33300000;
const intradayBucket = (ms)=>(t)=>Math.floor((t + IST_OFFSET - SESSION_OPEN) / ms);
function vwapSeries(c) {
    const out = new Array(c.length).fill(NaN);
    let day = -1, pv = 0, vv = 0;
    for(let i = 0; i < c.length; i++){
        const d = istDay(c[i].t);
        if (d !== day) {
            day = d;
            pv = 0;
            vv = 0;
        }
        pv += (c[i].h + c[i].l + c[i].c) / 3 * c[i].v;
        vv += c[i].v;
        out[i] = vv > 0 ? pv / vv : c[i].c;
    }
    return out;
}
function volAvgSeries(v, len = 20) {
    const out = new Array(v.length).fill(1);
    let s = 0;
    for(let i = 0; i < v.length; i++){
        out[i] = i === 0 ? v[0] || 1 : s / Math.min(i, len) || 1;
        s += v[i];
        if (i >= len) s -= v[i - len];
    }
    return out;
}
function resample(c, bucket) {
    const out = [];
    let cur = null, b = NaN;
    for (const x of c){
        const k = bucket(x.t);
        if (cur && k === b) {
            cur.h = Math.max(cur.h, x.h);
            cur.l = Math.min(cur.l, x.l);
            cur.c = x.c;
            cur.v += x.v;
        } else {
            if (cur) out.push(cur);
            cur = {
                ...x
            };
            b = k;
        }
    }
    if (cur) out.push(cur);
    return out;
}
const weekBucket = (t)=>Math.floor((t + 19800000 + 3 * 86400000) / (7 * 86400000));
function returns(c) {
    const r = [];
    for(let i = 1; i < c.length; i++)r.push(c[i - 1] ? Math.log(c[i] / c[i - 1]) : 0);
    return r;
}
function corrBeta(a, b) {
    const n = Math.min(a.length, b.length);
    if (n < 10) return {
        corr: 0,
        beta: 0
    };
    const x = a.slice(-n), y = b.slice(-n);
    const mx = mean(x), my = mean(y);
    let sxy = 0, sxx = 0, syy = 0;
    for(let i = 0; i < n; i++){
        sxy += (x[i] - mx) * (y[i] - my);
        sxx += (x[i] - mx) ** 2;
        syy += (y[i] - my) ** 2;
    }
    return {
        corr: sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0,
        beta: syy ? sxy / syy : 0
    };
}
function alignCloses(a, b) {
    const m = new Map(b.map((x)=>[
            x.t,
            x.c
        ]));
    const xa = [], xb = [];
    for (const x of a){
        const v = m.get(x.t);
        if (v != null) {
            xa.push(x.c);
            xb.push(v);
        }
    }
    return [
        xa,
        xb
    ];
}
const sigmoid = (z)=>1 / (1 + Math.exp(-z));
const logit = (p)=>Math.log(clamp(p, 1e-6, 1 - 1e-6) / (1 - clamp(p, 1e-6, 1 - 1e-6)));
}),
"[project]/lib/instruments.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "INDEX",
    ()=>INDEX,
    "findSymbol",
    ()=>findSymbol,
    "getFnoUniverse",
    ()=>getFnoUniverse
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$zlib__$5b$external$5d$__$28$zlib$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/zlib [external] (zlib, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cache.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
;
;
;
const URL = 'https://assets.upstox.com/market-quote/instruments/exchange/NSE.json.gz';
const INDEX = {
    NIFTY: 'NSE_INDEX|Nifty 50',
    BANKNIFTY: 'NSE_INDEX|Nifty Bank',
    VIX: 'NSE_INDEX|India VIX'
};
async function load() {
    const res = await fetch(URL, {
        cache: 'no-store',
        signal: AbortSignal.timeout(25000)
    });
    if (!res.ok) throw new Error(`instrument list HTTP ${res.status}`);
    const rows = JSON.parse((0, __TURBOPACK__imported__module__$5b$externals$5d2f$zlib__$5b$external$5d$__$28$zlib$2c$__cjs$29$__["gunzipSync"])(Buffer.from(await res.arrayBuffer())).toString('utf8'));
    // roll to next month when near-month expires within ~1 day (expiry-day OI collapses)
    const cutoff = Date.now() + 36 * 3600000;
    const fut = new Map();
    for (const r of rows){
        if (r.segment !== 'NSE_FO' || r.instrument_type !== 'FUT' || typeof r.underlying_key !== 'string' || !r.underlying_key.startsWith('NSE_EQ|')) continue;
        const exp = +r.expiry || 0;
        if (exp && exp < Date.now() - 86400000) continue;
        const cur = fut.get(r.underlying_key);
        const better = !cur || exp >= cutoff && (cur.exp < cutoff || exp < cur.exp) || cur.exp < cutoff && exp > cur.exp;
        if (better) fut.set(r.underlying_key, {
            symbol: r.underlying_symbol || r.asset_symbol,
            lot: r.lot_size || 0,
            key: r.instrument_key,
            exp
        });
    }
    const list = [];
    for (const r of rows){
        if (r.segment !== 'NSE_EQ' || r.instrument_type !== 'EQ' || typeof r.instrument_key !== 'string' || !r.instrument_key.startsWith('NSE_EQ|')) continue;
        const symbol = typeof r.trading_symbol === 'string' ? r.trading_symbol.toUpperCase() : '';
        if (!symbol) continue;
        const future = fut.get(r.instrument_key);
        if (!future) continue;
        list.push({
            symbol,
            name: typeof r.name === 'string' && r.name ? r.name : symbol,
            key: r.instrument_key,
            lot: future.lot,
            futKey: future.key,
            futExpiry: future.exp
        });
    }
    list.sort((a, b)=>a.symbol.localeCompare(b.symbol));
    if (list.length < 50) throw new Error('Unexpected instrument master format');
    return list;
}
/** NSE equities with active stock futures. Cached 6h. */ const loadShared = ()=>("TURBOPACK compile-time truthy", 1) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["unstable_cache"])(load, [
        'stoclio-fno-universe-v10'
    ], {
        revalidate: 21600
    })() : "TURBOPACK unreachable";
const getFnoUniverse = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])('universe', 6 * 3600000, loadShared);
async function findSymbol(symbol) {
    return (await getFnoUniverse()).find((i)=>i.symbol === symbol.toUpperCase());
}
}),
"[project]/lib/model-weights.json.[json].cjs [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = {
    "version": 1,
    "note": "Empty = prior weights are used and are not fitted or calibrated. Run `npm run backtest` and review out-of-sample metrics before deploying fitted weights.",
    "models": {}
};
}),
"[project]/lib/model.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FEATURE_NAMES",
    ()=>FEATURE_NAMES,
    "getModel",
    ()=>getModel,
    "modelInfo",
    ()=>modelInfo,
    "predict",
    ()=>predict
]);
/**
 * Logistic probability model: P(zone reacts +1R before stop | price touches zone).
 * Weights are fitted offline by `npm run backtest` (scripts/backtest.ts) and stored in model-weights.json.
 * Until fitted, a hand-set prior is used; its output is not a calibrated probability.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2d$weights$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/model-weights.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/indicators.ts [app-rsc] (ecmascript)");
;
;
const FEATURE_NAMES = [
    'biasAligned',
    'efficiency',
    'displacement',
    'zoneRvol',
    'fvg',
    'zoneAge',
    'rvolNow',
    'sweep',
    'htfAlign',
    'rsiAligned',
    'zoneWidth'
];
const PRIOR = {
    fitted: false,
    trainedAt: null,
    samples: 0,
    means: FEATURE_NAMES.map(()=>0),
    stds: FEATURE_NAMES.map(()=>1),
    w: [
        0.5,
        0.3,
        0.25,
        0.15,
        0.12,
        -0.15,
        0.1,
        0.2,
        0.3,
        -0.05,
        -0.15
    ],
    b: -0.1
};
const models = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2d$weights$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].models ?? {};
function getModel(tf) {
    const m = models[tf];
    const validArray = (value, length)=>Array.isArray(value) && value.length === length && value.every((v)=>typeof v === 'number' && Number.isFinite(v));
    if (m && validArray(m.means, FEATURE_NAMES.length) && validArray(m.stds, FEATURE_NAMES.length) && validArray(m.w, FEATURE_NAMES.length) && typeof m.b === 'number' && Number.isFinite(m.b)) {
        return {
            ...m,
            fitted: m.fitted ?? m.calibrated ?? false
        };
    }
    return PRIOR;
}
function predict(tf, x) {
    const m = getModel(tf);
    let z = m.b;
    for(let j = 0; j < m.w.length; j++)z += m.w[j] * ((x[j] - m.means[j]) / (m.stds[j] || 1));
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sigmoid"])(z);
}
function modelInfo(tf) {
    const m = getModel(tf);
    return {
        fitted: m.fitted,
        trainedAt: m.trainedAt,
        samples: m.samples,
        oos: m.oos ?? null
    };
}
}),
"[project]/lib/nse.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getBanList",
    ()=>getBanList,
    "getEarnings",
    ()=>getEarnings
]);
/** Best-effort NSE public data: F&O ban list (reliable archive CSV) and results calendar (may be blocked from cloud IPs). */ var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cache.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-rsc] (ecmascript)");
;
;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
function getBanList() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(`ban:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])()}`, 3 * 3600000, async ()=>{
        try {
            const res = await fetch('https://nsearchives.nseindia.com/content/fo/fo_secban.csv', {
                headers: {
                    'User-Agent': UA,
                    Accept: 'text/csv,*/*'
                },
                cache: 'no-store',
                signal: AbortSignal.timeout(8000)
            });
            if (!res.ok) throw new Error(`F&O ban list HTTP ${res.status}`);
            const txt = await res.text();
            const out = [];
            for (const line of txt.split(/\r?\n/)){
                const m = line.match(/^\s*\d+\s*,\s*([A-Z0-9&\-]+)/);
                if (m) out.push(m[1]);
            }
            return out;
        } catch (error) {
            console.error('[stoclio] NSE ban list unavailable', error);
            return null;
        }
    });
}
const MONTHS = {
    JAN: '01',
    FEB: '02',
    MAR: '03',
    APR: '04',
    MAY: '05',
    JUN: '06',
    JUL: '07',
    AUG: '08',
    SEP: '09',
    OCT: '10',
    NOV: '11',
    DEC: '12'
};
function toIso(d) {
    const m = d?.match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/);
    if (!m) return null;
    const mm = MONTHS[m[2].toUpperCase()];
    return mm ? `${m[3]}-${mm}-${m[1].padStart(2, '0')}` : null;
}
function getEarnings() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(`earn:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])()}`, 6 * 3600000, async ()=>{
        try {
            const home = await fetch('https://www.nseindia.com/', {
                headers: {
                    'User-Agent': UA,
                    Accept: 'text/html'
                },
                cache: 'no-store',
                signal: AbortSignal.timeout(8000)
            });
            const raw = home.headers.get('set-cookie') ?? '';
            const cookie = raw.split(/,(?=[^;]+=)/).map((c)=>c.split(';')[0].trim()).filter(Boolean).join('; ');
            const res = await fetch('https://www.nseindia.com/api/event-calendar', {
                headers: {
                    'User-Agent': UA,
                    Accept: 'application/json',
                    Referer: 'https://www.nseindia.com/',
                    Cookie: cookie
                },
                cache: 'no-store',
                signal: AbortSignal.timeout(8000)
            });
            if (!res.ok) throw new Error(`results calendar HTTP ${res.status}`);
            const rows = await res.json();
            const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])(), horizon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])(new Date(Date.now() + 10 * 86400000));
            const out = {};
            for (const r of Array.isArray(rows) ? rows : []){
                const text = `${r.purpose ?? ''} ${r.bm_desc ?? ''}`.toLowerCase();
                if (!text.includes('result')) continue;
                const iso = toIso(String(r.date ?? ''));
                const sym = String(r.symbol ?? '').toUpperCase();
                if (iso && sym && iso >= today && iso <= horizon && (!out[sym] || iso < out[sym])) out[sym] = iso;
            }
            return out;
        } catch (error) {
            console.error('[stoclio] NSE results calendar unavailable', error);
            return null;
        }
    });
}
}),
"[project]/lib/pipeline.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "analyzeSymbol",
    ()=>analyzeSymbol,
    "oiFor",
    ()=>oiFor,
    "stage1",
    ()=>stage1,
    "stage2",
    ()=>stage2
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/smc.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/upstox.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$async$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/async.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$yahoo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/yahoo.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
async function optionalWithin(work, timeoutMs, label) {
    const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$async$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["settleWithin"])(work, timeoutMs);
    if (result.status === 'fulfilled') return result.value;
    if (result.status === 'timeout') console.error(`[stoclio] ${label} timed out`);
    else console.error(`[stoclio] ${label} failed`, result.error);
    return null;
}
async function stage1(inst, tf, q, baseCandles) {
    const day = q ? {
        o: q.open,
        h: q.high,
        l: q.low,
        v: q.volume
    } : undefined;
    const candles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["patchLast"])(baseCandles ?? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCandles"])(inst.key, tf), q?.ltp, tf, day);
    const a0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["analyze"])(candles, {
        intraday: tf !== '1d',
        tf
    });
    if (!a0) return null;
    const frames = await optionalWithin((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["htfCandles"])(inst.key, tf, candles, q?.ltp, day), 8000, `higher-timeframe analysis for ${inst.symbol} ${tf}`);
    const htf = frames ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["htfSummary"])(frames, a0.biasScore >= 0 ? 'bull' : 'bear', a0.activeZone) : null;
    const a = htf ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smc$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["analyze"])(candles, {
        intraday: tf !== '1d',
        tf,
        htfAlign: htf.align
    }) : a0;
    return {
        inst,
        candles,
        a,
        htf,
        q
    };
}
async function oiFor(inst, fq) {
    if (!inst.futKey || !fq || !fq.oi) return null;
    const prev = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPrevFutOi"])(inst.futKey);
    return prev ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["classifyOi"])(fq.changePct, fq.oi, prev, inst.futKey) : null;
}
async function stage2(s, tf, regime, extra) {
    const side = s.a.biasScore >= 0 ? 'bull' : 'bear';
    const reg = regime ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stockRegime"])(s.candles, regime, side) : null;
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["applyContext"])(s.a, {
        oi: extra.oi ?? null,
        htf: s.htf,
        regime: reg,
        walls: extra.walls ?? null,
        symbol: s.inst.symbol,
        regimeInfo: regime
    });
    return {
        a: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["finalize"])(s.a, ctx),
        ctx
    };
}
async function analyzeSymbol(inst, tf) {
    const keys = [
        inst.key,
        ...inst.futKey ? [
            inst.futKey
        ] : []
    ].filter(Boolean);
    const [candlesResult, quotesResult, regime] = await Promise.all([
        inst.key ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$async$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["settleWithin"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCandles"])(inst.key, tf), 40000) : Promise.resolve({
            status: 'rejected',
            error: new Error('No provider instrument key')
        }),
        keys.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$async$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["settleWithin"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getQuotes"])(keys), 5000) : Promise.resolve({
            status: 'rejected',
            error: new Error('No provider instrument key')
        }),
        optionalWithin((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRegime"])(tf), 6000, `chart market regime for ${inst.symbol} ${tf}`)
    ]);
    let candles = candlesResult.status === 'fulfilled' ? candlesResult.value : [];
    if (!candles.length) candles = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$yahoo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["yahooCandles"])(`${inst.symbol}.NS`, tf);
    if (candlesResult.status === 'timeout' && !candles.length) {
        console.error('[stoclio] chart candle request timed out', {
            symbol: inst.symbol,
            tf
        });
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UpstoxError"]('Chart data is taking longer than expected. Please retry shortly.', 504);
    }
    if (candlesResult.status === 'rejected' && !candles.length) throw candlesResult.error;
    const quotes = quotesResult.status === 'fulfilled' ? quotesResult.value : new Map();
    if (quotesResult.status !== 'fulfilled') {
        console.error(`[stoclio] chart quote request ${quotesResult.status === 'timeout' ? 'timed out' : 'failed'}`, {
            symbol: inst.symbol,
            ...quotesResult.status === 'rejected' ? {
                error: quotesResult.error
            } : {}
        });
    }
    let q = quotes.get(inst.key);
    if (!q) {
        const fallback = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$yahoo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["yahooQuote"])(`${inst.symbol}.NS`);
        if (fallback) q = {
            key: inst.key,
            ltp: fallback.ltp,
            change: 0,
            changePct: fallback.changePct,
            open: 0,
            high: 0,
            low: 0,
            prevClose: 0,
            volume: 0,
            oi: 0,
            receivedAt: fallback.receivedAt,
            providerTimestamp: fallback.providerTimestamp
        };
    }
    const stageResult = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$async$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["settleWithin"])(stage1(inst, tf, q, candles), 10000);
    if (stageResult.status === 'timeout') {
        console.error('[stoclio] chart candle analysis timed out', {
            symbol: inst.symbol,
            tf
        });
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UpstoxError"]('Chart data is taking longer than expected. Please retry shortly.', 504);
    }
    if (stageResult.status === 'rejected') throw stageResult.error;
    const s = stageResult.value;
    if (!s) return {
        candles: [],
        analysis: null,
        ctx: null,
        quote: q ?? null,
        regime
    };
    const [oi, walls] = await Promise.all([
        inst.futKey ? optionalWithin(oiFor(inst, quotes.get(inst.futKey)), 6000, `chart open-interest enrichment for ${inst.symbol}`) : Promise.resolve(null),
        inst.futKey ? optionalWithin((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getOptionWalls"])(inst.key), 6000, `chart option-chain enrichment for ${inst.symbol}`) : Promise.resolve(null)
    ]);
    const { a, ctx } = await stage2(s, tf, regime, {
        oi,
        walls
    });
    return {
        candles: s.candles,
        analysis: a,
        ctx,
        quote: q ?? null,
        regime
    };
}
}),
"[project]/lib/platform-health.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "providerHealth",
    ()=>providerHealth,
    "providerRequestFailed",
    ()=>providerRequestFailed,
    "providerRequestStarted",
    ()=>providerRequestStarted,
    "providerRequestSucceeded",
    ()=>providerRequestSucceeded
]);
const health = new Map();
function providerRequestStarted() {
    return Date.now();
}
function providerRequestSucceeded(bucket, startedAt) {
    const current = health.get(bucket) ?? {
        lastSuccessAt: null,
        lastLatencyMs: null,
        failures: 0
    };
    health.set(bucket, {
        lastSuccessAt: Date.now(),
        lastLatencyMs: Math.max(0, Date.now() - startedAt),
        failures: current.failures
    });
}
function providerRequestFailed(bucket) {
    const current = health.get(bucket) ?? {
        lastSuccessAt: null,
        lastLatencyMs: null,
        failures: 0
    };
    health.set(bucket, {
        ...current,
        failures: current.failures + 1
    });
}
function providerHealth(bucket) {
    return health.get(bucket) ?? {
        lastSuccessAt: null,
        lastLatencyMs: null,
        failures: 0
    };
}
}),
"[project]/lib/provider-cooldown.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "markProviderCooldown",
    ()=>markProviderCooldown,
    "providerCooldownRemainingMs",
    ()=>providerCooldownRemainingMs
]);
const cooldownUntil = new Map();
function markProviderCooldown(bucket, durationMs, now = Date.now()) {
    if (!Number.isFinite(durationMs) || durationMs <= 0) return providerCooldownRemainingMs(bucket, now);
    const until = Math.max(cooldownUntil.get(bucket) ?? 0, now + durationMs);
    cooldownUntil.set(bucket, until);
    return until - now;
}
function providerCooldownRemainingMs(bucket, now = Date.now()) {
    const remaining = (cooldownUntil.get(bucket) ?? 0) - now;
    if (remaining <= 0) cooldownUntil.delete(bucket);
    return Math.max(0, remaining);
}
}),
"[project]/lib/ratelimit.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BudgetError",
    ()=>BudgetError,
    "acquire",
    ()=>acquire,
    "budgetLeft",
    ()=>budgetLeft,
    "consumeRequestLimit",
    ()=>consumeRequestLimit
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
;
class BudgetError extends Error {
    bucket;
    retryAfterMs;
    constructor(bucket, retryAfterMs){
        super('The market-data provider rate limit has been reached. Please retry after the cooldown.'), this.bucket = bucket, this.retryAfterMs = retryAfterMs;
        this.name = 'BudgetError';
    }
}
const localBuckets = new Map();
const localRequestCounts = new Map();
const LIMITS = {
    perSec: 20,
    perMin: 450,
    per30: 1500
};
function localAcquire(name, now) {
    const bucket = localBuckets.get(name) ?? {
        ts: []
    };
    localBuckets.set(name, bucket);
    while(bucket.ts.length && now - bucket.ts[0] > 1800000)bucket.ts.shift();
    if (bucket.ts.length >= LIMITS.per30) return {
        allowed: false,
        retryAfterMs: bucket.ts[0] + 1800001 - now
    };
    let perMin = 0, perSec = 0;
    for(let i = bucket.ts.length - 1; i >= 0; i--){
        const age = now - bucket.ts[i];
        if (age > 60000) break;
        perMin++;
        if (age <= 1000) perSec++;
    }
    if (perMin >= LIMITS.perMin) return {
        allowed: false,
        retryAfterMs: bucket.ts[bucket.ts.length - perMin] + 60001 - now
    };
    if (perSec >= LIMITS.perSec) return {
        allowed: false,
        retryAfterMs: bucket.ts[bucket.ts.length - perSec] + 1001 - now
    };
    bucket.ts.push(now);
    return {
        allowed: true,
        retryAfterMs: 0
    };
}
async function acquire(name, maxWaitMs = 45000) {
    const start = Date.now();
    for(;;){
        const now = Date.now();
        const decision = localAcquire(name, now);
        if (decision.allowed) return;
        const elapsed = Date.now() - start;
        if (decision.retryAfterMs > maxWaitMs - elapsed) throw new BudgetError(name, decision.retryAfterMs);
        await new Promise((resolve)=>setTimeout(resolve, Math.min(Math.max(decision.retryAfterMs, 25), 1000)));
    }
}
async function consumeRequestLimit(scope, identity, limit, windowMs = 60000) {
    const hash = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHash"])('sha256').update(identity).digest('hex');
    const key = `stoclio:request:${scope}:${hash}`;
    const now = Date.now();
    let bucket = localRequestCounts.get(key);
    if (!bucket || bucket.reset <= now) {
        bucket = {
            count: 0,
            reset: now + windowMs
        };
        localRequestCounts.set(key, bucket);
    }
    bucket.count++;
    if (localRequestCounts.size > 5000) {
        localRequestCounts.forEach((value, cacheKey)=>{
            if (value.reset <= now) localRequestCounts.delete(cacheKey);
        });
    }
    return {
        allowed: bucket.count <= limit,
        retryAfterMs: Math.max(0, bucket.reset - now)
    };
}
function budgetLeft(name) {
    const bucket = localBuckets.get(name);
    if (!bucket) return LIMITS.per30;
    const now = Date.now();
    return LIMITS.per30 - bucket.ts.filter((timestamp)=>now - timestamp <= 1800000).length;
}
}),
"[project]/lib/refresh-policy.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TODAY_5M_CACHE_MS",
    ()=>TODAY_5M_CACHE_MS,
    "chartCacheSeconds",
    ()=>chartCacheSeconds,
    "chartRefreshMs",
    ()=>chartRefreshMs,
    "scanCacheSeconds",
    ()=>scanCacheSeconds,
    "scanRefreshMs",
    ()=>scanRefreshMs,
    "today5mCacheMs",
    ()=>today5mCacheMs
]);
const SCAN_REFRESH_MS = {
    '5m': 180_000,
    '15m': 180_000,
    '30m': 180_000,
    '1h': 180_000,
    '4h': 180_000,
    '1d': 300_000
};
const CHART_REFRESH_MS = {
    '5m': 60_000,
    '15m': 60_000,
    '30m': 60_000,
    '1h': 60_000,
    '4h': 60_000,
    '1d': 300_000
};
const TODAY_5M_CACHE_MS = 240_000;
const OFF_HOURS_TODAY_5M_CACHE_MS = 1_800_000;
const scanRefreshMs = (tf)=>SCAN_REFRESH_MS[tf];
const chartRefreshMs = (tf)=>CHART_REFRESH_MS[tf];
const scanCacheSeconds = (tf, marketOpen)=>marketOpen ? Math.ceil(scanRefreshMs(tf) / 1000) : 900;
const chartCacheSeconds = (tf)=>Math.ceil(chartRefreshMs(tf) / 1000);
const today5mCacheMs = (marketOpen, requestedMs = TODAY_5M_CACHE_MS)=>marketOpen ? Math.min(requestedMs, TODAY_5M_CACHE_MS) : OFF_HOURS_TODAY_5M_CACHE_MS;
}),
"[project]/lib/scan-health.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MINIMUM_SCAN_COVERAGE",
    ()=>MINIMUM_SCAN_COVERAGE,
    "availabilityLabel",
    ()=>availabilityLabel,
    "coverageLabel",
    ()=>coverageLabel,
    "hasMinimumScanCoverage",
    ()=>hasMinimumScanCoverage,
    "scanErrorMessage",
    ()=>scanErrorMessage,
    "scanFailureCooldownMs",
    ()=>scanFailureCooldownMs
]);
const MINIMUM_SCAN_COVERAGE = 0.8;
function hasMinimumScanCoverage(scanned, total) {
    return Number.isFinite(scanned) && Number.isFinite(total) && total > 0 && scanned / total >= MINIMUM_SCAN_COVERAGE;
}
function scanFailureCooldownMs(error, fallbackMs = 30_000) {
    if (!error || typeof error !== 'object') return fallbackMs;
    if ('retryAfterMs' in error && typeof error.retryAfterMs === 'number' && Number.isFinite(error.retryAfterMs) && error.retryAfterMs > 0) {
        return error.retryAfterMs;
    }
    if ('retryAfterSeconds' in error && typeof error.retryAfterSeconds === 'number' && Number.isFinite(error.retryAfterSeconds) && error.retryAfterSeconds > 0) {
        return error.retryAfterSeconds * 1000;
    }
    return fallbackMs;
}
function coverageLabel(ratio) {
    return typeof ratio === 'number' && Number.isFinite(ratio) ? `${(ratio * 100).toFixed(1)}%` : 'Not reported';
}
function availabilityLabel(available, requested) {
    if (!Number.isFinite(available) || !Number.isFinite(requested)) return 'Not reported';
    return requested > 0 ? `${available}/${requested}` : 'Not requested';
}
function scanErrorMessage(error) {
    if (error instanceof Error && (error.name === 'TimeoutError' || /\b(?:signal timed out|timed out|timeout)\b/i.test(error.message))) {
        return 'This timeframe scan is taking longer than usual. The latest available data is shown; retry shortly.';
    }
    return error instanceof Error ? error.message : 'Market data is temporarily unavailable.';
}
}),
"[project]/lib/scanner.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "scan",
    ()=>scan,
    "warmAll",
    ()=>warmAll
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/instruments.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/upstox.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pipeline$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pipeline.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/model.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cache.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vercel$2f$functions$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@vercel/functions/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ratelimit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ratelimit.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/scan-health.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/refresh-policy.ts [app-rsc] (ecmascript)");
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
;
;
async function pool(items, limit, fn, onError, shouldAbort = ()=>false) {
    const out = new Array(items.length).fill(null);
    let idx = 0, aborted = false;
    await Promise.all(Array.from({
        length: limit
    }, async ()=>{
        while(!aborted && idx < items.length){
            const i = idx++;
            try {
                out[i] = await fn(items[i]);
            } catch (error) {
                onError(items[i], error);
                out[i] = null;
                if (shouldAbort(error)) aborted = true;
            }
        }
    }));
    return out;
}
const OI_TOP = 60, WALL_TOP = 25;
async function run(tf) {
    const uni = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getFnoUniverse"])();
    const [quotesResult, regimeResult] = await Promise.allSettled([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getQuotes"])(uni.map((u)=>u.key)),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRegime"])(tf)
    ]);
    const quotes = quotesResult.status === 'fulfilled' ? quotesResult.value : new Map();
    const regime = regimeResult.status === 'fulfilled' ? regimeResult.value : null;
    if (quotesResult.status === 'rejected') console.error('[stoclio] scan quote request failed', {
        tf,
        error: quotesResult.reason
    });
    if (regimeResult.status === 'rejected') console.error('[stoclio] scan regime request failed', {
        tf,
        error: regimeResult.reason
    });
    const quoteAt = Array.from(quotes.values()).reduce((oldest, q)=>oldest == null ? q.receivedAt : Math.min(oldest, q.receivedAt), null);
    const quoteCoverage = uni.length ? quotes.size / uni.length : 0;
    const symbolFailures = [];
    const sampleErrors = [];
    const s1 = (await pool(uni, 8, (u)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pipeline$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stage1"])(u, tf, quotes.get(u.key)), (u, error)=>{
        symbolFailures.push(u.symbol);
        if (sampleErrors.length < 3) sampleErrors.push(error);
    }, (error)=>error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ratelimit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BudgetError"] || error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UpstoxError"])).filter((x)=>!!x);
    if (symbolFailures.length) {
        console.error('[stoclio] scan symbol failures', {
            tf,
            failed: symbolFailures.length,
            total: uni.length,
            symbols: symbolFailures.slice(0, 5),
            sampleErrors
        });
    }
    if (!s1.length) {
        const providerError = sampleErrors.find((error)=>error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ratelimit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BudgetError"] || error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UpstoxError"]);
        if (providerError) throw providerError;
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UpstoxError"](`Market data did not provide usable candles for the ${tf} scan. Please retry shortly.`, 503);
    }
    // OI + option walls only for the strongest candidates (keeps within Upstox rate limits)
    const cands = s1.filter((s)=>!s.a.choppy && s.a.activeZone).sort((x, y)=>y.a.rank - x.a.rank);
    const oiSet = cands.slice(0, OI_TOP), wallSet = cands.slice(0, WALL_TOP);
    const futQ = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getQuotes"])(oiSet.map((s)=>s.inst.futKey).filter((k)=>!!k)).catch((error)=>{
        console.error('[stoclio] scan futures quote request failed', {
            tf,
            error
        });
        return new Map();
    });
    const oiMap = new Map(), wallMap = new Map();
    const oiFailures = [], wallFailures = [];
    await Promise.all([
        pool(oiSet, 6, async (s)=>{
            oiMap.set(s.inst.symbol, await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pipeline$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["oiFor"])(s.inst, s.inst.futKey ? futQ.get(s.inst.futKey) : undefined));
        }, (s)=>{
            oiFailures.push(s.inst.symbol);
        }),
        pool(wallSet, 4, async (s)=>{
            wallMap.set(s.inst.symbol, await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getOptionWalls"])(s.inst.key));
        }, (s)=>{
            wallFailures.push(s.inst.symbol);
        })
    ]);
    if (oiFailures.length) console.error('[stoclio] scan open-interest enrichment failures', {
        tf,
        count: oiFailures.length,
        symbols: oiFailures.slice(0, 5)
    });
    if (wallFailures.length) console.error('[stoclio] scan option-chain enrichment failures', {
        tf,
        count: wallFailures.length,
        symbols: wallFailures.slice(0, 5)
    });
    const rows = [];
    for (const s of s1){
        const { a, ctx } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pipeline$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["stage2"])(s, tf, regime, {
            oi: oiMap.get(s.inst.symbol),
            walls: wallMap.get(s.inst.symbol)
        });
        const q = s.q, z = a.activeZone, ltp = q?.ltp ?? a.last;
        const signedBase = a.bias === 'bearish' ? -a.score : a.bias === 'bullish' ? a.score : (a.biasScore >= 0 ? 1 : -1) * Math.min(a.score, 30);
        rows.push({
            symbol: s.inst.symbol,
            name: s.inst.name,
            ltp,
            changePct: q ? q.changePct : null,
            bias: a.bias,
            score: a.score,
            pModel: a.pModel,
            rank: a.rank,
            signed: signedBase,
            choppy: a.choppy,
            er: a.er,
            rsi: a.rsi,
            rvol: a.rvol,
            atrPct: a.atr / a.last * 100,
            zone: z ? {
                top: z.top,
                bottom: z.bottom,
                strength: z.strength,
                distATR: z.side === 'bull' ? Math.max(0, ltp - z.top) / a.atr : Math.max(0, z.bottom - ltp) / a.atr
            } : null,
            support: a.support,
            resistance: a.resistance,
            liquidity: a.liquidityLevel,
            plan: a.plan,
            lastEvent: a.events[a.events.length - 1] ?? null,
            sweep: a.sweeps[a.sweeps.length - 1] ?? null,
            ctx
        });
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasMinimumScanCoverage"])(rows.length, uni.length)) {
        const providerError = sampleErrors.find((error)=>error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ratelimit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BudgetError"] || error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UpstoxError"]);
        if (providerError) throw providerError;
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UpstoxError"]('Market scan is incomplete because market-data coverage is too low. Please retry shortly.', 503);
    }
    rows.sort((x, y)=>y.rank - x.rank);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sweepCache"])();
    const mi = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["modelInfo"])(tf);
    return {
        tf,
        at: Date.now(),
        quoteAt,
        quoteCoverage,
        scanCoverage: rows.length / uni.length,
        total: uni.length,
        scanned: rows.length,
        failed: uni.length - rows.length,
        rows,
        enrichment: {
            oi: {
                requested: oiSet.length,
                available: Array.from(oiMap.values()).filter(Boolean).length
            },
            options: {
                requested: wallSet.length,
                available: Array.from(wallMap.values()).filter(Boolean).length
            }
        },
        regime: regime ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publicRegime"])(regime) : null,
        model: {
            fitted: mi.fitted,
            trainedAt: mi.trainedAt,
            samples: mi.samples
        }
    };
}
const lastScan = new Map();
const running = new Map();
const failedUntil = new Map();
function refresh(tf) {
    let p = running.get(tf);
    if (!p) {
        const failure = failedUntil.get(tf);
        if (failure && Date.now() < failure.at) return Promise.reject(failure.error);
        p = run(tf).then((r)=>{
            lastScan.set(tf, r);
            failedUntil.delete(tf);
            return r;
        }).catch((error)=>{
            const retryAfter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scanFailureCooldownMs"])(error);
            failedUntil.set(tf, {
                at: Date.now() + Math.max(5000, retryAfter),
                error
            });
            throw error;
        }).finally(()=>running.delete(tf));
        running.set(tf, p);
    }
    return p;
}
async function scan(tf) {
    const ttl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMarketOpen"])() ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scanRefreshMs"])(tf) : 900000;
    const last = lastScan.get(tf);
    if (last) {
        if (Date.now() - last.at > ttl) {
            const p = refresh(tf).catch(()=>last);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vercel$2f$functions$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waitUntil"])(p);
        }
        return last;
    }
    return refresh(tf);
}
async function warmAll() {
    const results = [];
    for (const tf of __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TIMEFRAMES"]){
        try {
            results.push({
                status: 'fulfilled',
                value: await refresh(tf)
            });
        } catch (reason) {
            results.push({
                status: 'rejected',
                reason
            });
        }
    }
    return results;
}
}),
"[project]/lib/smc.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/**
 * Stoclio Order-Block & Liquidity engine (Smart-Money-Concepts, quantified).
 * One detection pass (`detect`) is shared by the live analyser and the backtester,
 * so live scores and backtest statistics are computed with identical rules.
 * No look-ahead: pivots are used only after confirmation (k bars), zones become
 * tradable only at `availT` (2 bars after the structure break, when displacement is known).
 */ __turbopack_context__.s([
    "analyze",
    ()=>analyze,
    "biasAt",
    ()=>biasAt,
    "buildPlan",
    ()=>buildPlan,
    "buildSeries",
    ()=>buildSeries,
    "detect",
    ()=>detect,
    "htfTrend",
    ()=>htfTrend,
    "htfTrendAt",
    ()=>htfTrendAt,
    "zoneFeatures",
    ()=>zoneFeatures
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/indicators.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/model.ts [app-rsc] (ecmascript)");
;
;
function buildSeries(c) {
    const C = c.map((x)=>x.c), V = c.map((x)=>x.v);
    return {
        H: c.map((x)=>x.h),
        L: c.map((x)=>x.l),
        C,
        O: c.map((x)=>x.o),
        V,
        A: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["atr"])(c, 14),
        e20: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ema"])(C, 20),
        e50: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ema"])(C, 50),
        rsi: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rsiSeries"])(C, 14),
        er: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["erSeries"])(C, 20),
        slope: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["slopeSeries"])(C, 20),
        vwap: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["vwapSeries"])(c),
        vavg: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["volAvgSeries"])(V, 20),
        vavg50: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["volAvgSeries"])(V, 50)
    };
}
function detect(c, s, k = 3) {
    const n = c.length, { H, L, C, O, V, A } = s;
    const pivH = [], pivL = [];
    for(let i = k; i < n - k; i++){
        let isH = true, isL = true;
        for(let j = 1; j <= k; j++){
            if (H[i] <= H[i - j] || H[i] < H[i + j]) isH = false;
            if (L[i] >= L[i - j] || L[i] > L[i + j]) isL = false;
        }
        if (isH) pivH.push({
            i,
            p: H[i]
        });
        if (isL) pivL.push({
            i,
            p: L[i]
        });
    }
    const zones = [], zoneIdx = [], events = [];
    const trendAt = new Array(n).fill(0);
    let trend = 0, hp = 0, lp = 0;
    let curH = null, curL = null;
    const makeZone = (side, ob, brk)=>{
        let top = H[ob], bottom = L[ob];
        if (top - bottom > 2 * (A[ob] || 1e-9)) {
            if (side === 'bull') top = Math.max(O[ob], C[ob]);
            else bottom = Math.min(O[ob], C[ob]);
        }
        const end = Math.min(n - 1, brk + 2);
        let ext = side === 'bull' ? -Infinity : Infinity;
        for(let j = ob + 1; j <= end; j++)ext = side === 'bull' ? Math.max(ext, H[j]) : Math.min(ext, L[j]);
        const disp = Math.max(0, side === 'bull' ? ext - top : bottom - ext) / (A[brk] || 1e-9);
        const rv = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(V.slice(ob, brk + 1)) / (s.vavg[ob] || 1);
        let fvg = false;
        for(let j = ob + 2; j <= Math.min(n - 1, brk + 1); j++)if (side === 'bull' ? L[j] > H[j - 2] : H[j] < L[j - 2]) {
            fvg = true;
            break;
        }
        const strength = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])(0.5 * Math.tanh(disp / 2.5) + 0.3 * (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])((rv - 0.6) / 1.4, 0, 1) + 0.2 * (fvg ? 1 : 0), 0, 1);
        const avail = Math.min(n - 1, brk + 2);
        zones.push({
            id: `${side}-${c[ob].t}`,
            side,
            top,
            bottom,
            startT: c[ob].t,
            breakT: c[brk].t,
            availT: c[avail].t,
            endT: null,
            strength,
            displacementATR: disp,
            rvol: rv,
            hasFVG: fvg,
            touches: 0,
            invalidated: false
        });
        zoneIdx.push({
            avail,
            brk,
            ob
        });
    };
    for(let i = 0; i < n; i++){
        while(hp < pivH.length && pivH[hp].i + k <= i){
            curH = {
                ...pivH[hp],
                broken: false
            };
            hp++;
        }
        while(lp < pivL.length && pivL[lp].i + k <= i){
            curL = {
                ...pivL[lp],
                broken: false
            };
            lp++;
        }
        if (curH && !curH.broken && C[i] > curH.p) {
            curH.broken = true;
            events.push({
                kind: trend < 0 ? 'CHoCH' : 'BOS',
                dir: 'bull',
                level: curH.p,
                t: c[i].t,
                pivotT: c[curH.i].t
            });
            trend = 1;
            let ob = -1;
            const lo = Math.max(curH.i - k, i - 40, 0);
            for(let j = i - 1; j >= lo; j--)if (C[j] < O[j] && (ob < 0 || L[j] < L[ob])) ob = j;
            if (ob < 0) {
                for(let j = i - 1; j >= lo; j--)if (ob < 0 || L[j] < L[ob]) ob = j;
            }
            if (ob >= 0 && !zones.some((z)=>z.startT === c[ob].t && z.side === 'bull')) makeZone('bull', ob, i);
        }
        if (curL && !curL.broken && C[i] < curL.p) {
            curL.broken = true;
            events.push({
                kind: trend > 0 ? 'CHoCH' : 'BOS',
                dir: 'bear',
                level: curL.p,
                t: c[i].t,
                pivotT: c[curL.i].t
            });
            trend = -1;
            let ob = -1;
            const lo = Math.max(curL.i - k, i - 40, 0);
            for(let j = i - 1; j >= lo; j--)if (C[j] > O[j] && (ob < 0 || H[j] > H[ob])) ob = j;
            if (ob < 0) {
                for(let j = i - 1; j >= lo; j--)if (ob < 0 || H[j] > H[ob]) ob = j;
            }
            if (ob >= 0 && !zones.some((z)=>z.startT === c[ob].t && z.side === 'bear')) makeZone('bear', ob, i);
        }
        trendAt[i] = trend;
    }
    // mitigation / invalidation
    zones.forEach((z, zi)=>{
        const a = zoneIdx[zi].avail;
        let inside = false;
        for(let j = a + 1; j < n; j++){
            const hit = z.side === 'bull' ? L[j] <= z.top : H[j] >= z.bottom;
            if (hit && !inside) z.touches++;
            inside = hit;
            if (z.side === 'bull' ? C[j] < z.bottom : C[j] > z.top) {
                z.invalidated = true;
                z.endT = c[j].t;
                break;
            }
        }
    });
    // liquidity sweeps (first breach of a confirmed pivot that closes back inside)
    const sweepEvents = [];
    for (const side of [
        'buy',
        'sell'
    ]){
        for (const p of side === 'buy' ? pivH : pivL){
            for(let j = p.i + k + 1; j < n; j++){
                const through = side === 'buy' ? H[j] > p.p : L[j] < p.p;
                if (!through) continue;
                if (side === 'buy' ? C[j] < p.p : C[j] > p.p) sweepEvents.push({
                    i: j,
                    side,
                    price: p.p
                });
                break;
            }
        }
    }
    sweepEvents.sort((a, b)=>a.i - b.i);
    return {
        pivH,
        pivL,
        zones,
        zoneIdx,
        events,
        trendAt,
        sweepEvents
    };
}
function biasAt(s, trendAt, i, intraday) {
    const last = s.C[i], atrL = s.A[i] || last * 0.01;
    const E20 = s.e20[i] ?? last, E50 = s.e50[i] ?? last;
    const emaAlign = (E20 > E50 ? 0.5 : -0.5) + (last > E20 ? 0.5 : -0.5);
    const slopeN = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])(s.slope[i] * 20 / atrL / 3, -1, 1);
    const rsiN = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])((s.rsi[i] - 50) / 25, -1, 1);
    const vw = intraday ? last > s.vwap[i] ? 1 : -1 : emaAlign;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])(0.3 * trendAt[i] + 0.2 * emaAlign + 0.2 * slopeN + 0.15 * rsiN + 0.15 * vw, -1, 1);
}
function htfTrendAt(s, i) {
    const last = s.C[i], E20 = s.e20[i], E50 = s.e50[i];
    if (E20 == null || E50 == null) return 0;
    const atrL = s.A[i] || last * 0.01;
    const emaAlign = (E20 > E50 ? 0.5 : -0.5) + (last > E20 ? 0.5 : -0.5);
    const slopeN = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])(s.slope[i] * 20 / atrL / 3, -1, 1);
    const rsiN = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])((s.rsi[i] - 50) / 25, -1, 1);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])(0.5 * emaAlign + 0.3 * slopeN + 0.2 * rsiN, -1, 1);
}
function htfTrend(c) {
    if (c.length < 55) return 0;
    return htfTrendAt(buildSeries(c), c.length - 1);
}
function zoneFeatures(z, availIdx, i, s, d, intraday, htfAlign) {
    const sg = z.side === 'bull' ? 1 : -1;
    const atrI = s.A[i] || 1e-9;
    const vNow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(s.V.slice(Math.max(0, i - 4), i + 1)) / (s.vavg50[Math.max(0, i - 4)] || 1);
    const want = z.side === 'bull' ? 'sell' : 'buy';
    const sweep = d.sweepEvents.some((e)=>e.side === want && e.i <= i && e.i >= i - 15) ? 1 : 0;
    return [
        biasAt(s, d.trendAt, i, intraday) * sg,
        s.er[i],
        Math.tanh(z.displacementATR / 2.5),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])((z.rvol - 0.6) / 1.4, 0, 1),
        z.hasFVG ? 1 : 0,
        Math.log1p(Math.max(0, i - availIdx)) / Math.log(200),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])(vNow / 2, 0, 1.5),
        sweep,
        htfAlign,
        (s.rsi[i] - 50) / 50 * sg,
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])((z.top - z.bottom) / atrI, 0, 3) / 3
    ];
}
function analyze(c, opts = {}) {
    const n = c.length;
    if (n < 60) return null;
    const intraday = !!opts.intraday;
    const s = buildSeries(c);
    const d = detect(c, s, opts.swing ?? 3);
    const { H, L, C, V, A } = s;
    const last = C[n - 1], atrL = A[n - 1] || last * 0.01;
    // freshness decay for display strength
    for (const z of d.zones)z.strength = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clamp"])(z.strength * (1 - 0.15 * Math.min(z.touches, 3)), 0, 1);
    const fvgs = [];
    for(let i = 2; i < n; i++){
        const thr = 0.15 * A[i];
        let g = null;
        if (L[i] - H[i - 2] > thr) g = {
            side: 'bull',
            top: L[i],
            bottom: H[i - 2],
            t: c[i - 1].t,
            filled: false
        };
        else if (L[i - 2] - H[i] > thr) g = {
            side: 'bear',
            top: L[i - 2],
            bottom: H[i],
            t: c[i - 1].t,
            filled: false
        };
        if (!g) continue;
        for(let j = i + 1; j < n; j++)if (g.side === 'bull' ? L[j] <= g.bottom : H[j] >= g.top) {
            g.filled = true;
            break;
        }
        fvgs.push(g);
    }
    // liquidity pools (unswept pivots, clustered as equal highs/lows)
    const sweptSet = new Set();
    const unswept = (side)=>(side === 'buy' ? d.pivH : d.pivL).filter((p)=>{
            for(let j = p.i + 1; j < n; j++)if (side === 'buy' ? H[j] > p.p : L[j] < p.p) {
                sweptSet.add(p.i);
                return false;
            }
            return true;
        });
    const cluster = (ps, side)=>{
        const tol = 0.25 * atrL, pools = [];
        for (const p of [
            ...ps
        ].sort((a, b)=>a.p - b.p)){
            const lp = pools[pools.length - 1];
            if (lp && Math.abs(p.p - lp.price) <= tol) {
                lp.price = side === 'buy' ? Math.max(lp.price, p.p) : Math.min(lp.price, p.p);
                lp.count++;
                lp.t = Math.max(lp.t, c[p.i].t);
            } else pools.push({
                side,
                price: p.p,
                count: 1,
                t: c[p.i].t
            });
        }
        return pools;
    };
    const bsl = cluster(unswept('buy'), 'buy').filter((p)=>p.price > last);
    const ssl = cluster(unswept('sell'), 'sell').filter((p)=>p.price < last);
    const sweeps = d.sweepEvents.filter((e)=>e.i >= n - 15).map((e)=>({
            side: e.side,
            price: e.price,
            t: c[e.i].t
        }));
    const recentH = d.pivH.filter((p)=>p.i >= n - 150).map((p)=>p.p).filter((p)=>p > last);
    const recentL = d.pivL.filter((p)=>p.i >= n - 150).map((p)=>p.p).filter((p)=>p < last);
    const resistance = recentH.length ? Math.min(...recentH) : Math.max(...H.slice(-60));
    const support = recentL.length ? Math.max(...recentL) : Math.min(...L.slice(-60));
    const biasScore = biasAt(s, d.trendAt, n - 1, intraday);
    const er = s.er[n - 1];
    const choppy = er < 0.18 || Math.abs(biasScore) < 0.2;
    const bias = choppy ? 'neutral' : biasScore > 0 ? 'bullish' : 'bearish';
    const side = biasScore >= 0 ? 'bull' : 'bear';
    const cand = d.zones.map((z, zi)=>({
            z,
            zi
        })).filter(({ z, zi })=>!z.invalidated && z.side === side && d.zoneIdx[zi].avail < n - 1 && (side === 'bull' ? z.bottom < last + 0.25 * atrL : z.top > last - 0.25 * atrL));
    const dist = (z)=>side === 'bull' ? Math.max(0, last - z.top) / atrL : Math.max(0, z.bottom - last) / atrL;
    cand.sort((a, b)=>dist(a.z) - dist(b.z));
    const act = cand[0] ?? null;
    const activeZone = act?.z ?? null;
    const proximity = activeZone ? Math.exp(-dist(activeZone) / 2) : 0;
    let pModel = null, features = null;
    if (act) {
        const fv = zoneFeatures(act.z, d.zoneIdx[act.zi].avail, n - 1, s, d, intraday, opts.htfAlign ?? 0);
        pModel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["predict"])(opts.tf ?? '15m', fv);
        features = Object.fromEntries(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FEATURE_NAMES"].map((k, i)=>[
                k,
                +fv[i].toFixed(4)
            ]));
    }
    const score = pModel != null ? Math.round(pModel * 100) : Math.round(35 * Math.abs(biasScore));
    const rank = Math.round(score * (0.55 + 0.45 * proximity));
    const liquidityLevel = side === 'bull' ? [
        ...ssl
    ].filter((p)=>p.price < support).sort((a, b)=>b.price - a.price)[0]?.price ?? [
        ...ssl
    ].sort((a, b)=>b.price - a.price)[0]?.price ?? null : [
        ...bsl
    ].filter((p)=>p.price > resistance).sort((a, b)=>a.price - b.price)[0]?.price ?? [
        ...bsl
    ].sort((a, b)=>a.price - b.price)[0]?.price ?? null;
    const levels = [
        ...bsl.map((p)=>({
                price: p.price,
                source: 'Liquidity'
            })),
        ...ssl.map((p)=>({
                price: p.price,
                source: 'Liquidity'
            })),
        ...d.pivH.filter((p)=>p.i >= n - 300).map((p)=>({
                price: p.p,
                source: 'Structure'
            })),
        ...d.pivL.filter((p)=>p.i >= n - 300).map((p)=>({
                price: p.p,
                source: 'Structure'
            }))
    ];
    const plan = buildPlan(side, last, atrL, activeZone, support, resistance, levels, choppy, intraday);
    const rvol = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(V.slice(-5)) / ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["mean"])(V.slice(-55, -5)) || 1);
    const firstT = c[Math.max(0, n - 400)].t;
    return {
        last,
        atr: atrL,
        rsi: s.rsi[n - 1],
        ema20: s.e20[n - 1] ?? last,
        ema50: s.e50[n - 1] ?? last,
        vwap: intraday ? s.vwap[n - 1] : null,
        er,
        rvol,
        trend: d.trendAt[n - 1],
        biasScore,
        bias,
        choppy,
        pModel,
        score,
        rank,
        proximity,
        zones: d.zones.filter((z)=>(z.endT ?? Infinity) >= firstT).slice(-24),
        activeZone,
        fvgs: fvgs.filter((f)=>!f.filled).slice(-10),
        liquidity: [
            ...bsl,
            ...ssl
        ],
        sweeps,
        events: d.events.slice(-12),
        support,
        resistance,
        liquidityLevel,
        plan,
        ema20Series: s.e20,
        ema50Series: s.e50,
        features,
        planLevels: levels.filter((l)=>l.source === 'Structure')
    };
}
function buildPlan(side, last, atrL, z, support, resistance, levels, choppy, intraday) {
    if (choppy || !(atrL > 0)) return null;
    const bull = side === 'bull', sg = bull ? 1 : -1;
    const entry = z ? bull ? Math.min(last, z.top) : Math.max(last, z.bottom) : last;
    const invalidation = z ? bull ? z.bottom : z.top : bull ? support : resistance;
    const sl = invalidation - sg * 0.2 * atrL;
    const risk = (entry - sl) * sg;
    if (!(risk > 0.15 * atrL) || risk > 4 * atrL) return null; // degenerate or too wide to be a sensible trade
    const R = (p)=>(p - entry) * sg / risk;
    const cands = levels.filter((l)=>Number.isFinite(l.price) && R(l.price) > 0 && R(l.price) <= 8).sort((a, b)=>R(a.price) - R(b.price)).filter((l, k, arr)=>k === 0 || Math.abs(l.price - arr[k - 1].price) > 0.25 * atrL);
    const tps = [];
    let floor = 1;
    for(let k = 0; k < 3; k++){
        const minR = Math.max(k + 1, floor);
        // snap to a real level only if it sits within +1.25R of the required multiple; otherwise use the exact R-multiple
        const hit = cands.find((l)=>R(l.price) >= minR && R(l.price) <= minR + 1.25);
        const tp = hit ? {
            price: hit.price,
            r: R(hit.price),
            source: hit.source
        } : {
            price: entry + sg * minR * risk,
            r: minR,
            source: 'R-multiple'
        };
        tps.push(tp);
        floor = tp.r + 0.5;
    }
    const inZone = z ? last <= z.top + 0.1 * atrL && last >= z.bottom - 0.1 * atrL : true;
    const distPct = Math.abs(last - entry) / last * 100;
    const fmt = (x)=>x.toFixed(2);
    const exitRules = [
        `Book 50% at TP1 (${fmt(tps[0].price)}) and move the stop to entry.`,
        `Book 30% at TP2 (${fmt(tps[1].price)}) and trail the stop to TP1.`,
        `Exit the final 20% at TP3 (${fmt(tps[2].price)}).`,
        `Invalidation: exit if a candle closes ${bull ? 'below' : 'above'} ${fmt(invalidation)}, even before the stop.`,
        intraday ? 'Square off anything still open by 15:15 IST.' : 'Exit if TP1 is not reached within 10 sessions.',
        'Skip the trade if price gaps beyond the stop.'
    ];
    return {
        side,
        entry,
        sl,
        target: tps[0].price,
        rr: tps[0].r,
        risk,
        riskPct: risk / entry * 100,
        tps,
        trigger: inZone ? 'at-entry' : 'pullback',
        distPct,
        invalidation,
        validity: intraday ? 'Pending entry valid until 15:15 IST today' : 'Pending entry valid for 3 sessions',
        exitRules
    };
}
;
}),
"[project]/lib/snapshot.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getChart",
    ()=>getChart,
    "getScan",
    ()=>getScan,
    "getTop",
    ()=>getTop,
    "initialChart",
    ()=>initialChart,
    "initialScan",
    ()=>initialScan,
    "initialTop",
    ()=>initialTop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vercel$2f$functions$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@vercel/functions/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scanner$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/scanner.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/instruments.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pipeline$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pipeline.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/upstox.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/context.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/model.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/scan-health.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/refresh-policy.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-rsc] (ecmascript)");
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
;
/**
 * Shared snapshots in the Next.js Data Cache: every server instance (including brand-new cold ones)
 * gets the latest result instantly; when it is older than `revalidate`, Next.js serves the stale copy
 * and recomputes in the background (stale-while-revalidate).
 */ const sleep = (ms)=>new Promise((r)=>setTimeout(()=>r(undefined), ms));
const isProductionBuild = process.env.NEXT_PHASE === 'phase-production-build';
async function viaCache(key, revalidate, fn) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["unstable_cache"])(fn, [
        'stoclio-snap-v8',
        ...key
    ], {
        revalidate
    })();
}
/** Resolve within `waitMs` or return null; unfinished work keeps running and lands in the cache. */ async function within(p, waitMs) {
    const safe = p.catch(()=>null);
    const r = await Promise.race([
        safe,
        sleep(waitMs)
    ]);
    if (r === undefined) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vercel$2f$functions$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waitUntil"])(safe);
        return null;
    }
    return r;
}
const getScan = (tf)=>viaCache([
        'scan',
        tf
    ], (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scanCacheSeconds"])(tf, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMarketOpen"])()), ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scanner$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scan"])(tf)).then((result)=>{
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasMinimumScanCoverage"])(result.scanned, result.total)) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UpstoxError"]('Market scan is incomplete because market-data coverage is too low. Please retry shortly.', 503);
        }
        return result;
    });
const initialScan = (tf, waitMs = 450)=>isProductionBuild ? Promise.resolve(null) : within(getScan(tf), waitMs);
const getTop = (tf = '15m')=>viaCache([
        'top',
        tf
    ], (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["scanCacheSeconds"])(tf, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMarketOpen"])()), async ()=>{
        const s = await getScan(tf);
        const row = s.rows.filter((x)=>x.bias !== 'neutral' && !x.choppy && x.zone && !x.ctx.flags.ban).sort((a, b)=>b.rank - a.rank)[0] ?? null;
        if (!row) return {
            tf,
            row: null,
            candles: [],
            analysis: null,
            at: s.at
        };
        const inst = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findSymbol"])(row.symbol);
        let candles = [];
        if (inst) {
            const candleWork = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getCandles"])(inst.key, tf).catch((error)=>{
                console.error('[stoclio] homepage chart candles unavailable', {
                    symbol: row.symbol,
                    tf,
                    error
                });
                return [];
            });
            const result = await within(candleWork, 8000);
            if (result === null) console.error('[stoclio] homepage chart candles timed out', {
                symbol: row.symbol,
                tf
            });
            else candles = result.slice(-120);
        }
        return {
            tf,
            row,
            candles,
            analysis: null,
            at: s.at
        };
    });
const initialTop = (tf = '15m', waitMs = 450)=>isProductionBuild ? Promise.resolve(null) : within(getTop(tf), waitMs);
async function buildChart(symbol, tf) {
    let inst = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$instruments$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["findSymbol"])(symbol).catch(()=>null);
    if (!inst) inst = {
        symbol: symbol.toUpperCase(),
        name: symbol.toUpperCase(),
        key: '',
        lot: 0,
        futKey: null,
        futExpiry: null
    };
    const [r, dailyHistory] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pipeline$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["analyzeSymbol"])(inst, tf),
        tf === '1d' && inst.key ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDailyHistory"])(inst.key).catch(()=>null) : Promise.resolve(null)
    ]);
    const candles = dailyHistory ? Array.from(new Map([
        ...dailyHistory,
        ...r.candles
    ].map((c)=>[
            c.t,
            c
        ])).values()).sort((a, b)=>a.t - b.t).slice(-2600) : r.candles.slice(-600);
    return {
        symbol: inst.symbol,
        name: inst.name,
        lot: inst.lot,
        tf,
        candles,
        analysis: r.analysis ? {
            ...r.analysis,
            planLevels: []
        } : null,
        ctx: r.ctx,
        quote: r.quote,
        regime: r.regime ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$context$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["publicRegime"])(r.regime) : null,
        model: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$model$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["modelInfo"])(tf),
        at: Date.now()
    };
}
const getChart = (symbol, tf)=>viaCache([
        tf === '1d' ? 'chart-daily-10y-fno-v3' : 'chart-fno-v2',
        symbol,
        tf
    ], (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["chartCacheSeconds"])(tf), ()=>buildChart(symbol, tf));
const initialChart = (symbol, tf, waitMs = 600)=>isProductionBuild ? Promise.resolve(null) : within(getChart(symbol, tf), waitMs);
}),
"[project]/lib/time.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fmtIST",
    ()=>fmtIST,
    "hasMarketSessionStartedToday",
    ()=>hasMarketSessionStartedToday,
    "isMarketOpen",
    ()=>isMarketOpen,
    "istDate",
    ()=>istDate,
    "istDateMinus",
    ()=>istDateMinus,
    "istDayNum",
    ()=>istDayNum
]);
const IST = 19800000;
function istDate(d = new Date()) {
    return new Date(d.getTime() + IST).toISOString().slice(0, 10);
}
function istDateMinus(days, from = Date.now()) {
    return istDate(new Date(from - days * 86400000));
}
const istDayNum = (t)=>Math.floor((t + IST) / 86400000);
function hasMarketSessionStartedToday(d = new Date()) {
    const x = new Date(d.getTime() + IST);
    const day = x.getUTCDay();
    return day > 0 && day < 6 && x.getUTCHours() * 60 + x.getUTCMinutes() >= 555;
}
function isMarketOpen(d = new Date()) {
    const x = new Date(d.getTime() + IST);
    const day = x.getUTCDay();
    if (day === 0 || day === 6) return false;
    const m = x.getUTCHours() * 60 + x.getUTCMinutes();
    return m >= 555 && m <= 930; // 09:15 - 15:30 IST
}
function fmtIST(t, withDate = false) {
    return new Date(t).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        ...withDate ? {
            day: '2-digit',
            month: 'short'
        } : {}
    });
}
}),
"[project]/lib/types.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "INTRADAY_MINUTES",
    ()=>INTRADAY_MINUTES,
    "TIMEFRAMES",
    ()=>TIMEFRAMES,
    "TIMEFRAME_DURATION_MS",
    ()=>TIMEFRAME_DURATION_MS,
    "isTimeframe",
    ()=>isTimeframe
]);
const TIMEFRAMES = [
    '5m',
    '15m',
    '30m',
    '1h',
    '4h',
    '1d'
];
const INTRADAY_MINUTES = {
    '5m': 5,
    '15m': 15,
    '30m': 30,
    '1h': 60,
    '4h': 240
};
const TIMEFRAME_DURATION_MS = {
    '5m': 300_000,
    '15m': 900_000,
    '30m': 1_800_000,
    '1h': 3_600_000,
    '4h': 14_400_000,
    '1d': 86_400_000
};
const isTimeframe = (x)=>typeof x === 'string' && TIMEFRAMES.includes(x);
}),
"[project]/lib/upstox.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UpstoxError",
    ()=>UpstoxError,
    "get",
    ()=>get,
    "getCandles",
    ()=>getCandles,
    "getDaily",
    ()=>getDaily,
    "getDailyHistory",
    ()=>getDailyHistory,
    "getHistory",
    ()=>getHistory,
    "getMarketFeedUrl",
    ()=>getMarketFeedUrl,
    "getOptionChain",
    ()=>getOptionChain,
    "getOptionContracts",
    ()=>getOptionContracts,
    "getOptionWalls",
    ()=>getOptionWalls,
    "getPrevFutOi",
    ()=>getPrevFutOi,
    "getQuotes",
    ()=>getQuotes,
    "getToday5m",
    ()=>getToday5m,
    "patchLast",
    ()=>patchLast,
    "retryAfterMs",
    ()=>retryAfterMs,
    "retryDelay",
    ()=>retryDelay
]);
/** Upstox REST client: rate-limited, cached. Token is read server-side only. */ var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ratelimit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ratelimit.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cache.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/indicators.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$provider$2d$cooldown$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/provider-cooldown.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$platform$2d$health$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/platform-health.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/refresh-policy.ts [app-rsc] (ecmascript)");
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
const BASE = 'https://api.upstox.com';
const MAX_RETRY_AFTER_MS = 5000;
class UpstoxError extends Error {
    status;
    retryAfterSeconds;
    constructor(message, status = 502, retryAfterSeconds){
        super(message), this.status = status, this.retryAfterSeconds = retryAfterSeconds;
    }
}
function retryAfterMs(header, now = Date.now()) {
    const seconds = header ? Number(header) : NaN;
    const date = header && !Number.isFinite(seconds) ? Date.parse(header) : NaN;
    return Number.isFinite(seconds) ? Math.max(0, seconds * 1000) : Number.isFinite(date) ? Math.max(0, date - now) : 0;
}
function retryDelay(header, attempt, now = Date.now()) {
    const retryAfter = retryAfterMs(header, now);
    if (retryAfter > MAX_RETRY_AFTER_MS) return null;
    return Math.max(retryAfter, Math.min(1000 * 2 ** attempt, MAX_RETRY_AFTER_MS));
}
function sharedData(key, revalidate, load) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["unstable_cache"])(load, [
        'stoclio-v6',
        key
    ], {
        revalidate
    })();
}
function token() {
    const t = process.env.MARKET_DATA_ACCESS_TOKEN ?? process.env.UPSTOX_ACCESS_TOKEN;
    if (!t) throw new UpstoxError('Live market data is not configured on the server.', 503);
    return t;
}
async function get(bucket, path, attempt = 0) {
    const startedAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$platform$2d$health$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["providerRequestStarted"])();
    let cooldownMs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$provider$2d$cooldown$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["providerCooldownRemainingMs"])(bucket);
    if (cooldownMs > 0) throw rateLimitedError(cooldownMs);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ratelimit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["acquire"])(bucket);
    cooldownMs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$provider$2d$cooldown$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["providerCooldownRemainingMs"])(bucket);
    if (cooldownMs > 0) throw rateLimitedError(cooldownMs);
    const res = await fetch(BASE + path, {
        headers: {
            Authorization: `Bearer ${token()}`,
            Accept: 'application/json'
        },
        cache: 'no-store',
        signal: AbortSignal.timeout(15000)
    });
    if (res.status === 429) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$platform$2d$health$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["providerRequestFailed"])(bucket);
        const retryHeader = res.headers.get('retry-after');
        const providerDelayMs = retryAfterMs(retryHeader);
        if (providerDelayMs > 0) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$provider$2d$cooldown$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["markProviderCooldown"])(bucket, providerDelayMs);
        const backoff = attempt < 3 ? retryDelay(retryHeader, attempt) : null;
        if (backoff != null) {
            await new Promise((r)=>setTimeout(r, backoff + Math.random() * 250));
            return get(bucket, path, attempt + 1);
        }
        console.error(`[stoclio] provider rate limit requires a longer cooldown for ${path.split('?')[0]}`);
        cooldownMs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$provider$2d$cooldown$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["providerCooldownRemainingMs"])(bucket) || providerDelayMs;
        throw new UpstoxError('Market data is rate-limited right now. Please retry shortly.', 503, Math.ceil(cooldownMs / 1000) || undefined);
    }
    if (!res.ok) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$platform$2d$health$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["providerRequestFailed"])(bucket);
        if (res.status === 401) {
            console.error('[stoclio] data provider rejected the access token (401)');
            throw new UpstoxError('Live market data connection needs to be renewed.', 503);
        }
        console.error(`[stoclio] data provider HTTP ${res.status} for ${path.split('?')[0]}`);
        throw new UpstoxError('Live market data is temporarily unavailable. Please retry shortly.', 502);
    }
    function rateLimitedError(retryMs) {
        return new UpstoxError('Market data is rate-limited right now. Please retry shortly.', 503, Math.ceil(retryMs / 1000) || undefined);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$platform$2d$health$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["providerRequestSucceeded"])(bucket, startedAt);
    return res.json();
}
function parse(raw) {
    const arr = raw?.data?.candles ?? [];
    return arr.map((r)=>({
            t: Date.parse(r[0]),
            o: +r[1],
            h: +r[2],
            l: +r[3],
            c: +r[4],
            v: +r[5] || 0,
            oi: r[6] != null ? +r[6] : undefined
        })).filter((c)=>Number.isFinite(c.t) && c.t > 0 && [
            c.o,
            c.h,
            c.l,
            c.c
        ].every((p)=>Number.isFinite(p) && p > 0) && c.h >= Math.max(c.o, c.c, c.l) && c.l <= Math.min(c.o, c.c, c.h)).sort((a, b)=>a.t - b.t);
}
const enc = encodeURIComponent;
/** Raw range fetch from the historical API, windowed to Upstox's per-request limits. */ async function fetchHistory(key, unit, interval, days) {
    const win = unit === 'days' ? 3600 : unit === 'hours' ? 85 : interval <= 15 ? 28 : 85;
    const out = new Map();
    let end = Date.now();
    let remaining = days;
    while(remaining > 0){
        const span = Math.min(win, remaining);
        const raw = await get('historical', `/v3/historical-candle/${enc(key)}/${unit}/${interval}/${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])(new Date(end))}/${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDateMinus"])(span - 1, end)}`);
        for (const c of parse(raw))out.set(c.t, c);
        end -= span * 86400000;
        remaining -= span;
    }
    return Array.from(out.values()).sort((a, b)=>a.t - b.t);
}
function getHistory(key, unit, interval, days) {
    const id = `history:${key}:${unit}:${interval}:${days}:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])()}`;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(id, 20 * 3600000, ()=>sharedData(id, 72000, ()=>fetchHistory(key, unit, interval, days)));
}
/** History up to yesterday: cached for the whole IST day (1 request per stock per day). */ function dayHistory(key, unit, interval, days) {
    const id = `hist:${key}:${unit}:${interval}:${days}:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])()}`;
    const load = async ()=>{
        const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDayNum"])(Date.now());
        return (await getHistory(key, unit, interval, days)).filter((c)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDayNum"])(c.t) < today);
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(id, 20 * 3600000, ()=>sharedData(id, 72000, load));
}
function getToday5m(key, ttl = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TODAY_5M_CACHE_MS"]) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasMarketSessionStartedToday"])()) return Promise.resolve([]);
    const id = `intra5:${key}:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])()}`;
    const cacheTtl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["today5mCacheMs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMarketOpen"])(), ttl);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(id, cacheTtl, ()=>sharedData(id, Math.ceil(cacheTtl / 1000), async ()=>parse(await get('intraday', `/v3/historical-candle/intraday/${enc(key)}/minutes/5`))));
}
const getDaily = (key)=>dayHistory(key, 'days', 1, 420);
const getDailyHistory = (key)=>dayHistory(key, 'days', 1, 3650);
async function getCandles(key, tf, todayTtl) {
    if (tf === '1d') return getDaily(key);
    const historyDays = tf === '4h' ? 56 : 28;
    const [hist, today] = await Promise.all([
        dayHistory(key, 'minutes', 5, historyDays),
        getToday5m(key, todayTtl).catch((error)=>{
            console.error('[stoclio] 5-minute intraday candles unavailable', {
                key,
                error
            });
            return [];
        })
    ]);
    const m = new Map();
    for (const c of hist)m.set(c.t, c);
    for (const c of today)m.set(c.t, c);
    const five = Array.from(m.values()).sort((a, b)=>a.t - b.t);
    if (tf === '5m') return five.slice(-1200);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["resample"])(five, (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["intradayBucket"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTRADAY_MINUTES"][tf] * 60000));
}
function patchLast(c, ltp, tf, dayOhlc, now = Date.now()) {
    if (!ltp || !c.length) return c;
    const out = c.slice();
    if (tf === '1d') {
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hasMarketSessionStartedToday"])(new Date(now))) return out;
        const last = out[out.length - 1];
        const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDayNum"])(now);
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDayNum"])(last.t) < today && dayOhlc && dayOhlc.o > 0) out.push({
            t: Date.parse((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])(new Date(now)) + 'T00:00:00+05:30'),
            o: dayOhlc.o,
            h: Math.max(dayOhlc.h, ltp),
            l: Math.min(dayOhlc.l, ltp),
            c: ltp,
            v: dayOhlc.v
        });
        else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDayNum"])(last.t) === today) out[out.length - 1] = {
            ...last,
            c: ltp,
            h: Math.max(last.h, ltp),
            l: Math.min(last.l, ltp)
        };
        return out;
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMarketOpen"])(new Date(now))) return out;
    const last = out[out.length - 1];
    const bucket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["intradayBucket"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["INTRADAY_MINUTES"][tf] * 60000);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDayNum"])(last.t) !== (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDayNum"])(now) || bucket(last.t) !== bucket(now)) return out;
    out[out.length - 1] = {
        ...last,
        c: ltp,
        h: Math.max(last.h, ltp),
        l: Math.min(last.l, ltp)
    };
    return out;
}
const nonNegative = (value)=>{
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? n : 0;
};
async function fetchQuotes(keys) {
    const out = new Map();
    for(let i = 0; i < keys.length; i += 450){
        const chunk = keys.slice(i, i + 450);
        const raw = await get('quotes', `/v2/market-quote/quotes?instrument_key=${chunk.map(enc).join(',')}`);
        const data = raw?.data ?? {};
        const receivedAt = Date.now();
        for (const k of Object.keys(data)){
            const q = data[k];
            const token = typeof q.instrument_token === 'string' ? q.instrument_token : k;
            const ltp = Number(q.last_price), change = Number(q.net_change ?? 0), prev = ltp - change;
            if (!Number.isFinite(ltp) || ltp <= 0 || !Number.isFinite(change) || !Number.isFinite(prev) || prev <= 0) continue;
            const reported = Number(q.exchange_timestamp ?? q.timestamp ?? q.last_trade_time ?? 0);
            const providerTimestamp = Number.isFinite(reported) && reported > 0 ? reported > 10_000_000_000 ? reported : reported * 1000 : null;
            const quote = {
                key: k,
                ltp,
                change,
                changePct: change / prev * 100,
                open: nonNegative(q.ohlc?.open),
                high: nonNegative(q.ohlc?.high),
                low: nonNegative(q.ohlc?.low),
                prevClose: prev,
                volume: nonNegative(q.volume),
                oi: nonNegative(q.oi),
                receivedAt,
                providerTimestamp
            };
            out.set(k, quote);
            if (token !== k) out.set(token, {
                ...quote,
                key: token
            });
        }
    }
    return out;
}
async function getQuotes(keys, ttl = 4000) {
    const sorted = Array.from(new Set(keys)).sort();
    const id = `quotes:${ttl}:${(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHash"])('sha256').update(sorted.join(',')).digest('hex')}`;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(id, ttl, async ()=>{
        const rows = await sharedData(id, Math.max(1, Math.ceil(ttl / 1000)), async ()=>Array.from((await fetchQuotes(sorted)).values()));
        return new Map(rows.map((quote)=>[
                quote.key,
                quote
            ]));
    });
}
async function getMarketFeedUrl() {
    const raw = await get('marketfeed', '/v3/feed/market-data-feed/authorize');
    const value = raw?.data?.authorized_redirect_uri;
    if (typeof value !== 'string') throw new UpstoxError('Upstox did not return a market-feed URL.', 502);
    let url;
    try {
        url = new URL(value);
    } catch  {
        throw new UpstoxError('Upstox returned an invalid market-feed URL.', 502);
    }
    if (url.protocol !== 'wss:' || !/(^|\.)upstox\.com$/i.test(url.hostname)) {
        throw new UpstoxError('Upstox returned an untrusted market-feed URL.', 502);
    }
    return url.toString();
}
function getOptionWalls(underlyingKey) {
    const id = `oc:${underlyingKey}`;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(id, 600000, ()=>sharedData(id, 600, async ()=>{
            const raw = await get('optionchain', `/v2/option/chain?instrument_key=${enc(underlyingKey)}&expiry_date=current_month`);
            const rows = raw?.data ?? [];
            if (!rows.length) return null;
            const spot = +rows[0].underlying_spot_price;
            const strikes = rows.map((r)=>({
                    k: +r.strike_price,
                    cOi: +(r.call_options?.market_data?.oi ?? 0),
                    cPrev: +(r.call_options?.market_data?.prev_oi ?? 0),
                    cIv: +(r.call_options?.option_greeks?.iv ?? 0),
                    pOi: +(r.put_options?.market_data?.oi ?? 0),
                    pPrev: +(r.put_options?.market_data?.prev_oi ?? 0),
                    pIv: +(r.put_options?.option_greeks?.iv ?? 0)
                })).filter((s)=>Number.isFinite(s.k)).sort((a, b)=>a.k - b.k);
            const above = strikes.filter((s)=>s.k >= spot), below = strikes.filter((s)=>s.k <= spot);
            const cw = above.reduce((m, s)=>!m || s.cOi > m.cOi ? s : m, null);
            const pw = below.reduce((m, s)=>!m || s.pOi > m.pOi ? s : m, null);
            const tC = strikes.reduce((a, s)=>a + s.cOi, 0), tP = strikes.reduce((a, s)=>a + s.pOi, 0);
            let maxPain = null, best = Infinity;
            for (const K of strikes){
                let pain = 0;
                for (const s of strikes)pain += s.cOi * Math.max(0, K.k - s.k) + s.pOi * Math.max(0, s.k - K.k);
                if (pain < best) {
                    best = pain;
                    maxPain = K.k;
                }
            }
            const atm = strikes.reduce((m, s)=>Math.abs(s.k - spot) < Math.abs(m.k - spot) ? s : m, strikes[0]);
            const ivs = [
                atm.cIv,
                atm.pIv
            ].filter((v)=>v > 0);
            return {
                expiry: String(rows[0].expiry ?? ''),
                spot,
                callWall: cw && cw.cOi > 0 ? cw.k : null,
                callWallOi: cw?.cOi ?? 0,
                putWall: pw && pw.pOi > 0 ? pw.k : null,
                putWallOi: pw?.pOi ?? 0,
                pcr: tC ? tP / tC : null,
                maxPain,
                atmIv: ivs.length ? ivs.reduce((a, b)=>a + b, 0) / ivs.length : null,
                topCalls: [
                    ...strikes
                ].sort((a, b)=>b.cOi - a.cOi).slice(0, 3).map((s)=>({
                        strike: s.k,
                        oi: s.cOi,
                        chgOi: s.cOi - s.cPrev
                    })),
                topPuts: [
                    ...strikes
                ].sort((a, b)=>b.pOi - a.pOi).slice(0, 3).map((s)=>({
                        strike: s.k,
                        oi: s.pOi,
                        chgOi: s.pOi - s.pPrev
                    }))
            };
        }));
}
function getOptionContracts(underlyingKey) {
    const id = `option-contracts:${underlyingKey}`;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(id, 6 * 3600000, ()=>sharedData(id, 21600, async ()=>{
            const raw = await get('optionchain', `/v2/option/contract?instrument_key=${enc(underlyingKey)}`);
            const rows = Array.isArray(raw?.data) ? raw.data : [];
            const contracts = [];
            for (const value of rows){
                if (!value || typeof value !== 'object') continue;
                const row = value;
                const expiry = typeof row.expiry === 'string' ? row.expiry : '';
                const strike = Number(row.strike_price);
                const key = typeof row.instrument_key === 'string' ? row.instrument_key : '';
                const right = row.instrument_type;
                const lotSize = Number(row.lot_size);
                if (!/^\d{4}-\d{2}-\d{2}$/.test(expiry) || !Number.isFinite(strike) || strike <= 0 || !key.startsWith('NSE_FO|') || right !== 'CE' && right !== 'PE') continue;
                contracts.push({
                    expiry,
                    strike,
                    key,
                    right: right,
                    symbol: typeof row.trading_symbol === 'string' ? row.trading_symbol : key,
                    lotSize: Number.isFinite(lotSize) ? lotSize : 0
                });
            }
            return contracts.sort((a, b)=>a.expiry.localeCompare(b.expiry) || a.strike - b.strike || a.right.localeCompare(b.right));
        }));
}
function getOptionChain(underlyingKey, expiry) {
    const ttl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMarketOpen"])() ? 5000 : 60000;
    const id = `option-chain:${underlyingKey}:${expiry}`;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(id, ttl, ()=>sharedData(id, Math.ceil(ttl / 1000), async ()=>({
                raw: await get('optionchain', `/v2/option/chain?instrument_key=${enc(underlyingKey)}&expiry_date=${enc(expiry)}`),
                at: Date.now()
            })));
}
function getPrevFutOi(futKey) {
    const id = `prevoi:${futKey}:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])()}`;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])(id, 20 * 3600000, ()=>sharedData(id, 72000, async ()=>{
            const raw = await get('historical', `/v3/historical-candle/${enc(futKey)}/days/1/${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDate"])()}/${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDateMinus"])(12)}`);
            const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDayNum"])(Date.now());
            const prior = parse(raw).filter((c)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["istDayNum"])(c.t) < today && c.oi != null);
            return prior.length ? prior[prior.length - 1].oi : null;
        }));
}
}),
"[project]/lib/yahoo.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "yahooCandles",
    ()=>yahooCandles,
    "yahooQuote",
    ()=>yahooQuote,
    "yahooQuotes",
    ()=>yahooQuotes
]);
const chartUrl = (symbol)=>`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1m&range=1d`;
async function yahooQuote(symbol) {
    const response = await fetch(chartUrl(symbol), {
        cache: 'no-store',
        signal: AbortSignal.timeout(10000),
        headers: {
            'User-Agent': 'Mozilla/5.0',
            Accept: 'application/json'
        }
    });
    if (!response.ok) return null;
    const payload = await response.json();
    const result = payload.chart?.result?.[0];
    const meta = result?.meta;
    const ltp = Number(meta?.regularMarketPrice);
    if (!Number.isFinite(ltp) || ltp <= 0) return null;
    const previous = Number(meta?.chartPreviousClose ?? meta?.previousClose);
    const changePct = Number.isFinite(previous) && previous > 0 ? (ltp - previous) / previous * 100 : 0;
    const timestamps = result?.timestamp ?? [];
    const reported = Number(meta?.regularMarketTime ?? timestamps.at(-1) ?? 0);
    return {
        ltp,
        changePct,
        providerTimestamp: reported > 0 ? reported * 1000 : null,
        receivedAt: Date.now()
    };
}
async function yahooQuotes(symbols) {
    const entries = await Promise.all(Array.from(new Set(symbols)).map(async (symbol)=>[
            symbol,
            await yahooQuote(symbol)
        ]));
    return new Map(entries.filter((entry)=>entry[1] != null));
}
async function yahooCandles(symbol, timeframe) {
    const config = timeframe === '1d' ? {
        range: '10y',
        interval: '1d'
    } : timeframe === '5m' ? {
        range: '5d',
        interval: '5m'
    } : timeframe === '15m' ? {
        range: '1mo',
        interval: '15m'
    } : timeframe === '30m' ? {
        range: '3mo',
        interval: '30m'
    } : timeframe === '1h' || timeframe === '4h' ? {
        range: '3mo',
        interval: '60m'
    } : {
        range: '3mo',
        interval: '60m'
    };
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=${config.interval}&range=${config.range}`;
    const response = await fetch(url, {
        cache: 'no-store',
        signal: AbortSignal.timeout(15000),
        headers: {
            'User-Agent': 'Mozilla/5.0',
            Accept: 'application/json'
        }
    });
    if (!response.ok) return [];
    const payload = await response.json();
    const result = payload.chart?.result?.[0];
    const quote = result?.indicators?.quote?.[0];
    if (!result?.timestamp || !quote) return [];
    const candles = result.timestamp.flatMap((timestamp, i)=>{
        const o = quote.open?.[i], h = quote.high?.[i], l = quote.low?.[i], c = quote.close?.[i];
        if (![
            o,
            h,
            l,
            c
        ].every((value)=>typeof value === 'number' && Number.isFinite(value))) return [];
        return [
            {
                t: timestamp * 1000,
                o: o,
                h: h,
                l: l,
                c: c,
                v: Number(quote.volume?.[i] ?? 0)
            }
        ];
    });
    if (timeframe !== '4h') return candles;
    const buckets = new Map();
    for (const candle of candles){
        const d = new Date(candle.t);
        const start = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), d.getUTCHours() >= 12 ? 12 : 8);
        const existing = buckets.get(start);
        if (!existing) buckets.set(start, candle);
        else buckets.set(start, {
            t: existing.t,
            o: existing.o,
            h: Math.max(existing.h, candle.h),
            l: Math.min(existing.l, candle.l),
            c: candle.c,
            v: existing.v + candle.v
        });
    }
    return Array.from(buckets.values()).sort((a, b)=>a.t - b.t);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0xg94hqfl016d._.js.map