module.exports = [
"[project]/app/board/BoardClient.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BoardClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TimeframeProvider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/useScan.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TfSwitch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TfSwitch.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveBadge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/LiveBadge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Distribution$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Distribution.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$MarketUniverse3D$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/MarketUniverse3D.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScanOverview$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ScanOverview.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/fmt.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Context.tsx [app-ssr] (ecmascript)");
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
;
;
;
function Tile({ r, i, side, live, tf }) {
    const ch = live?.changePct ?? r.changePct;
    const color = side === 'bull' ? 'var(--bull)' : 'var(--bear)';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rank",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "n",
                children: String(i + 1).padStart(2, '0')
            }, void 0, false, {
                fileName: "[project]/app/board/BoardClient.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: `/chart/${encodeURIComponent(r.symbol)}?tf=${tf}`,
                className: `tile ${i === 0 ? side === 'bull' ? 'top-bull' : 'top-bear' : ''}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sym",
                        children: r.symbol
                    }, void 0, false, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono",
                        style: {
                            textAlign: 'right'
                        },
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(live?.ltp ?? r.ltp)
                    }, void 0, false, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `mono ${ch != null && ch >= 0 ? 'bull' : 'bear'}`,
                        style: {
                            fontSize: 13
                        },
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(ch)
                    }, void 0, false, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono dim",
                        style: {
                            fontSize: 12,
                            textAlign: 'right'
                        },
                        children: r.zone ? `Order block ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.zone.bottom)}–${(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.zone.top)}` : 'No active order block'
                    }, void 0, false, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "bar",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                width: `${r.score}%`,
                                background: `linear-gradient(90deg, ${color}, #38bdf8)`
                            }
                        }, void 0, false, {
                            fileName: "[project]/app/board/BoardClient.tsx",
                            lineNumber: 31,
                            columnNumber: 31
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CtxChips"], {
                        c: r.ctx
                    }, void 0, false, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    r.plan && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mono dim",
                        style: {
                            fontSize: 11,
                            gridColumn: '1/-1'
                        },
                        children: [
                            "Entry ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.plan.entry),
                            " · Stop loss ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.plan.sl),
                            " · Targets ",
                            r.plan.tps.map((t)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(t.price)).join(' / '),
                            " · Score ",
                            r.score
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 33,
                        columnNumber: 20
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/board/BoardClient.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/board/BoardClient.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
function BoardClient({ initial = null }) {
    const [tf, setTf] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTimeframe"])();
    const [view3d, setView3d] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const { data, error, loading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScan"])(tf, initial);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const rows = data?.rows ?? [];
    // ranked by score × proximity to the order block; banned stocks never appear in the top lists
    const pick = (b)=>rows.filter((r)=>r.bias === b && !r.choppy && r.zone && !r.ctx.flags.ban).sort((a, x)=>x.rank - a.rank).slice(0, 20);
    const bulls = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>pick('bullish'), [
        rows
    ]); // eslint-disable-line react-hooks/exhaustive-deps
    const bears = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>pick('bearish'), [
        rows
    ]); // eslint-disable-line react-hooks/exhaustive-deps
    const live = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLiveQuotes"])([
        ...bulls,
        ...bears
    ].map((r)=>r.symbol));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "container",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "page-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "grad",
                                    children: "Liquidity Board"
                                }, void 0, false, {
                                    fileName: "[project]/app/board/BoardClient.tsx",
                                    lineNumber: 56,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 56,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "muted",
                                style: {
                                    marginTop: 6
                                },
                                children: "Highest-ranked order-block setups across active NSE F&O securities, refreshed during market sessions."
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 57,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "toolbar",
                        children: [
                            data && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ModelBadge"], {
                                fitted: data.model.fitted,
                                trainedAt: data.model.trainedAt
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 59,
                                columnNumber: 43
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EnrichmentCoverage"], {
                                enrichment: data?.enrichment
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 59,
                                columnNumber: 118
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$LiveBadge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                at: data?.quoteAt === undefined ? data?.at : data.quoteAt,
                                coverage: data?.quoteCoverage,
                                scanCoverage: data?.scanCoverage,
                                sampleLabel: "Quotes sampled"
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 59,
                                columnNumber: 170
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScanDiagnostics"], {
                                data: data
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 59,
                                columnNumber: 336
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TfSwitch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                value: tf,
                                onChange: setTf
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 59,
                                columnNumber: 367
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/board/BoardClient.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Context$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RegimeBar"], {
                r: data?.regime ?? null
            }, void 0, false, {
                fileName: "[project]/app/board/BoardClient.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            data && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ScanOverview$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                data: data
            }, void 0, false, {
                fileName: "[project]/app/board/BoardClient.tsx",
                lineNumber: 62,
                columnNumber: 16
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "notice err",
                style: {
                    marginBottom: 20
                },
                children: [
                    "⚠ ",
                    error,
                    data ? ' Showing the last available scan.' : ''
                ]
            }, void 0, true, {
                fileName: "[project]/app/board/BoardClient.tsx",
                lineNumber: 64,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card",
                style: {
                    padding: 'var(--card-padding)',
                    marginBottom: 20
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "seg",
                        style: {
                            marginBottom: 12
                        },
                        role: "tablist",
                        "aria-label": "Distribution view",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: view3d ? 'on' : '',
                                onClick: ()=>setView3d(true),
                                "aria-selected": view3d,
                                role: "tab",
                                children: "3D universe"
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: !view3d ? 'on' : '',
                                onClick: ()=>setView3d(false),
                                "aria-selected": !view3d,
                                role: "tab",
                                children: "Dot plot"
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    loading && !data ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "skeleton",
                        style: {
                            height: view3d ? 480 : 220
                        }
                    }, void 0, false, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 71,
                        columnNumber: 29
                    }, this) : view3d ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$MarketUniverse3D$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        rows: rows,
                        tf: tf,
                        height: 480
                    }, void 0, false, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 72,
                        columnNumber: 22
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Distribution$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        rows: rows,
                        onPick: (s)=>router.push(`/chart/${encodeURIComponent(s)}?tf=${tf}`)
                    }, void 0, false, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 73,
                        columnNumber: 13
                    }, this),
                    loading && !data && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "dim",
                        style: {
                            marginTop: 10,
                            fontSize: 13
                        },
                        children: [
                            "Loading the verified ",
                            tf.toUpperCase(),
                            " market snapshot…"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 74,
                        columnNumber: 30
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/board/BoardClient.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "board",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card",
                        style: {
                            padding: 'var(--card-padding)'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "bull",
                                style: {
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    marginBottom: 14
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "trend-up",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/app/board/BoardClient.tsx",
                                        lineNumber: 79,
                                        columnNumber: 108
                                    }, this),
                                    "Bullish setups — highest-ranked first"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 79,
                                columnNumber: 11
                            }, this),
                            loading && !data ? Array.from({
                                length: 6
                            }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "skeleton",
                                    style: {
                                        height: 62,
                                        marginBottom: 10
                                    }
                                }, i, false, {
                                    fileName: "[project]/app/board/BoardClient.tsx",
                                    lineNumber: 80,
                                    columnNumber: 71
                                }, this)) : bulls.length ? bulls.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tile, {
                                    r: r,
                                    i: i,
                                    side: "bull",
                                    live: live[r.symbol],
                                    tf: tf
                                }, r.symbol, false, {
                                    fileName: "[project]/app/board/BoardClient.tsx",
                                    lineNumber: 81,
                                    columnNumber: 50
                                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "muted",
                                children: "No qualifying bullish setups are currently available."
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 82,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card",
                        style: {
                            padding: 'var(--card-padding)'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "bear",
                                style: {
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    marginBottom: 14
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "trend-down",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/app/board/BoardClient.tsx",
                                        lineNumber: 85,
                                        columnNumber: 108
                                    }, this),
                                    "Bearish setups — highest-ranked first"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this),
                            loading && !data ? Array.from({
                                length: 6
                            }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "skeleton",
                                    style: {
                                        height: 62,
                                        marginBottom: 10
                                    }
                                }, i, false, {
                                    fileName: "[project]/app/board/BoardClient.tsx",
                                    lineNumber: 86,
                                    columnNumber: 71
                                }, this)) : bears.length ? bears.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Tile, {
                                    r: r,
                                    i: i,
                                    side: "bear",
                                    live: live[r.symbol],
                                    tf: tf
                                }, r.symbol, false, {
                                    fileName: "[project]/app/board/BoardClient.tsx",
                                    lineNumber: 87,
                                    columnNumber: 50
                                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "muted",
                                children: "No qualifying bearish setups are currently available."
                            }, void 0, false, {
                                fileName: "[project]/app/board/BoardClient.tsx",
                                lineNumber: 88,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/board/BoardClient.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/board/BoardClient.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "dim",
                style: {
                    fontSize: 13,
                    marginTop: 18
                },
                children: "The score combines the model output with open-interest build-up, higher-timeframe alignment, the index and VIX regime, options open-interest walls and upcoming results. Prior model weights are not calibrated probabilities. Ranking also accounts for proximity to the block. Entry is set at the block edge; the stop loss is placed 0.2 ATR beyond the block; targets TP1, TP2 and TP3 are set at a minimum of 1R, 2R and 3R and may align with liquidity, market structure or open-interest walls. Securities under an F&O ban are excluded. For educational purposes only; this is not investment advice."
            }, void 0, false, {
                fileName: "[project]/app/board/BoardClient.tsx",
                lineNumber: 91,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/board/BoardClient.tsx",
        lineNumber: 53,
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
"[project]/components/Distribution.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Distribution
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
function Distribution({ rows, onPick }) {
    const BINS = 25, W = 760, H = 220, mid = H / 2, r = 3.4, gap = 8.2;
    const bins = Array.from({
        length: BINS
    }, ()=>[]);
    for (const row of rows){
        const b = Math.min(BINS - 1, Math.max(0, Math.floor((row.signed + 100) / 200 * BINS)));
        bins[b].push(row);
    }
    const colW = (W - 40) / BINS;
    const strongest = [
        ...rows
    ].filter((r)=>!r.choppy).sort((a, b)=>Math.abs(b.signed) - Math.abs(a.signed));
    const topBull = new Set(strongest.filter((r)=>r.signed > 0).slice(0, 3).map((r)=>r.symbol));
    const topBear = new Set(strongest.filter((r)=>r.signed < 0).slice(0, 3).map((r)=>r.symbol));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: `0 0 ${W} ${H}`,
        width: "100%",
        role: "img",
        "aria-label": "Directional score distribution for active NSE F&O stocks",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "20",
                x2: W - 20,
                y1: mid,
                y2: mid,
                stroke: "#303033"
            }, void 0, false, {
                fileName: "[project]/components/Distribution.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: W / 2,
                x2: W / 2,
                y1: "10",
                y2: H - 10,
                stroke: "#3a3a3d",
                strokeDasharray: "3 4"
            }, void 0, false, {
                fileName: "[project]/components/Distribution.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            bins.map((b, bi)=>b.sort((a, c)=>Math.abs(c.signed) - Math.abs(a.signed)).map((row, k)=>{
                    const cx = 20 + bi * colW + colW / 2 + (k % 2 - 0.5) * (colW * 0.45);
                    const level = Math.floor(k / 2);
                    const bull = row.signed > 0;
                    const cy = bull ? mid - 8 - level * gap : row.signed < 0 ? mid + 8 + level * gap : mid + (k % 2 ? 8 : -8) * (level + 1);
                    if (cy < 4 || cy > H - 4) return null;
                    const strong = topBull.has(row.symbol) || topBear.has(row.symbol);
                    const fill = row.choppy ? '#77777e' : bull ? '#34d399' : '#f87171';
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        style: {
                            cursor: onPick ? 'pointer' : 'default'
                        },
                        onClick: ()=>onPick?.(row.symbol),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                                children: `${row.symbol}  ${row.signed > 0 ? '+' : ''}${row.signed}`
                            }, void 0, false, {
                                fileName: "[project]/components/Distribution.tsx",
                                lineNumber: 27,
                                columnNumber: 13
                            }, this),
                            strong && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: cx,
                                cy: cy,
                                r: r + 3.5,
                                fill: "none",
                                stroke: fill,
                                strokeWidth: "1.4"
                            }, void 0, false, {
                                fileName: "[project]/components/Distribution.tsx",
                                lineNumber: 28,
                                columnNumber: 24
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: cx,
                                cy: cy,
                                r: r,
                                fill: fill,
                                opacity: row.choppy ? 0.7 : 0.95
                            }, void 0, false, {
                                fileName: "[project]/components/Distribution.tsx",
                                lineNumber: 29,
                                columnNumber: 13
                            }, this)
                        ]
                    }, row.symbol, true, {
                        fileName: "[project]/components/Distribution.tsx",
                        lineNumber: 26,
                        columnNumber: 11
                    }, this);
                })),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "22",
                y: H - 8,
                fill: "#f87171",
                fontSize: "13",
                fontWeight: "700",
                children: "Bearish"
            }, void 0, false, {
                fileName: "[project]/components/Distribution.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: W - 22,
                y: "20",
                fill: "#34d399",
                fontSize: "13",
                fontWeight: "700",
                textAnchor: "end",
                children: "Bullish"
            }, void 0, false, {
                fileName: "[project]/components/Distribution.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: W / 2 + 8,
                y: H - 8,
                fill: "#b5b5b8",
                fontSize: "13",
                children: "● Range-bound  ◉ Highest-ranked"
            }, void 0, false, {
                fileName: "[project]/components/Distribution.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Distribution.tsx",
        lineNumber: 14,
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
"[project]/components/ScanOverview.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScanOverview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function ScanOverview({ data }) {
    const bullish = data.rows.filter((row)=>!row.choppy && row.bias === 'bullish').length;
    const bearish = data.rows.filter((row)=>!row.choppy && row.bias === 'bearish').length;
    const rangeBound = data.rows.length - bullish - bearish;
    const coverage = Math.min(1, Math.max(0, data.scanCoverage ?? data.scanned / Math.max(data.total, 1)));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "scan-overview",
        "aria-label": "Current market scan summary",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scan-overview-cell scan-overview-coverage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "UNIVERSE ANALYZED"
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 12,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: [
                            data.scanned.toLocaleString('en-IN'),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    " / ",
                                    data.total.toLocaleString('en-IN')
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/ScanOverview.tsx",
                                lineNumber: 13,
                                columnNumber: 50
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 13,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            (coverage * 100).toFixed(1),
                            "% scan coverage · ",
                            data.failed,
                            " unavailable"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 14,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "scan-overview-track",
                        role: "img",
                        "aria-label": `${(coverage * 100).toFixed(1)} percent of the universe analyzed`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                width: `${coverage * 100}%`
                            }
                        }, void 0, false, {
                            fileName: "[project]/components/ScanOverview.tsx",
                            lineNumber: 16,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ScanOverview.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scan-overview-cell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "BULLISH BIAS"
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: "bull",
                        children: bullish.toLocaleString('en-IN')
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "non-range-bound symbols"
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ScanOverview.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scan-overview-cell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "BEARISH BIAS"
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: "bear",
                        children: bearish.toLocaleString('en-IN')
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "non-range-bound symbols"
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ScanOverview.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scan-overview-cell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "RANGE-BOUND"
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: rangeBound.toLocaleString('en-IN')
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "neutral or choppy symbols"
                    }, void 0, false, {
                        fileName: "[project]/components/ScanOverview.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ScanOverview.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ScanOverview.tsx",
        lineNumber: 10,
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
"[project]/components/three/MarketUniverse3D.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MarketUniverse3D
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/engine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$useOrbit$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/useOrbit.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$Controls$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/three/Controls.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/fmt.ts [app-ssr] (ecmascript)");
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
const BULL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hexRgb"])('#34d399'), BEAR = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hexRgb"])('#f87171'), CHOP = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["hexRgb"])('#a1a1aa');
const S = 4; // half-size of the world cube
function MarketUniverse3D({ rows, tf = '15m', height = 520 }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [tip, setTip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const hits = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const hoverSym = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const strongest = new Set([
            ...rows
        ].filter((r)=>!r.choppy && r.bias !== 'neutral').sort((a, b)=>b.rank - a.rank).slice(0, 10).map((r)=>r.symbol));
        return rows.map((row)=>{
            const x = Math.max(-100, Math.min(100, row.signed)) / 100 * S;
            const y = Math.max(-5, Math.min(5, row.changePct ?? 0)) / 5 * S;
            const z = Math.max(-2, Math.min(2, Math.log2(Math.max(row.rvol, 0.01)))) / 2 * S;
            const c = row.choppy || row.bias === 'neutral' ? CHOP : row.signed >= 0 ? BULL : BEAR;
            return {
                row,
                p: [
                    x,
                    y,
                    z
                ],
                c,
                r: 2.2 + row.score / 100 * 4.5,
                top: strongest.has(row.symbol)
            };
        });
    }, [
        rows
    ]);
    const pick = (x, y)=>{
        let best = null;
        for (const h of hits.current){
            const d = Math.hypot(h.x - x, h.y - y);
            if (d <= h.r + 6 && (!best || h.d < best.d)) best = h;
        }
        return best;
    };
    const { wrapRef, canvasRef, zoomBy, reset, invalidate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$useOrbit$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useOrbit"])((ctx, v)=>{
        // floor grid
        ctx.lineWidth = 1;
        for(let i = -S; i <= S; i += S / 4){
            for (const [a, b] of [
                [
                    [
                        i,
                        -S,
                        -S
                    ],
                    [
                        i,
                        -S,
                        S
                    ]
                ],
                [
                    [
                        -S,
                        -S,
                        i
                    ],
                    [
                        S,
                        -S,
                        i
                    ]
                ]
            ]){
                const pa = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["P"])(a, v), pb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["P"])(b, v);
                ctx.strokeStyle = i === 0 ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.10)';
                ctx.beginPath();
                ctx.moveTo(pa[0], pa[1]);
                ctx.lineTo(pb[0], pb[1]);
                ctx.stroke();
            }
        }
        // cube edges
        ctx.strokeStyle = 'rgba(255,255,255,.10)';
        const cs = [];
        for(let i = 0; i < 8; i++)cs.push([
            i & 1 ? S : -S,
            i & 2 ? S : -S,
            i & 4 ? S : -S
        ]);
        for (const [a, b] of [
            [
                0,
                1
            ],
            [
                2,
                3
            ],
            [
                4,
                5
            ],
            [
                6,
                7
            ],
            [
                0,
                2
            ],
            [
                1,
                3
            ],
            [
                4,
                6
            ],
            [
                5,
                7
            ],
            [
                0,
                4
            ],
            [
                1,
                5
            ],
            [
                2,
                6
            ],
            [
                3,
                7
            ]
        ]){
            const pa = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["P"])(cs[a], v), pb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["P"])(cs[b], v);
            ctx.beginPath();
            ctx.moveTo(pa[0], pa[1]);
            ctx.lineTo(pb[0], pb[1]);
            ctx.stroke();
        }
        // zero-change plane outline (y = 0)
        ctx.setLineDash([
            4,
            6
        ]);
        ctx.strokeStyle = 'rgba(142,163,199,.25)';
        const z0 = [
            [
                -S,
                0,
                -S
            ],
            [
                S,
                0,
                -S
            ],
            [
                S,
                0,
                S
            ],
            [
                -S,
                0,
                S
            ]
        ].map((p)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["P"])(p, v));
        ctx.beginPath();
        z0.forEach((p, i)=>i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);
        // points, far to near
        const proj3 = pts.map((pt)=>{
            const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rot"])(pt.p, v);
            const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["proj"])(r, v);
            return {
                pt,
                x: s[0],
                y: s[1],
                f: s[2],
                d: r[2]
            };
        });
        proj3.sort((a, b)=>b.d - a.d);
        const f0 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["proj"])([
            0,
            0,
            0
        ], v)[2];
        hits.current = [];
        for (const q of proj3){
            const rad = q.pt.r * (q.f / f0);
            const fog = Math.max(0.35, Math.min(1, 1 - (q.d + S) / (4 * S)));
            const hov = hoverSym.current === q.pt.row.symbol;
            if (q.pt.top || hov) {
                const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, rad * 3.2);
                g.addColorStop(0, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgba"])(q.pt.c, 1, 0.55));
                g.addColorStop(1, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgba"])(q.pt.c, 1, 0));
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(q.x, q.y, rad * 3.2, 0, Math.PI * 2);
                ctx.fill();
            }
            const body = ctx.createRadialGradient(q.x - rad * 0.35, q.y - rad * 0.35, rad * 0.1, q.x, q.y, rad);
            body.addColorStop(0, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgba"])(q.pt.c, 1.35, fog));
            body.addColorStop(1, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgba"])(q.pt.c, 0.7, fog));
            ctx.fillStyle = body;
            ctx.beginPath();
            ctx.arc(q.x, q.y, rad, 0, Math.PI * 2);
            ctx.fill();
            if (hov) {
                ctx.strokeStyle = '#f4f4f5';
                ctx.lineWidth = 2;
                ctx.stroke();
                ctx.lineWidth = 1;
            }
            hits.current.push({
                x: q.x,
                y: q.y,
                r: rad,
                d: q.d,
                row: q.pt.row
            });
        }
        // labels for the strongest names
        for (const q of proj3)if (q.pt.top) (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["label"])(ctx, q.pt.row.symbol, q.x + 9, q.y - 9, (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgba"])(q.pt.c, 1.2), 'left', 10.5);
        // axis labels
        const ax = (p, t, c = '#d4d4d8', al = 'center')=>{
            const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["P"])(p, v);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["label"])(ctx, t, s[0], s[1], c, al, 11, 600);
        };
        ax([
            S + 0.6,
            -S,
            0
        ], 'Bullish →', '#34d399');
        ax([
            -S - 0.6,
            -S,
            0
        ], '← Bearish', '#f87171');
        ax([
            -S,
            S + 0.5,
            -S
        ], 'Day change +5%');
        ax([
            -S,
            -S - 0.5,
            -S
        ], '−5%');
        ax([
            S,
            -S,
            S + 0.7
        ], 'Higher relative volume');
        ax([
            S,
            -S,
            -S - 0.7
        ], 'Lower relative volume');
    }, [
        pts
    ], {
        auto: true,
        onHover: (x, y)=>{
            const h = pick(x, y);
            const sym = h?.row.symbol ?? null;
            if (sym !== hoverSym.current) {
                hoverSym.current = sym;
                invalidate();
            }
            setTip(h ? {
                x: h.x,
                y: h.y,
                row: h.row
            } : null);
            if (canvasRef.current) canvasRef.current.style.cursor = h ? 'pointer' : 'grab';
        },
        onLeave: ()=>{
            hoverSym.current = null;
            setTip(null);
            invalidate();
        },
        onClick: (x, y)=>{
            const h = pick(x, y);
            if (h) router.push(`/chart/${encodeURIComponent(h.row.symbol)}?tf=${tf}`);
        }
    });
    const r = tip?.row;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "scene3d",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: wrapRef,
                className: "scene3d-stage",
                style: {
                    height: `min(${height}px, 72vh)`
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                        ref: canvasRef,
                        tabIndex: 0,
                        "aria-label": `Three-dimensional map of ${rows.length} active NSE F&O stocks. Use the arrow keys to rotate.`,
                        role: "img"
                    }, void 0, false, {
                        fileName: "[project]/components/three/MarketUniverse3D.tsx",
                        lineNumber: 114,
                        columnNumber: 9
                    }, this),
                    r && tip && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "tip3d",
                        style: {
                            left: Math.max(8, Math.min(tip.x + 14, (wrapRef.current?.clientWidth ?? 256) - 256)),
                            top: Math.max(8, Math.min(tip.y + 14, (wrapRef.current?.clientHeight ?? 160) - 140))
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: r.symbol
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketUniverse3D.tsx",
                                lineNumber: 120,
                                columnNumber: 13
                            }, this),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mono",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.ltp)
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketUniverse3D.tsx",
                                lineNumber: 120,
                                columnNumber: 31
                            }, this),
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `mono ${(r.changePct ?? 0) >= 0 ? 'bull' : 'bear'}`,
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(r.changePct)
                            }, void 0, false, {
                                fileName: "[project]/components/three/MarketUniverse3D.tsx",
                                lineNumber: 120,
                                columnNumber: 73
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "dim",
                                children: [
                                    r.choppy ? 'Range-bound' : r.bias,
                                    " · Score ",
                                    r.score,
                                    " · Relative volume ",
                                    r.rvol.toFixed(2),
                                    "×"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketUniverse3D.tsx",
                                lineNumber: 121,
                                columnNumber: 13
                            }, this),
                            r.zone && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "dim",
                                children: [
                                    "Order block ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.zone.bottom),
                                    "–",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$fmt$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["f2"])(r.zone.top)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketUniverse3D.tsx",
                                lineNumber: 122,
                                columnNumber: 24
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grad",
                                style: {
                                    fontWeight: 700
                                },
                                children: [
                                    "View chart ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        name: "arrow-right",
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/components/three/MarketUniverse3D.tsx",
                                        lineNumber: 123,
                                        columnNumber: 74
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/three/MarketUniverse3D.tsx",
                                lineNumber: 123,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/three/MarketUniverse3D.tsx",
                        lineNumber: 116,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/three/MarketUniverse3D.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$three$2f$Controls$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                zoomBy: zoomBy,
                reset: reset,
                hint: "Drag to rotate · select a point to view its chart"
            }, void 0, false, {
                fileName: "[project]/components/three/MarketUniverse3D.tsx",
                lineNumber: 127,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/three/MarketUniverse3D.tsx",
        lineNumber: 112,
        columnNumber: 5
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
];

//# sourceMappingURL=_0tineg-vwhkj3._.js.map