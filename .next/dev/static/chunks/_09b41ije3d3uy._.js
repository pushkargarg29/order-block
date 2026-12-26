(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/FooterClock.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterClock
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function FooterClock() {
    _s();
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "FooterClock.useState": ()=>new Date()
    }["FooterClock.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FooterClock.useEffect": ()=>{
            setNow(new Date());
            const timer = window.setInterval({
                "FooterClock.useEffect.timer": ()=>setNow(new Date())
            }["FooterClock.useEffect.timer"], 1000);
            return ({
                "FooterClock.useEffect": ()=>window.clearInterval(timer)
            })["FooterClock.useEffect"];
        }
    }["FooterClock.useEffect"], []);
    const date = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).format(now);
    const time = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).format(now);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "footer-clock",
        role: "timer",
        "aria-label": `Indian Standard Time ${date}, ${time}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: date
            }, void 0, false, {
                fileName: "[project]/components/FooterClock.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: [
                    time,
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "IST"
                    }, void 0, false, {
                        fileName: "[project]/components/FooterClock.tsx",
                        lineNumber: 31,
                        columnNumber: 22
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FooterClock.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/FooterClock.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(FooterClock, "aIQ63u2pSAvMwtVQMX73MhWGFJ4=");
_c = FooterClock;
var _c;
__turbopack_context__.k.register(_c, "FooterClock");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Icon.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Icon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const paths = {
    'arrow-right': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 12h14"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 6,
                columnNumber: 20
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
    'arrow-up-right': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M7 17 17 7"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 7,
                columnNumber: 23
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
    'trend-up': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m3 17 6-6 4 4 8-8"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 8,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
    'trend-down': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m3 7 6 6 4-4 8 8"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 9,
                columnNumber: 19
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
    'sort-up': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
        d: "m6 15 6-6 6 6"
    }, void 0, false, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 10,
        columnNumber: 14
    }, ("TURBOPACK compile-time value", void 0)),
    'sort-down': /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
        d: "m6 9 6 6 6-6"
    }, void 0, false, {
        fileName: "[project]/components/Icon.tsx",
        lineNumber: 11,
        columnNumber: 16
    }, ("TURBOPACK compile-time value", void 0)),
    refresh: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M20 7v5h-5"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 12,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M19 12a7 7 0 0 0-12-5L4 10"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 12,
                columnNumber: 37
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 17v-5h5"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 12,
                columnNumber: 76
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
    send: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m22 2-7 20-4-9-9-4Z"
            }, void 0, false, {
                fileName: "[project]/components/Icon.tsx",
                lineNumber: 13,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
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
_c = Icon;
var _c;
__turbopack_context__.k.register(_c, "Icon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/MarketFeedProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MarketFeedProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2d$feed$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/upstox-feed.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/marketFeedStore.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function MarketFeedProvider({ children }) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarketFeedProvider.useEffect": ()=>{
            let disposed = false;
            let socket = null;
            let retryTimer = null;
            let marketTimer = null;
            let flushTimer = null;
            let connecting = false;
            let retries = 0;
            let keyToSymbol = {};
            const pending = new Map();
            const flush = {
                "MarketFeedProvider.useEffect.flush": ()=>{
                    flushTimer = null;
                    for (const [key, quote] of pending){
                        const symbol = keyToSymbol[key];
                        if (!symbol) continue;
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["publishLiveQuote"])(symbol, {
                            ltp: quote.ltp,
                            changePct: quote.cp > 0 ? (quote.ltp / quote.cp - 1) * 100 : 0,
                            receivedAt: quote.receivedAt,
                            tradeAt: quote.tradeAt || quote.receivedAt
                        });
                    }
                    pending.clear();
                }
            }["MarketFeedProvider.useEffect.flush"];
            const scheduleRetry = {
                "MarketFeedProvider.useEffect.scheduleRetry": ()=>{
                    if (disposed || retryTimer || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMarketOpen"])()) return;
                    retries++;
                    retryTimer = setTimeout({
                        "MarketFeedProvider.useEffect.scheduleRetry": ()=>{
                            retryTimer = null;
                            void connect();
                        }
                    }["MarketFeedProvider.useEffect.scheduleRetry"], Math.min(30000, 3000 * 2 ** Math.min(retries - 1, 4)));
                }
            }["MarketFeedProvider.useEffect.scheduleRetry"];
            const connect = {
                "MarketFeedProvider.useEffect.connect": async ()=>{
                    if (disposed || connecting || socket || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMarketOpen"])()) return;
                    connecting = true;
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setMarketFeedStatus"])('connecting');
                    try {
                        const response = await fetch('/api/market-feed', {
                            cache: 'no-store'
                        });
                        const body = await response.json();
                        if (!response.ok) throw new Error(body.error || 'Live market feed authorization failed.');
                        if (disposed || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMarketOpen"])()) return;
                        keyToSymbol = Object.fromEntries(Object.entries(body.instruments).map({
                            "MarketFeedProvider.useEffect.connect": ([symbol, key])=>[
                                    key,
                                    symbol
                                ]
                        }["MarketFeedProvider.useEffect.connect"]));
                        socket = new WebSocket(body.url);
                        socket.binaryType = 'arraybuffer';
                        socket.onopen = ({
                            "MarketFeedProvider.useEffect.connect": ()=>{
                                if (disposed || !socket) return;
                                retries = 0;
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setMarketFeedStatus"])('connected');
                                const request = {
                                    guid: globalThis.crypto?.randomUUID?.() ?? `stoclio-${Date.now()}`,
                                    method: 'sub',
                                    data: {
                                        mode: 'ltpc',
                                        instrumentKeys: Object.keys(keyToSymbol)
                                    }
                                };
                                socket.send(new TextEncoder().encode(JSON.stringify(request)));
                            }
                        })["MarketFeedProvider.useEffect.connect"];
                        socket.onmessage = ({
                            "MarketFeedProvider.useEffect.connect": (event)=>{
                                if (!(event.data instanceof ArrayBuffer)) return;
                                try {
                                    for (const tick of (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$upstox$2d$feed$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["decodeUpstoxFeed"])(new Uint8Array(event.data))){
                                        pending.set(tick.key, {
                                            ltp: tick.ltp,
                                            cp: tick.cp,
                                            receivedAt: tick.receivedAt,
                                            tradeAt: tick.tradeAt
                                        });
                                    }
                                    if (pending.size && !flushTimer) flushTimer = setTimeout(flush, 100);
                                } catch (error) {
                                    console.error('[stoclio] could not decode the live feed', error);
                                }
                            }
                        })["MarketFeedProvider.useEffect.connect"];
                        socket.onclose = ({
                            "MarketFeedProvider.useEffect.connect": ()=>{
                                socket = null;
                                connecting = false;
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setMarketFeedStatus"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMarketOpen"])() ? 'reconnecting' : 'closed');
                                scheduleRetry();
                            }
                        })["MarketFeedProvider.useEffect.connect"];
                        socket.onerror = ({
                            "MarketFeedProvider.useEffect.connect": ()=>socket?.close()
                        })["MarketFeedProvider.useEffect.connect"];
                    } catch (error) {
                        if (!disposed) {
                            console.error('[stoclio] market feed connection failed', error);
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setMarketFeedStatus"])('reconnecting');
                        }
                        connecting = false;
                        scheduleRetry();
                    } finally{
                        if (!socket) connecting = false;
                    }
                }
            }["MarketFeedProvider.useEffect.connect"];
            const checkMarket = {
                "MarketFeedProvider.useEffect.checkMarket": ()=>{
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMarketOpen"])()) void connect();
                    else if (socket) {
                        socket.onclose = null;
                        socket.close();
                        socket = null;
                        connecting = false;
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setMarketFeedStatus"])('closed');
                    } else {
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setMarketFeedStatus"])('closed');
                    }
                }
            }["MarketFeedProvider.useEffect.checkMarket"];
            checkMarket();
            marketTimer = setInterval(checkMarket, 15000);
            return ({
                "MarketFeedProvider.useEffect": ()=>{
                    disposed = true;
                    if (marketTimer) clearInterval(marketTimer);
                    if (retryTimer) clearTimeout(retryTimer);
                    if (flushTimer) clearTimeout(flushTimer);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setMarketFeedStatus"])('closed');
                    if (socket) {
                        socket.onclose = null;
                        socket.close();
                    }
                }
            })["MarketFeedProvider.useEffect"];
        }
    }["MarketFeedProvider.useEffect"], []);
    return children;
}
_s(MarketFeedProvider, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = MarketFeedProvider;
var _c;
__turbopack_context__.k.register(_c, "MarketFeedProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/MarketTicker.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MarketTicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/useScan.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TimeframeProvider.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const unavailable = {
    ltp: null,
    changePct: null,
    providerTimestamp: null,
    receivedAt: null
};
function formatIndex(name, quote) {
    const value = quote.ltp == null ? '—' : quote.ltp.toLocaleString('en-IN', {
        maximumFractionDigits: 2
    });
    const change = quote.changePct == null ? null : `${quote.changePct >= 0 ? '+' : ''}${quote.changePct.toFixed(2)}%`;
    const timestamp = quote.providerTimestamp ?? quote.receivedAt ?? null;
    const ageMs = timestamp == null ? null : Math.max(0, Date.now() - timestamp);
    const freshness = timestamp == null ? 'No timestamp' : ageMs != null && ageMs > 120000 ? 'Delayed/stale' : quote.providerTimestamp ? 'Timestamped' : 'Provider sample';
    return {
        name,
        value,
        change,
        positive: (quote.changePct ?? 0) >= 0,
        quote,
        freshness
    };
}
function MarketTicker() {
    _s();
    const [tf] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTimeframe"])();
    const { data } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useScan"])(tf);
    const [snapshotAt, setSnapshotAt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "MarketTicker.useState": ()=>Date.now()
    }["MarketTicker.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarketTicker.useEffect": ()=>{
            const timer = window.setInterval({
                "MarketTicker.useEffect.timer": ()=>setNow(Date.now())
            }["MarketTicker.useEffect.timer"], 1000);
            return ({
                "MarketTicker.useEffect": ()=>window.clearInterval(timer)
            })["MarketTicker.useEffect"];
        }
    }["MarketTicker.useEffect"], []);
    const [indices, setIndices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        nifty: unavailable,
        bank: unavailable,
        sensex: unavailable,
        gold: unavailable,
        silver: unavailable,
        crude: unavailable,
        marketStatus: 'closed'
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarketTicker.useEffect": ()=>{
            let active = true;
            let timer = 0;
            const refresh = {
                "MarketTicker.useEffect.refresh": async ()=>{
                    try {
                        const response = await fetch('/api/indices', {
                            cache: 'no-store'
                        });
                        if (!active || !response.ok) return;
                        const payload = await response.json();
                        setIndices({
                            nifty: payload.nifty ?? unavailable,
                            bank: payload.bank ?? unavailable,
                            sensex: payload.sensex ?? unavailable,
                            gold: payload.gold ?? unavailable,
                            silver: payload.silver ?? unavailable,
                            crude: payload.crude ?? unavailable,
                            marketStatus: payload.marketStatus ?? 'closed'
                        });
                        setSnapshotAt(typeof payload.at === 'number' ? payload.at : null);
                    } catch  {
                    // Keep the last successful close/live snapshot visible.
                    } finally{
                        if (active) timer = window.setTimeout(refresh, indices.marketStatus === 'open' ? 1000 : 60000);
                    }
                }
            }["MarketTicker.useEffect.refresh"];
            void refresh();
            return ({
                "MarketTicker.useEffect": ()=>{
                    active = false;
                    window.clearTimeout(timer);
                }
            })["MarketTicker.useEffect"];
        }
    }["MarketTicker.useEffect"], [
        indices.marketStatus
    ]);
    const scanRows = data?.rows ?? [];
    const liveQuotes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLiveQuotes"])(scanRows.map({
        "MarketTicker.useLiveQuotes[liveQuotes]": (row)=>row.symbol
    }["MarketTicker.useLiveQuotes[liveQuotes]"]));
    const movers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "MarketTicker.useMemo[movers]": ()=>{
            const rows = scanRows.map({
                "MarketTicker.useMemo[movers].rows": (row)=>({
                        ...row,
                        liveChangePct: liveQuotes[row.symbol]?.changePct ?? row.changePct
                    })
            }["MarketTicker.useMemo[movers].rows"]).filter({
                "MarketTicker.useMemo[movers].rows": (row)=>row.liveChangePct != null && Number.isFinite(row.liveChangePct)
            }["MarketTicker.useMemo[movers].rows"]);
            const gainers = [
                ...rows
            ].sort({
                "MarketTicker.useMemo[movers].gainers": (a, b)=>(b.liveChangePct ?? -Infinity) - (a.liveChangePct ?? -Infinity)
            }["MarketTicker.useMemo[movers].gainers"]).slice(0, 3);
            const losers = [
                ...rows
            ].sort({
                "MarketTicker.useMemo[movers].losers": (a, b)=>(a.liveChangePct ?? Infinity) - (b.liveChangePct ?? Infinity)
            }["MarketTicker.useMemo[movers].losers"]).slice(0, 3);
            return {
                gainers,
                losers
            };
        }
    }["MarketTicker.useMemo[movers]"], [
        data,
        liveQuotes
    ]);
    const indexItems = [
        formatIndex('NIFTY', indices.nifty),
        formatIndex('SENSEX', indices.sensex),
        formatIndex('BANK NIFTY', indices.bank),
        formatIndex('GOLD', indices.gold),
        formatIndex('SILVER', indices.silver),
        formatIndex('CRUDE OIL', indices.crude)
    ];
    const moverText = [
        ...movers.gainers.map((row)=>`▲ ${row.symbol} ${(row.liveChangePct ?? 0) >= 0 ? '+' : ''}${(row.liveChangePct ?? 0).toFixed(2)}%`),
        ...movers.losers.map((row)=>`▼ ${row.symbol} ${(row.liveChangePct ?? 0) >= 0 ? '+' : ''}${(row.liveChangePct ?? 0).toFixed(2)}%`)
    ];
    const snapshotAge = snapshotAt == null ? null : Math.max(0, now - snapshotAt);
    const snapshotAgeLabel = snapshotAge == null ? 'Snapshot timestamp unavailable' : snapshotAge < 60000 ? `Refreshed ${Math.floor(snapshotAge / 1000)}s ago` : `Refreshed ${Math.floor(snapshotAge / 60000)}m ago`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "market-ticker",
        "aria-label": "Market ticker",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "market-ticker-track",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "market-ticker-sequence",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "market-ticker-group market-ticker-indices",
                            children: indexItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ticker-item",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: item.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/MarketTicker.tsx",
                                            lineNumber: 114,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            className: "mono",
                                            children: item.value
                                        }, void 0, false, {
                                            fileName: "[project]/components/MarketTicker.tsx",
                                            lineNumber: 115,
                                            columnNumber: 15
                                        }, this),
                                        item.change != null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                            className: item.positive ? 'bull' : 'bear',
                                            children: item.change
                                        }, void 0, false, {
                                            fileName: "[project]/components/MarketTicker.tsx",
                                            lineNumber: 117,
                                            columnNumber: 19
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                            className: "ticker-unavailable",
                                            children: "Unavailable"
                                        }, void 0, false, {
                                            fileName: "[project]/components/MarketTicker.tsx",
                                            lineNumber: 118,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            className: "ticker-freshness",
                                            title: `Provider/exchange-reported timestamp: ${item.quote.providerTimestamp ? new Date(item.quote.providerTimestamp).toISOString() : 'not provided'} · received: ${item.quote.receivedAt ? new Date(item.quote.receivedAt).toISOString() : 'not provided'} · Not independently exchange-verified`,
                                            children: item.freshness
                                        }, void 0, false, {
                                            fileName: "[project]/components/MarketTicker.tsx",
                                            lineNumber: 119,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, item.name, true, {
                                    fileName: "[project]/components/MarketTicker.tsx",
                                    lineNumber: 113,
                                    columnNumber: 13
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/MarketTicker.tsx",
                            lineNumber: 111,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "market-ticker-label",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ticker-pulse"
                                }, void 0, false, {
                                    fileName: "[project]/components/MarketTicker.tsx",
                                    lineNumber: 126,
                                    columnNumber: 11
                                }, this),
                                indices.marketStatus === 'open' ? 'MARKET AVAILABLE' : 'MARKET CLOSED',
                                " · ",
                                snapshotAgeLabel
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/MarketTicker.tsx",
                            lineNumber: 125,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "market-ticker-group market-ticker-movers",
                            "aria-label": "Top three F&O gainers and losers",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ticker-side-label gainers",
                                    children: "TOP GAINERS"
                                }, void 0, false, {
                                    fileName: "[project]/components/MarketTicker.tsx",
                                    lineNumber: 130,
                                    columnNumber: 11
                                }, this),
                                movers.gainers.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ticker-mover",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: row.symbol
                                            }, void 0, false, {
                                                fileName: "[project]/components/MarketTicker.tsx",
                                                lineNumber: 132,
                                                columnNumber: 71
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                className: "bull",
                                                children: [
                                                    "+",
                                                    (row.liveChangePct ?? 0).toFixed(2),
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/MarketTicker.tsx",
                                                lineNumber: 132,
                                                columnNumber: 90
                                            }, this)
                                        ]
                                    }, `gain-${row.symbol}`, true, {
                                        fileName: "[project]/components/MarketTicker.tsx",
                                        lineNumber: 132,
                                        columnNumber: 13
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ticker-side-label losers",
                                    children: "TOP LOSERS"
                                }, void 0, false, {
                                    fileName: "[project]/components/MarketTicker.tsx",
                                    lineNumber: 134,
                                    columnNumber: 11
                                }, this),
                                movers.losers.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ticker-mover",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: row.symbol
                                            }, void 0, false, {
                                                fileName: "[project]/components/MarketTicker.tsx",
                                                lineNumber: 136,
                                                columnNumber: 71
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                className: (row.liveChangePct ?? 0) >= 0 ? 'bull' : 'bear',
                                                children: [
                                                    (row.liveChangePct ?? 0) >= 0 ? '+' : '',
                                                    (row.liveChangePct ?? 0).toFixed(2),
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/MarketTicker.tsx",
                                                lineNumber: 136,
                                                columnNumber: 90
                                            }, this)
                                        ]
                                    }, `lose-${row.symbol}`, true, {
                                        fileName: "[project]/components/MarketTicker.tsx",
                                        lineNumber: 136,
                                        columnNumber: 13
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/MarketTicker.tsx",
                            lineNumber: 129,
                            columnNumber: 9
                        }, this),
                        moverText.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "ticker-no-movers",
                            children: "Gainer/loser quotes unavailable"
                        }, void 0, false, {
                            fileName: "[project]/components/MarketTicker.tsx",
                            lineNumber: 139,
                            columnNumber: 36
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/MarketTicker.tsx",
                    lineNumber: 110,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "market-ticker-sequence market-ticker-sequence-copy",
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "market-ticker-group market-ticker-indices",
                            children: indexItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ticker-item",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: item.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/MarketTicker.tsx",
                                            lineNumber: 145,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            className: "mono",
                                            children: item.value
                                        }, void 0, false, {
                                            fileName: "[project]/components/MarketTicker.tsx",
                                            lineNumber: 146,
                                            columnNumber: 17
                                        }, this),
                                        item.change != null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                            className: item.positive ? 'bull' : 'bear',
                                            children: item.change
                                        }, void 0, false, {
                                            fileName: "[project]/components/MarketTicker.tsx",
                                            lineNumber: 148,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                            className: "ticker-unavailable",
                                            children: "Unavailable"
                                        }, void 0, false, {
                                            fileName: "[project]/components/MarketTicker.tsx",
                                            lineNumber: 149,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, `copy-${item.name}`, true, {
                                    fileName: "[project]/components/MarketTicker.tsx",
                                    lineNumber: 144,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/components/MarketTicker.tsx",
                            lineNumber: 142,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "market-ticker-label",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ticker-pulse"
                                }, void 0, false, {
                                    fileName: "[project]/components/MarketTicker.tsx",
                                    lineNumber: 153,
                                    columnNumber: 48
                                }, this),
                                indices.marketStatus === 'open' ? 'MARKET AVAILABLE' : 'MARKET CLOSED',
                                " · ",
                                snapshotAgeLabel
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/MarketTicker.tsx",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "market-ticker-group market-ticker-movers",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ticker-side-label gainers",
                                    children: "TOP GAINERS"
                                }, void 0, false, {
                                    fileName: "[project]/components/MarketTicker.tsx",
                                    lineNumber: 155,
                                    columnNumber: 13
                                }, this),
                                movers.gainers.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ticker-mover",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: row.symbol
                                            }, void 0, false, {
                                                fileName: "[project]/components/MarketTicker.tsx",
                                                lineNumber: 156,
                                                columnNumber: 103
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                className: "bull",
                                                children: [
                                                    "+",
                                                    (row.liveChangePct ?? 0).toFixed(2),
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/MarketTicker.tsx",
                                                lineNumber: 156,
                                                columnNumber: 122
                                            }, this)
                                        ]
                                    }, `copy-gain-${row.symbol}`, true, {
                                        fileName: "[project]/components/MarketTicker.tsx",
                                        lineNumber: 156,
                                        columnNumber: 40
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ticker-side-label losers",
                                    children: "TOP LOSERS"
                                }, void 0, false, {
                                    fileName: "[project]/components/MarketTicker.tsx",
                                    lineNumber: 157,
                                    columnNumber: 13
                                }, this),
                                movers.losers.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ticker-mover",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: row.symbol
                                            }, void 0, false, {
                                                fileName: "[project]/components/MarketTicker.tsx",
                                                lineNumber: 158,
                                                columnNumber: 102
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                className: (row.liveChangePct ?? 0) >= 0 ? 'bull' : 'bear',
                                                children: [
                                                    (row.liveChangePct ?? 0) >= 0 ? '+' : '',
                                                    (row.liveChangePct ?? 0).toFixed(2),
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/MarketTicker.tsx",
                                                lineNumber: 158,
                                                columnNumber: 121
                                            }, this)
                                        ]
                                    }, `copy-lose-${row.symbol}`, true, {
                                        fileName: "[project]/components/MarketTicker.tsx",
                                        lineNumber: 158,
                                        columnNumber: 39
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/MarketTicker.tsx",
                            lineNumber: 154,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/MarketTicker.tsx",
                    lineNumber: 141,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/MarketTicker.tsx",
            lineNumber: 109,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/MarketTicker.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
}
_s(MarketTicker, "Qh2umbI69STWiBjqRHesxXHGMlA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTimeframe"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useScan"],
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLiveQuotes"]
    ];
});
_c = MarketTicker;
var _c;
__turbopack_context__.k.register(_c, "MarketTicker");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Navbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$StockSearch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/StockSearch.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const links = [
    {
        href: '/',
        label: 'Home'
    },
    {
        href: '/board',
        label: 'Liquidity Board'
    },
    {
        href: '/chart',
        label: 'Order Block Charts'
    },
    {
        href: '/plans',
        label: 'Trade Plans'
    }
];
const moreLinks = [
    {
        href: '/watchlist',
        label: 'Watchlist'
    },
    {
        href: '/options',
        label: 'Option Chain'
    },
    {
        href: '/xray',
        label: 'Market X-Ray'
    },
    {
        href: '/methodology',
        label: 'Methodology'
    }
];
const allLinks = [
    ...links,
    ...moreLinks
];
function Navbar() {
    _s();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isActive = (h)=>h === '/' ? path === '/' : path.startsWith(h.split('/').slice(0, 2).join('/'));
    const closeMenu = ()=>setOpen(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "nav",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container nav-in",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/",
                    className: "logo",
                    "aria-label": "Stoclio home",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "logo-wordmark",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "logo-wordmark-main",
                                children: "Stoc"
                            }, void 0, false, {
                                fileName: "[project]/components/Navbar.tsx",
                                lineNumber: 31,
                                columnNumber: 99
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "logo-wordmark-accent",
                                children: "lio"
                            }, void 0, false, {
                                fileName: "[project]/components/Navbar.tsx",
                                lineNumber: 31,
                                columnNumber: 147
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Navbar.tsx",
                        lineNumber: 31,
                        columnNumber: 67
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/Navbar.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    id: "primary-navigation",
                    "aria-label": "Primary navigation",
                    className: `nav-links ${open ? 'open' : ''}`,
                    children: allLinks.map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: l.href,
                            onClick: closeMenu,
                            className: isActive(l.href) ? 'active' : '',
                            children: l.label
                        }, l.href, false, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 33,
                            columnNumber: 30
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/Navbar.tsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$StockSearch$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    className: "nav-stock-search",
                    placeholder: "Search stocks...",
                    label: "Search stocks",
                    onNavigate: ()=>setOpen(false)
                }, void 0, false, {
                    fileName: "[project]/components/Navbar.tsx",
                    lineNumber: 35,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "burger",
                    "aria-label": "Menu",
                    "aria-expanded": open,
                    "aria-controls": "primary-navigation",
                    onClick: ()=>setOpen((o)=>!o),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        width: "22",
                        height: "22",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M4 7h16M4 12h16M4 17h16"
                        }, void 0, false, {
                            fileName: "[project]/components/Navbar.tsx",
                            lineNumber: 37,
                            columnNumber: 109
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Navbar.tsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/Navbar.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Navbar.tsx",
            lineNumber: 30,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Navbar.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(Navbar, "JYutTIfyhlSkZkrzobJqv2gi7Ak=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Prefetcher.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Prefetcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$chartCache$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/chartCache.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/useScan.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TimeframeProvider.tsx [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function Prefetcher() {
    _s();
    const [tf, , hydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTimeframe"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Prefetcher.useEffect": ()=>{
            const onIntent = {
                "Prefetcher.useEffect.onIntent": (ev)=>{
                    const a = ev.target?.closest?.('a[href^="/chart/"]');
                    if (!a) return;
                    const u = new URL(a.href, location.origin);
                    const sym = decodeURIComponent(u.pathname.split('/')[2] ?? '').toUpperCase();
                    if (/^[A-Z0-9&\-]{1,20}$/.test(sym)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$chartCache$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["prefetchChart"])(sym, u.searchParams.get('tf') ?? tf).catch({
                        "Prefetcher.useEffect.onIntent": ()=>{}
                    }["Prefetcher.useEffect.onIntent"]);
                }
            }["Prefetcher.useEffect.onIntent"];
            document.addEventListener('pointerover', onIntent, {
                passive: true
            });
            document.addEventListener('touchstart', onIntent, {
                passive: true
            });
            document.addEventListener('focusin', onIntent);
            return ({
                "Prefetcher.useEffect": ()=>{
                    document.removeEventListener('pointerover', onIntent);
                    document.removeEventListener('touchstart', onIntent);
                    document.removeEventListener('focusin', onIntent);
                }
            })["Prefetcher.useEffect"];
        }
    }["Prefetcher.useEffect"], [
        tf
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Prefetcher.useEffect": ()=>{
            if (!hydrated) return;
            const idle = {
                "Prefetcher.useEffect.idle": (cb)=>'requestIdleCallback' in window ? window.requestIdleCallback(cb) : setTimeout(cb, 800)
            }["Prefetcher.useEffect.idle"];
            idle({
                "Prefetcher.useEffect": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$useScan$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["prefetchScan"])(tf)
            }["Prefetcher.useEffect"]);
        }
    }["Prefetcher.useEffect"], [
        tf,
        hydrated
    ]);
    return null;
}
_s(Prefetcher, "2TOCBzzywBq7oURaLsgFE46zZV0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTimeframe"]
    ];
});
_c = Prefetcher;
var _c;
__turbopack_context__.k.register(_c, "Prefetcher");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ScrollProgress.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScrollProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function ScrollProgress() {
    _s();
    const bar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollProgress.useEffect": ()=>{
            let frame = 0;
            const update = {
                "ScrollProgress.useEffect.update": ()=>{
                    cancelAnimationFrame(frame);
                    frame = requestAnimationFrame({
                        "ScrollProgress.useEffect.update": ()=>{
                            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                            const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
                            bar.current?.style.setProperty('--scroll-progress', String(progress));
                        }
                    }["ScrollProgress.useEffect.update"]);
                }
            }["ScrollProgress.useEffect.update"];
            window.addEventListener('scroll', update, {
                passive: true
            });
            window.addEventListener('resize', update);
            update();
            return ({
                "ScrollProgress.useEffect": ()=>{
                    cancelAnimationFrame(frame);
                    window.removeEventListener('scroll', update);
                    window.removeEventListener('resize', update);
                }
            })["ScrollProgress.useEffect"];
        }
    }["ScrollProgress.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: bar,
        className: "scroll-progress",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/components/ScrollProgress.tsx",
        lineNumber: 27,
        columnNumber: 10
    }, this);
}
_s(ScrollProgress, "kyYsN8dhJPaq2pQwjm7MZfUggoM=");
_c = ScrollProgress;
var _c;
__turbopack_context__.k.register(_c, "ScrollProgress");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/StockSearch.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StockSearch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function StockSearch({ className = '', onNavigate, timeframe, placeholder = 'Search active NSE F&O stocks...', label = 'Search active NSE futures and options stocks' }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const inputId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const resultsId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [stocks, setStocks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const loadStocks = ()=>{
        if (stocks.length || request.current) return;
        setLoading(true);
        setError('');
        request.current = fetch('/api/universe').then(async (response)=>{
            if (!response.ok) throw new Error('The stock directory could not be loaded.');
            const data = await response.json();
            if (!Array.isArray(data.symbols)) throw new Error('The stock list response was invalid.');
            setStocks(data.symbols);
        }).catch((cause)=>{
            setError(cause instanceof Error ? cause.message : 'The stock directory could not be loaded.');
        }).finally(()=>{
            setLoading(false);
            request.current = null;
        });
    };
    const matches = query.trim() ? stocks.filter((stock)=>`${stock.symbol} ${stock.name}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 8) : [];
    const openStock = (symbol)=>{
        setOpen(false);
        onNavigate?.();
        const url = `/chart/${encodeURIComponent(symbol)}`;
        router.push(timeframe ? `${url}?tf=${timeframe}` : url);
    };
    const submit = (event)=>{
        event.preventDefault();
        if (matches[0]) openStock(matches[0].symbol);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `stock-search ${className}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "stock-search-form",
                role: "search",
                onSubmit: submit,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "sr-only",
                        htmlFor: inputId,
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/StockSearch.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: inputId,
                        className: "input",
                        type: "search",
                        placeholder: placeholder,
                        autoComplete: "off",
                        role: "combobox",
                        "aria-autocomplete": "list",
                        "aria-expanded": open && matches.length > 0,
                        "aria-controls": resultsId,
                        value: query,
                        onFocus: ()=>{
                            setOpen(true);
                            loadStocks();
                        },
                        onChange: (event)=>{
                            setQuery(event.target.value);
                            setOpen(true);
                            loadStocks();
                        },
                        onKeyDown: (event)=>{
                            if (event.key === 'Escape') setOpen(false);
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/StockSearch.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn btn-primary",
                        type: "submit",
                        disabled: !matches.length,
                        "aria-label": "Open the matching stock chart",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            "aria-hidden": "true",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: "11",
                                    cy: "11",
                                    r: "7"
                                }, void 0, false, {
                                    fileName: "[project]/components/StockSearch.tsx",
                                    lineNumber: 89,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "m20 20-4-4"
                                }, void 0, false, {
                                    fileName: "[project]/components/StockSearch.tsx",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/StockSearch.tsx",
                            lineNumber: 88,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/StockSearch.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/StockSearch.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            open && query.trim() && (loading || error || matches.length > 0 || stocks.length > 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stock-search-results",
                children: [
                    loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "stock-search-message",
                        role: "status",
                        children: "Loading eligible securities…"
                    }, void 0, false, {
                        fileName: "[project]/components/StockSearch.tsx",
                        lineNumber: 96,
                        columnNumber: 23
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "stock-search-message err",
                        role: "alert",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/components/StockSearch.tsx",
                        lineNumber: 97,
                        columnNumber: 21
                    }, this),
                    !loading && !error && matches.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        id: resultsId,
                        role: "listbox",
                        "aria-label": "Matching stocks",
                        children: matches.map((stock)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                role: "option",
                                "aria-selected": "false",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>openStock(stock.symbol),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: stock.symbol
                                        }, void 0, false, {
                                            fileName: "[project]/components/StockSearch.tsx",
                                            lineNumber: 103,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: stock.name
                                        }, void 0, false, {
                                            fileName: "[project]/components/StockSearch.tsx",
                                            lineNumber: 103,
                                            columnNumber: 52
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/StockSearch.tsx",
                                    lineNumber: 102,
                                    columnNumber: 19
                                }, this)
                            }, stock.symbol, false, {
                                fileName: "[project]/components/StockSearch.tsx",
                                lineNumber: 101,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/StockSearch.tsx",
                        lineNumber: 99,
                        columnNumber: 13
                    }, this),
                    !loading && !error && stocks.length > 0 && !matches.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "stock-search-message",
                        children: "No eligible matching symbol was found."
                    }, void 0, false, {
                        fileName: "[project]/components/StockSearch.tsx",
                        lineNumber: 110,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/StockSearch.tsx",
                lineNumber: 95,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "stock-search-hint",
                children: "Search by symbol or company name · Active NSE futures and options stocks"
            }, void 0, false, {
                fileName: "[project]/components/StockSearch.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/StockSearch.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
_s(StockSearch, "gEq4iPdiY+HtEf519s/awwKouAE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = StockSearch;
var _c;
__turbopack_context__.k.register(_c, "StockSearch");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/StoclioAI.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StoclioAI
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stoclio$2d$ai$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/stoclio-ai.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Icon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const welcome = {
    role: 'assistant',
    text: 'Search an active NSE F&O stock for its setup and daily data, or ask for top gainers, losers, or ranked setups across the F&O market.'
};
const suggestions = [
    'Analyze setup',
    'Why this score?',
    'Key levels & plan',
    'Risks & invalidation',
    'OI & market context',
    'What should I watch?'
];
function StoclioAI() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [timeframe, setTimeframe] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('15m');
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [symbol, setSymbol] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [question, setQuestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        welcome
    ]);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [busyLabel, setBusyLabel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('Reviewing Stoclio data…');
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [universe, setUniverse] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [symbolsLoading, setSymbolsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [symbolListError, setSymbolListError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [symbolFocused, setSymbolFocused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const feed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const symbolMatches = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoclioAI.useMemo[symbolMatches]": ()=>{
            const query = symbol.trim().toUpperCase();
            if (!query || !universe) return [];
            const priority = {
                "StoclioAI.useMemo[symbolMatches].priority": (stock)=>stock.symbol === query ? 0 : stock.symbol.startsWith(query) ? 1 : stock.symbol.includes(query) ? 2 : 3
            }["StoclioAI.useMemo[symbolMatches].priority"];
            return universe.filter({
                "StoclioAI.useMemo[symbolMatches]": (stock)=>stock.symbol.includes(query) || stock.name.toUpperCase().includes(query)
            }["StoclioAI.useMemo[symbolMatches]"]).sort({
                "StoclioAI.useMemo[symbolMatches]": (a, b)=>priority(a) - priority(b) || a.symbol.localeCompare(b.symbol)
            }["StoclioAI.useMemo[symbolMatches]"]).slice(0, 6);
        }
    }["StoclioAI.useMemo[symbolMatches]"], [
        symbol,
        universe
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoclioAI.useEffect": ()=>{
            const match = pathname.match(/^\/chart\/([^/]+)/);
            if (!match) return;
            try {
                setSymbol(decodeURIComponent(match[1]).toUpperCase());
            } catch  {
                setSymbol('');
            }
        }
    }["StoclioAI.useEffect"], [
        pathname
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoclioAI.useEffect": ()=>{
            if (!open || universe) return;
            let active = true;
            setSymbolsLoading(true);
            setSymbolListError('');
            fetch('/api/universe').then({
                "StoclioAI.useEffect": async (response)=>{
                    const result = await response.json();
                    if (!response.ok) throw new Error(typeof result.error === 'string' ? result.error : 'Could not load active stocks.');
                    if (!Array.isArray(result.symbols)) throw new Error('Stock list response was invalid.');
                    return result.symbols.flatMap({
                        "StoclioAI.useEffect": (stock)=>{
                            if (!stock || typeof stock !== 'object') return [];
                            const item = stock;
                            return typeof item.symbol === 'string' && typeof item.name === 'string' ? [
                                {
                                    symbol: item.symbol,
                                    name: item.name
                                }
                            ] : [];
                        }
                    }["StoclioAI.useEffect"]);
                }
            }["StoclioAI.useEffect"]).then({
                "StoclioAI.useEffect": (stocks)=>{
                    if (active) setUniverse(stocks);
                }
            }["StoclioAI.useEffect"]).catch({
                "StoclioAI.useEffect": (cause)=>{
                    if (active) setSymbolListError(cause instanceof Error ? cause.message : 'Stock suggestions are unavailable.');
                }
            }["StoclioAI.useEffect"]).finally({
                "StoclioAI.useEffect": ()=>{
                    if (active) setSymbolsLoading(false);
                }
            }["StoclioAI.useEffect"]);
            return ({
                "StoclioAI.useEffect": ()=>{
                    active = false;
                }
            })["StoclioAI.useEffect"];
        }
    }["StoclioAI.useEffect"], [
        open,
        universe
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoclioAI.useEffect": ()=>{
            feed.current?.scrollTo({
                top: feed.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }["StoclioAI.useEffect"], [
        messages,
        busy
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoclioAI.useEffect": ()=>{
            if (!open) return;
            const closeOnEscape = {
                "StoclioAI.useEffect.closeOnEscape": (event)=>{
                    if (event.key === 'Escape') setOpen(false);
                }
            }["StoclioAI.useEffect.closeOnEscape"];
            window.addEventListener('keydown', closeOnEscape);
            return ({
                "StoclioAI.useEffect": ()=>window.removeEventListener('keydown', closeOnEscape)
            })["StoclioAI.useEffect"];
        }
    }["StoclioAI.useEffect"], [
        open
    ]);
    const ask = async (text = question, selectedSymbol = symbol)=>{
        const prompt = text.trim();
        if (!prompt || busy) return;
        const requestedSymbol = selectedSymbol.trim().toUpperCase();
        setMessages((previous)=>[
                ...previous,
                {
                    role: 'user',
                    text: prompt
                }
            ]);
        setQuestion('');
        setError('');
        const scanIntent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stoclio$2d$ai$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["marketScanIntent"])(prompt);
        setBusyLabel(scanIntent?.kind === 'gainers' || scanIntent?.kind === 'losers' ? 'Checking latest NSE F&O quotes…' : scanIntent?.kind === 'setups' ? 'Scanning and ranking NSE F&O setups…' : 'Reviewing Stoclio data…');
        setBusy(true);
        try {
            const response = await fetch('/api/assistant', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    question: prompt,
                    symbol: requestedSymbol,
                    tf: timeframe
                })
            });
            const result = await response.json();
            if (!response.ok) throw new Error(typeof result.error === 'string' ? result.error : 'Stoclio AI could not answer right now.');
            setMessages((previous)=>[
                    ...previous,
                    {
                        role: 'assistant',
                        text: result.answer
                    }
                ]);
        } catch (cause) {
            setError(cause instanceof Error ? cause.message : 'Stoclio AI could not answer right now.');
        } finally{
            setBusy(false);
        }
    };
    const analyzeSymbol = (value = symbol)=>{
        const query = value.trim().toUpperCase();
        const exact = universe?.find((stock)=>stock.symbol === query);
        const selected = exact?.symbol ?? symbolMatches[0]?.symbol ?? '';
        if (!selected) {
            setError(universe ? 'Choose a stock from the active NSE F&O search results.' : 'Wait for the active NSE F&O stock list to load, then choose a result.');
            return;
        }
        if (busy) return;
        setSymbol(selected);
        setSymbolFocused(false);
        void ask('Explain setup', selected);
    };
    const selectSuggestion = (stock)=>analyzeSymbol(stock.symbol);
    const submit = (event)=>{
        event.preventDefault();
        void ask();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stoclio-ai-root",
        children: [
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "stoclio-ai-panel",
                role: "dialog",
                "aria-modal": "false",
                "aria-labelledby": "stoclio-ai-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "stoclio-ai-header",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "stoclio-ai-mark",
                                "aria-hidden": "true",
                                children: "✦"
                            }, void 0, false, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 129,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        id: "stoclio-ai-title",
                                        children: "Stoclio AI"
                                    }, void 0, false, {
                                        fileName: "[project]/components/StoclioAI.tsx",
                                        lineNumber: 130,
                                        columnNumber: 18
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Evidence-grounded market insights"
                                    }, void 0, false, {
                                        fileName: "[project]/components/StoclioAI.tsx",
                                        lineNumber: 130,
                                        columnNumber: 59
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 130,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "stoclio-ai-new",
                                onClick: ()=>{
                                    setMessages([
                                        welcome
                                    ]);
                                    setQuestion('');
                                    setError('');
                                },
                                "aria-label": "Start a new conversation",
                                children: "New chat"
                            }, void 0, false, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 131,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "stoclio-ai-close",
                                onClick: ()=>setOpen(false),
                                "aria-label": "Close Stoclio AI",
                                children: "×"
                            }, void 0, false, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 132,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/StoclioAI.tsx",
                        lineNumber: 128,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stoclio-ai-controls",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "stoclio-ai-symbol-field",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Stock symbol"
                                    }, void 0, false, {
                                        fileName: "[project]/components/StoclioAI.tsx",
                                        lineNumber: 136,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "stoclio-ai-symbol-control",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                value: symbol,
                                                onFocus: ()=>setSymbolFocused(true),
                                                onBlur: ()=>window.setTimeout(()=>setSymbolFocused(false), 120),
                                                onChange: (event)=>{
                                                    setSymbol(event.target.value.toUpperCase().replace(/[^A-Z0-9&\-\s]/g, '').slice(0, 40));
                                                    setSymbolFocused(true);
                                                },
                                                onKeyDown: (event)=>{
                                                    if (event.key === 'Enter') {
                                                        event.preventDefault();
                                                        if (symbolMatches.length) selectSuggestion(symbolMatches[0]);
                                                        else analyzeSymbol();
                                                    }
                                                    if (event.key === 'Escape') setSymbolFocused(false);
                                                },
                                                placeholder: "Search active F&O stock…",
                                                maxLength: 40,
                                                autoComplete: "off",
                                                role: "combobox",
                                                "aria-autocomplete": "list",
                                                "aria-expanded": symbolFocused && !!symbol.trim(),
                                                "aria-controls": "stoclio-ai-symbol-options",
                                                "aria-label": "Search active NSE F&O stocks",
                                                disabled: busy
                                            }, void 0, false, {
                                                fileName: "[project]/components/StoclioAI.tsx",
                                                lineNumber: 138,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                className: "stoclio-ai-analyze",
                                                onClick: ()=>analyzeSymbol(),
                                                disabled: busy || !symbol.trim(),
                                                children: "Analyze"
                                            }, void 0, false, {
                                                fileName: "[project]/components/StoclioAI.tsx",
                                                lineNumber: 161,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/StoclioAI.tsx",
                                        lineNumber: 137,
                                        columnNumber: 15
                                    }, this),
                                    symbolFocused && !!symbol.trim() && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "stoclio-ai-symbol-options",
                                        id: "stoclio-ai-symbol-options",
                                        role: "listbox",
                                        children: [
                                            symbolsLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "stoclio-ai-symbol-empty",
                                                role: "status",
                                                children: "Loading active NSE F&O stocks…"
                                            }, void 0, false, {
                                                fileName: "[project]/components/StoclioAI.tsx",
                                                lineNumber: 165,
                                                columnNumber: 38
                                            }, this),
                                            !symbolsLoading && symbolMatches.map((stock)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    role: "option",
                                                    "aria-selected": false,
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onPointerDown: (event)=>event.preventDefault(),
                                                        onClick: ()=>selectSuggestion(stock),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                children: stock.symbol
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/StoclioAI.tsx",
                                                                lineNumber: 169,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: stock.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/StoclioAI.tsx",
                                                                lineNumber: 169,
                                                                columnNumber: 46
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                                children: "F&O"
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/StoclioAI.tsx",
                                                                lineNumber: 169,
                                                                columnNumber: 71
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/components/StoclioAI.tsx",
                                                        lineNumber: 168,
                                                        columnNumber: 23
                                                    }, this)
                                                }, stock.symbol, false, {
                                                    fileName: "[project]/components/StoclioAI.tsx",
                                                    lineNumber: 167,
                                                    columnNumber: 21
                                                }, this)),
                                            !symbolsLoading && universe && !symbolMatches.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "stoclio-ai-symbol-empty",
                                                children: "No active NSE F&O stock matches your search."
                                            }, void 0, false, {
                                                fileName: "[project]/components/StoclioAI.tsx",
                                                lineNumber: 173,
                                                columnNumber: 76
                                            }, this),
                                            !symbolsLoading && !universe && symbolListError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "stoclio-ai-symbol-empty",
                                                children: symbolListError
                                            }, void 0, false, {
                                                fileName: "[project]/components/StoclioAI.tsx",
                                                lineNumber: 174,
                                                columnNumber: 71
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/StoclioAI.tsx",
                                        lineNumber: 164,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 135,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Timeframe"
                                    }, void 0, false, {
                                        fileName: "[project]/components/StoclioAI.tsx",
                                        lineNumber: 179,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: timeframe,
                                        onChange: (event)=>{
                                            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isTimeframe"])(event.target.value)) setTimeframe(event.target.value);
                                        },
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TIMEFRAMES"].map((tf)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: tf,
                                                children: tf.toUpperCase()
                                            }, tf, false, {
                                                fileName: "[project]/components/StoclioAI.tsx",
                                                lineNumber: 181,
                                                columnNumber: 39
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/StoclioAI.tsx",
                                        lineNumber: 180,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 178,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/StoclioAI.tsx",
                        lineNumber: 134,
                        columnNumber: 11
                    }, this),
                    symbolListError && !universe && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "stoclio-ai-symbol-hint",
                        role: "status",
                        children: [
                            "Could not load active F&O stocks: ",
                            symbolListError
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/StoclioAI.tsx",
                        lineNumber: 185,
                        columnNumber: 44
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stoclio-ai-messages",
                        ref: feed,
                        "aria-live": "polite",
                        children: [
                            messages.map((message, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `stoclio-ai-message ${message.role}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: message.text
                                        }, void 0, false, {
                                            fileName: "[project]/components/StoclioAI.tsx",
                                            lineNumber: 189,
                                            columnNumber: 17
                                        }, this),
                                        message.role === 'assistant' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "stoclio-ai-copy",
                                            onClick: ()=>void navigator.clipboard?.writeText(message.text),
                                            "aria-label": "Copy response",
                                            children: "Copy"
                                        }, void 0, false, {
                                            fileName: "[project]/components/StoclioAI.tsx",
                                            lineNumber: 191,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, `${index}-${message.role}`, true, {
                                    fileName: "[project]/components/StoclioAI.tsx",
                                    lineNumber: 188,
                                    columnNumber: 15
                                }, this)),
                            busy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "stoclio-ai-message assistant",
                                role: "status",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: busyLabel
                                }, void 0, false, {
                                    fileName: "[project]/components/StoclioAI.tsx",
                                    lineNumber: 195,
                                    columnNumber: 82
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 195,
                                columnNumber: 22
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/StoclioAI.tsx",
                        lineNumber: 186,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stoclio-ai-suggestions",
                        children: suggestions.map((text)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                disabled: busy,
                                onClick: ()=>void ask(text),
                                children: text
                            }, text, false, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 198,
                                columnNumber: 38
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/StoclioAI.tsx",
                        lineNumber: 197,
                        columnNumber: 11
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "stoclio-ai-error",
                        role: "alert",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/components/StoclioAI.tsx",
                        lineNumber: 200,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "stoclio-ai-form",
                        onSubmit: submit,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "sr-only",
                                htmlFor: "stoclio-ai-question",
                                children: "Ask Stoclio AI"
                            }, void 0, false, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 202,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: "stoclio-ai-question",
                                value: question,
                                onChange: (event)=>setQuestion(event.target.value),
                                placeholder: "Ask about this setup…",
                                maxLength: 500,
                                disabled: busy
                            }, void 0, false, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 203,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                disabled: busy || !question.trim(),
                                "aria-label": "Send question",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Icon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    name: "send",
                                    size: 17
                                }, void 0, false, {
                                    fileName: "[project]/components/StoclioAI.tsx",
                                    lineNumber: 204,
                                    columnNumber: 98
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/StoclioAI.tsx",
                                lineNumber: 204,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/StoclioAI.tsx",
                        lineNumber: 201,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "stoclio-ai-disclaimer",
                        children: "Specialized Stoclio analysis—not a general-purpose AI or trade recommendation. Uses available Stoclio data; no external AI service."
                    }, void 0, false, {
                        fileName: "[project]/components/StoclioAI.tsx",
                        lineNumber: 206,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/StoclioAI.tsx",
                lineNumber: 127,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: `stoclio-ai-launcher${open ? ' open' : ''}`,
                onClick: ()=>setOpen((value)=>!value),
                "aria-label": open ? 'Close Stoclio AI assistant' : 'Open Stoclio AI assistant',
                "aria-expanded": open,
                children: open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    "aria-hidden": "true",
                    children: "×"
                }, void 0, false, {
                    fileName: "[project]/components/StoclioAI.tsx",
                    lineNumber: 210,
                    columnNumber: 17
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": "true",
                            children: "✦"
                        }, void 0, false, {
                            fileName: "[project]/components/StoclioAI.tsx",
                            lineNumber: 210,
                            columnNumber: 55
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "stoclio-ai-launcher-label",
                            children: "Stoclio AI"
                        }, void 0, false, {
                            fileName: "[project]/components/StoclioAI.tsx",
                            lineNumber: 210,
                            columnNumber: 88
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/StoclioAI.tsx",
                    lineNumber: 210,
                    columnNumber: 53
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/StoclioAI.tsx",
                lineNumber: 209,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/StoclioAI.tsx",
        lineNumber: 125,
        columnNumber: 5
    }, this);
}
_s(StoclioAI, "GtyJW92smLLLTSMyF0407h7oti0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = StoclioAI;
var _c;
__turbopack_context__.k.register(_c, "StoclioAI");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/TermsAcceptanceGate.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TermsAcceptanceGate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function TermsAcceptanceGate({ children }) {
    _s();
    const [accepted, setAccepted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [acknowledged, setAcknowledged] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TermsAcceptanceGate.useEffect": ()=>{
            try {
                if (sessionStorage.getItem('stoclio:terms-accepted') === 'true') setAccepted(true);
            } catch  {}
        }
    }["TermsAcceptanceGate.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            children,
            !accepted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "terms-gate",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "terms-dialog card glass",
                    role: "dialog",
                    "aria-modal": "true",
                    "aria-labelledby": "terms-title",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            id: "terms-title",
                            children: "Terms & risk notice"
                        }, void 0, false, {
                            fileName: "[project]/components/TermsAcceptanceGate.tsx",
                            lineNumber: 22,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Stoclio provides educational market analytics and does not provide investment advice. Analysis and trade plans may be delayed or inaccurate, and trading in futures and options involves substantial risk."
                        }, void 0, false, {
                            fileName: "[project]/components/TermsAcceptanceGate.tsx",
                            lineNumber: 23,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "terms-agreement",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "checkbox",
                                    checked: acknowledged,
                                    onChange: (event)=>setAcknowledged(event.target.checked)
                                }, void 0, false, {
                                    fileName: "[project]/components/TermsAcceptanceGate.tsx",
                                    lineNumber: 28,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "I have read and understand this notice and agree to use Stoclio at my own risk."
                                }, void 0, false, {
                                    fileName: "[project]/components/TermsAcceptanceGate.tsx",
                                    lineNumber: 33,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/TermsAcceptanceGate.tsx",
                            lineNumber: 27,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn btn-primary",
                            disabled: !acknowledged,
                            onClick: ()=>{
                                try {
                                    sessionStorage.setItem('stoclio:terms-accepted', 'true');
                                } catch  {}
                                setAccepted(true);
                            },
                            children: "Accept and enter"
                        }, void 0, false, {
                            fileName: "[project]/components/TermsAcceptanceGate.tsx",
                            lineNumber: 35,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/TermsAcceptanceGate.tsx",
                    lineNumber: 21,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/TermsAcceptanceGate.tsx",
                lineNumber: 20,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/TermsAcceptanceGate.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(TermsAcceptanceGate, "FJHLkV7Vmy9GQbHBZ10eD3bTMuo=");
_c = TermsAcceptanceGate;
var _c;
__turbopack_context__.k.register(_c, "TermsAcceptanceGate");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/TimeframeProvider.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TimeframeProvider,
    "useTimeframe",
    ()=>useTimeframe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
const TimeframeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
const STORAGE_KEY = 'stoclio:timeframe:v2';
const LEGACY_STORAGE_KEY = 'stoclio:timeframe';
function TimeframeProvider({ children }) {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])() ?? '/';
    const search = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])().toString();
    const scope = pathname === '/' ? 'home' : pathname.split('/')[1] || 'home';
    const [timeframes, setTimeframes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [readyScope, setReadyScope] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TimeframeProvider.useEffect": ()=>{
            const urlTimeframe = new URLSearchParams(search).get('tf');
            let restored = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isTimeframe"])(urlTimeframe) ? urlTimeframe : null;
            if (!restored) {
                try {
                    const saved = localStorage.getItem(`${STORAGE_KEY}:${scope}`);
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isTimeframe"])(saved)) restored = saved;
                    else if (scope === 'home') {
                        const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
                        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isTimeframe"])(legacy)) restored = legacy;
                    }
                } catch  {}
            }
            if (restored) setTimeframes({
                "TimeframeProvider.useEffect": (current)=>({
                        ...current,
                        [scope]: restored
                    })
            }["TimeframeProvider.useEffect"]);
            setReadyScope(scope);
        }
    }["TimeframeProvider.useEffect"], [
        scope,
        search
    ]);
    const setTimeframe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TimeframeProvider.useCallback[setTimeframe]": (next)=>{
            setTimeframes({
                "TimeframeProvider.useCallback[setTimeframe]": (current)=>({
                        ...current,
                        [scope]: next
                    })
            }["TimeframeProvider.useCallback[setTimeframe]"]);
            try {
                localStorage.setItem(`${STORAGE_KEY}:${scope}`, next);
            } catch  {}
        }
    }["TimeframeProvider.useCallback[setTimeframe]"], [
        scope
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TimeframeContext.Provider, {
        value: {
            timeframe: timeframes[scope] ?? '15m',
            setTimeframe,
            hydrated: readyScope === scope
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/TimeframeProvider.tsx",
        lineNumber: 41,
        columnNumber: 10
    }, this);
}
_s(TimeframeProvider, "n37Vesv7BIJwc2RnGvxxjc/o6Cc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = TimeframeProvider;
function useTimeframe() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(TimeframeContext);
    if (!context) throw new Error('useTimeframe must be used within TimeframeProvider.');
    return [
        context.timeframe,
        context.setTimeframe,
        context.hydrated
    ];
}
_s1(useTimeframe, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "TimeframeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/chartCache.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cachedChart",
    ()=>cachedChart,
    "prefetchChart",
    ()=>prefetchChart,
    "rememberChart",
    ()=>rememberChart
]);
'use client';
const cache = new Map();
const key = (s, tf)=>`${s}|${tf}`;
function prefetchChart(symbol, tf, refresh = false) {
    const k = key(symbol, tf), e = cache.get(k);
    if (!refresh && e && Date.now() - e.at < 20000) return e.p;
    const p = fetch(`/api/candles?symbol=${encodeURIComponent(symbol)}&tf=${tf}`, {
        cache: 'no-store'
    }).then(async (r)=>{
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || 'Failed');
        return j;
    });
    p.catch(()=>{
        if (cache.get(k)?.p === p) cache.delete(k);
    });
    cache.set(k, {
        at: Date.now(),
        p
    });
    if (cache.size > 60) cache.delete(cache.keys().next().value);
    return p;
}
function cachedChart(symbol, tf, maxAgeMs = 20000) {
    const e = cache.get(key(symbol, tf));
    return e && Date.now() - e.at < maxAgeMs ? e.p : null;
}
function rememberChart(symbol, tf, data, at = Date.now()) {
    cache.set(key(symbol, tf), {
        at,
        p: Promise.resolve(data)
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/marketFeedStore.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getLiveQuote",
    ()=>getLiveQuote,
    "publishLiveQuote",
    ()=>publishLiveQuote,
    "setMarketFeedStatus",
    ()=>setMarketFeedStatus,
    "subscribeLiveQuotes",
    ()=>subscribeLiveQuotes,
    "useMarketFeedStatus",
    ()=>useMarketFeedStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const quotes = new Map();
const listeners = new Map();
const statusListeners = new Set();
let feedStatus = 'closed';
function setMarketFeedStatus(status) {
    if (feedStatus === status) return;
    feedStatus = status;
    statusListeners.forEach((listener)=>listener());
}
function useMarketFeedStatus() {
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])({
        "useMarketFeedStatus.useSyncExternalStore": (listener)=>{
            statusListeners.add(listener);
            return ({
                "useMarketFeedStatus.useSyncExternalStore": ()=>statusListeners.delete(listener)
            })["useMarketFeedStatus.useSyncExternalStore"];
        }
    }["useMarketFeedStatus.useSyncExternalStore"], {
        "useMarketFeedStatus.useSyncExternalStore": ()=>feedStatus
    }["useMarketFeedStatus.useSyncExternalStore"], {
        "useMarketFeedStatus.useSyncExternalStore": ()=>'closed'
    }["useMarketFeedStatus.useSyncExternalStore"]);
}
_s(useMarketFeedStatus, "FpwL93IKMLJZuQQXefVtWynbBPQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
function publishLiveQuote(symbol, quote) {
    quotes.set(symbol, quote);
    listeners.get(symbol)?.forEach((listener)=>listener());
}
function getLiveQuote(symbol) {
    return quotes.get(symbol);
}
function subscribeLiveQuotes(symbols, listener) {
    for (const symbol of symbols){
        const subscribers = listeners.get(symbol) ?? new Set();
        subscribers.add(listener);
        listeners.set(symbol, subscribers);
    }
    return ()=>{
        for (const symbol of symbols){
            const subscribers = listeners.get(symbol);
            subscribers?.delete(listener);
            if (!subscribers?.size) listeners.delete(symbol);
        }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/useScan.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ScanSeedContext",
    ()=>ScanSeedContext,
    "prefetchScan",
    ()=>prefetchScan,
    "seedScan",
    ()=>seedScan,
    "useLiveQuotes",
    ()=>useLiveQuotes,
    "useScan",
    ()=>useScan
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/TimeframeProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/marketFeedStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/scan-health.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/refresh-policy.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const store = new Map();
function isScanFor(value, tf) {
    if (!value || typeof value !== 'object') return false;
    const scan = value;
    return scan.tf === tf && Number.isFinite(scan.at) && Array.isArray(scan.rows);
}
function entry(tf) {
    let e = store.get(tf);
    if (!e) {
        e = {
            data: null,
            error: null,
            loading: true,
            retryAt: 0,
            inflight: null,
            subs: new Set(),
            timer: null
        };
        store.set(tf, e);
    }
    return e;
}
const notify = (e)=>e.subs.forEach((f)=>f());
function load(tf) {
    const e = entry(tf);
    if (e.retryAt > Date.now()) return Promise.resolve();
    if (e.inflight) return e.inflight;
    e.inflight = (async ()=>{
        try {
            const r = await fetch(`/api/scan?tf=${tf}`, {
                signal: AbortSignal.timeout(240000)
            });
            const body = await r.json().catch(()=>null);
            if (!r.ok) {
                const seconds = Number(r.headers.get('Retry-After'));
                e.retryAt = Date.now() + (Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : 30000);
                const message = body && typeof body === 'object' && 'error' in body && typeof body.error === 'string' ? body.error : 'Market data is temporarily unavailable.';
                throw new Error(message);
            }
            if (!isScanFor(body, tf)) throw new Error(`Market data response did not match the selected ${tf.toUpperCase()} timeframe.`);
            e.data = body;
            e.error = null;
            e.retryAt = 0;
            try {
                localStorage.setItem(`stoclio:scan:${tf}`, JSON.stringify(body));
            } catch  {}
        } catch (err) {
            if (e.retryAt <= Date.now()) e.retryAt = Date.now() + 30000;
            e.error = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scan$2d$health$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scanErrorMessage"])(err);
        } finally{
            e.loading = false;
            e.inflight = null;
            notify(e);
        }
    })();
    return e.inflight;
}
function seedScan(tf, data) {
    if (!data || data.tf !== tf) return;
    const e = entry(tf);
    if (!e.data || e.data.at < data.at) {
        e.data = data;
        e.loading = false;
        e.error = null;
    }
}
const prefetchScan = (tf)=>{
    const e = entry(tf);
    if (!e.data || Date.now() - e.data.at > (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scanRefreshMs"])(tf)) load(tf);
};
function restore(tf) {
    const e = entry(tf);
    if (e.data) return;
    try {
        const raw = localStorage.getItem(`stoclio:scan:${tf}`);
        if (!raw) return;
        const d = JSON.parse(raw);
        if (isScanFor(d, tf) && d.at <= Date.now() && Date.now() - d.at < 3 * 86400000) {
            e.data = d;
            e.loading = false;
            notify(e);
        }
    } catch  {}
}
const ScanSeedContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function useScan(tf, initial) {
    _s();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ScanSeedContext);
    const [, , hydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTimeframe"])();
    const init = initial && initial.tf === tf ? initial : ctx && ctx.tf === tf ? ctx : null;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    seedScan(tf, init);
    const [, force] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useScan.useEffect": ()=>{
            if (!hydrated) return;
            const e = entry(tf);
            const sub = {
                "useScan.useEffect.sub": ()=>force({
                        "useScan.useEffect.sub": (x)=>x + 1
                    }["useScan.useEffect.sub"])
            }["useScan.useEffect.sub"];
            e.subs.add(sub);
            restore(tf); // last-seen data from this browser shows instantly while fresh data loads
            if (!e.data || Date.now() - e.data.at > (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scanRefreshMs"])(tf)) load(tf);
            if (!e.timer) e.timer = setInterval({
                "useScan.useEffect": ()=>{
                    if (document.visibilityState === 'visible' && ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMarketOpen"])() || !e.data || !!e.error)) load(tf);
                }
            }["useScan.useEffect"], (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$refresh$2d$policy$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["scanRefreshMs"])(tf));
            force({
                "useScan.useEffect": (x)=>x + 1
            }["useScan.useEffect"]);
            return ({
                "useScan.useEffect": ()=>{
                    e.subs.delete(sub);
                    if (!e.subs.size && e.timer) {
                        clearInterval(e.timer);
                        e.timer = null;
                    }
                }
            })["useScan.useEffect"];
        }
    }["useScan.useEffect"], [
        tf,
        hydrated
    ]);
    const e = entry(tf);
    return {
        data: e.data,
        error: e.error,
        loading: e.loading && !e.data,
        reload: ()=>load(tf)
    };
}
_s(useScan, "9a+8svQVnug6NTnJbrX1gFSznIc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$TimeframeProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTimeframe"]
    ];
});
function useLiveQuotes(symbols) {
    _s1();
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const feedStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMarketFeedStatus"])();
    const key = Array.from(new Set(symbols)).join(',');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLiveQuotes.useEffect": ()=>{
            if (!key) return;
            let stop = false;
            const watched = key.split(',');
            const syncStream = {
                "useLiveQuotes.useEffect.syncStream": ()=>{
                    const live = {};
                    for (const symbol of watched){
                        const quote = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLiveQuote"])(symbol);
                        if (quote) live[symbol] = quote;
                    }
                    if (!stop && Object.keys(live).length) setQ({
                        "useLiveQuotes.useEffect.syncStream": (previous)=>({
                                ...previous,
                                ...live
                            })
                    }["useLiveQuotes.useEffect.syncStream"]);
                }
            }["useLiveQuotes.useEffect.syncStream"];
            const unsubscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subscribeLiveQuotes"])(watched, syncStream);
            syncStream();
            const tick = {
                "useLiveQuotes.useEffect.tick": async ()=>{
                    if (document.visibilityState !== 'visible') return;
                    try {
                        const chunks = Array.from({
                            length: Math.ceil(watched.length / 100)
                        }, {
                            "useLiveQuotes.useEffect.tick.chunks": (_, i)=>watched.slice(i * 100, (i + 1) * 100)
                        }["useLiveQuotes.useEffect.tick.chunks"]);
                        const results = await Promise.all(chunks.map({
                            "useLiveQuotes.useEffect.tick": async (chunk)=>{
                                const r = await fetch(`/api/quotes?symbols=${encodeURIComponent(chunk.join(','))}`);
                                if (!r.ok) return {};
                                const j = await r.json();
                                const quotes = j.quotes && typeof j.quotes === 'object' ? j.quotes : {};
                                const receivedAt = Number(j.at) || Date.now();
                                return Object.fromEntries(Object.entries(quotes).flatMap({
                                    "useLiveQuotes.useEffect.tick": ([symbol, quote])=>Number.isFinite(quote.ltp) && Number.isFinite(quote.changePct) ? [
                                            [
                                                symbol,
                                                {
                                                    ltp: quote.ltp,
                                                    changePct: quote.changePct,
                                                    receivedAt
                                                }
                                            ]
                                        ] : []
                                }["useLiveQuotes.useEffect.tick"]));
                            }
                        }["useLiveQuotes.useEffect.tick"]));
                        if (!stop) setQ({
                            "useLiveQuotes.useEffect.tick": (previous)=>{
                                const next = {
                                    ...previous
                                };
                                for (const [symbol, quote] of Object.entries(Object.assign({}, ...results))){
                                    if (!next[symbol] || quote.receivedAt >= next[symbol].receivedAt) next[symbol] = quote;
                                }
                                for (const symbol of watched){
                                    const quote = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLiveQuote"])(symbol);
                                    if (quote && (!next[symbol] || quote.receivedAt >= next[symbol].receivedAt)) next[symbol] = quote;
                                }
                                return next;
                            }
                        }["useLiveQuotes.useEffect.tick"]);
                    } catch  {}
                }
            }["useLiveQuotes.useEffect.tick"];
            tick();
            const id = setInterval({
                "useLiveQuotes.useEffect.id": ()=>{
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isMarketOpen"])() && feedStatus !== 'connected') void tick();
                }
            }["useLiveQuotes.useEffect.id"], 1000);
            return ({
                "useLiveQuotes.useEffect": ()=>{
                    stop = true;
                    clearInterval(id);
                    unsubscribe();
                }
            })["useLiveQuotes.useEffect"];
        }
    }["useLiveQuotes.useEffect"], [
        key,
        feedStatus
    ]);
    return q;
}
_s1(useLiveQuotes, "QxRYFEUbNcjpsXjZghKgegaUJ1g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$marketFeedStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMarketFeedStatus"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/indicators.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/refresh-policy.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/scan-health.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/stoclio-ai.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "answerMarketMovers",
    ()=>answerMarketMovers,
    "answerStoclioAI",
    ()=>answerStoclioAI,
    "isMarketScanQuestion",
    ()=>isMarketScanQuestion,
    "marketScanIntent",
    ()=>marketScanIntent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/time.ts [app-client] (ecmascript)");
;
;
const matches = (question, terms)=>terms.test(question.toLowerCase());
const price = (value)=>value.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
const signed = (value, digits = 2)=>`${value >= 0 ? '+' : ''}${value.toFixed(digits)}`;
const direction = (value)=>value > 0 ? 'above' : value < 0 ? 'below' : 'at';
function marketScanIntent(question) {
    const limit = Math.max(1, Math.min(10, Number(question.match(/\btop\s+(\d{1,2})\b/i)?.[1] ?? 5)));
    if (matches(question, /\b(gainers?|gaining|advancers?|rising|top performers?)\b/)) return {
        kind: 'gainers',
        side: null,
        limit
    };
    if (matches(question, /\b(losers?|losing|decliners?|falling|top laggards?)\b/)) return {
        kind: 'losers',
        side: null,
        limit
    };
    if (matches(question, /\b(top|best|strongest|leading|ranked|ranking)\b/) && matches(question, /\b(stocks?|shares?|equities|setups|scrips?)\b/)) {
        const side = matches(question, /\b(bullish|bull|long)\b/) ? 'bullish' : matches(question, /\b(bearish|bear|short)\b/) ? 'bearish' : null;
        return {
            kind: 'setups',
            side,
            limit
        };
    }
    return null;
}
const isMarketScanQuestion = (question)=>marketScanIntent(question) != null;
function generalAnswer(question) {
    if (isMarketScanQuestion(question)) {
        return 'I can show daily gainers/losers or rank qualifying setups across active NSE F&O stocks. Choose a timeframe and ask for “top 5 gainers”, “top 5 losers”, or “top 5 setups”.';
    }
    if (matches(question, /\b(daily|today|day change|day high|day low|day volume)\b/)) {
        return 'Choose an active NSE F&O symbol to see its latest daily price, change, open, high, low, volume, quote time, and selected-timeframe setup.';
    }
    if (matches(question, /\b(score|scores|scoring|rank|model|probability)\b/)) {
        return 'Stoclio combines price structure, directional bias, order-block proximity, and available market context to rank setups. The 0–100 score is a relative ranking, not a probability or a forecast. A model estimate is shown separately and is not guaranteed to be calibrated.';
    }
    if (matches(question, /\b(timeframes?|intervals?|history|data)\b/)) {
        return `Stoclio supports ${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TIMEFRAMES"].map((tf)=>tf.toUpperCase()).join(', ')}. History and enrichment availability vary by symbol and interval. Stoclio AI reports the data actually available in the selected snapshot; missing context is not treated as a neutral signal.`;
    }
    if (matches(question, /\b(option|oi|open interest|derivative|f&o)\b/)) {
        return 'For an active F&O symbol, Stoclio AI can explain available futures open-interest buildup, option-chain walls, put/call ratio, max pain, and how reported context affected the setup score. These values may be unavailable or delayed; the answer identifies missing fields rather than filling them in.';
    }
    return 'I’m Stoclio’s market-analysis assistant. Enter an active F&O symbol to explore its setup, technical indicators, support and resistance, market structure, multi-timeframe alignment, derivatives context, and data freshness. I explain Stoclio data; I do not provide personalized trade recommendations.';
}
function marketScanAnswer(question, scan) {
    const intent = marketScanIntent(question);
    if (!intent) return generalAnswer(question);
    const quoteRows = scan.rows.filter((row)=>row.changePct != null && Number.isFinite(row.changePct));
    const quoteCoverage = scan.quoteCoverage == null ? `${quoteRows.length}/${scan.total}` : `${Math.round(scan.quoteCoverage * scan.total)}/${scan.total}`;
    if (intent.kind !== 'setups') {
        const sorted = [
            ...quoteRows
        ].sort((a, b)=>intent.kind === 'gainers' ? (b.changePct ?? -Infinity) - (a.changePct ?? -Infinity) : (a.changePct ?? Infinity) - (b.changePct ?? Infinity));
        const movers = sorted.slice(0, intent.limit);
        const label = intent.kind === 'gainers' ? 'gainers' : 'losers';
        const sampledAt = scan.quoteAt ?? scan.at;
        const heading = `Top ${intent.limit} NSE F&O ${label} · daily change · quotes ${quoteCoverage} · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(sampledAt, true)} IST`;
        if (!movers.length) return `${heading}\nDaily quote changes are unavailable in this scan. Try again after quote data refreshes.`;
        return [
            heading,
            ...movers.map((row, index)=>`${index + 1}. ${row.symbol} · ${signed(row.changePct ?? 0)}% · ₹${price(row.ltp)}`),
            `${scan.scanned}/${scan.total} F&O stocks were scanned. Daily movers use the latest available quote versus the previous close; after market close, these reflect the last session.`
        ].join('\n');
    }
    const side = intent.side;
    const limit = intent.limit;
    const rows = scan.rows.filter((row)=>!row.choppy && row.zone && !row.ctx.flags.ban && row.bias !== 'neutral' && (!side || row.bias === side)).slice(0, limit);
    const heading = `Top ${limit} ${side ? `${side} ` : ''}qualifying NSE F&O setups · ${scan.tf.toUpperCase()} · scan ${scan.scanned}/${scan.total} · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(scan.at, true)} IST`;
    if (!rows.length) {
        return `${heading}\nNo qualifying setups were found in this scan. Try another timeframe or check again after the next data refresh. This is a market scan, not a trade recommendation.`;
    }
    const list = rows.map((row, index)=>{
        const zone = row.zone ? ` · ${row.bias === 'bullish' ? 'demand' : 'supply'} ${price(row.zone.bottom)}–${price(row.zone.top)}` : '';
        return `${index + 1}. ${row.symbol} · ${row.bias} · rank ${row.rank} · score ${row.score}/100 · ₹${price(row.ltp)}${zone}`;
    });
    return [
        heading,
        ...list,
        'Ranked by Stoclio setup score and order-block proximity. Ranking is not a forecast or personalized recommendation.'
    ].join('\n');
}
function answerMarketMovers(question, stocks, total) {
    const intent = marketScanIntent(question);
    if (!intent || intent.kind === 'setups') return generalAnswer(question);
    const ordered = [
        ...stocks
    ].filter((stock)=>Number.isFinite(stock.changePct)).sort((a, b)=>intent.kind === 'gainers' ? b.changePct - a.changePct : a.changePct - b.changePct);
    const movers = ordered.slice(0, intent.limit);
    const sampledAt = stocks.reduce((oldest, stock)=>oldest == null ? stock.receivedAt : Math.min(oldest, stock.receivedAt), null);
    const label = intent.kind === 'gainers' ? 'gainers' : 'losers';
    const heading = `Top ${intent.limit} NSE F&O ${label} · daily change · quotes ${ordered.length}/${total}${sampledAt ? ` · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(sampledAt, true)} IST` : ''}`;
    if (!movers.length) return `${heading}\nDaily quote changes are unavailable. Try again after quote data refreshes.`;
    return [
        heading,
        ...movers.map((row, index)=>`${index + 1}. ${row.symbol} · ${signed(row.changePct)}% · ₹${price(row.ltp)}`),
        `Daily movers use the latest available quote versus the previous close; after market close, these reflect the last session.`
    ].join('\n');
}
function setupSection(snapshot, analysis) {
    const bias = analysis.choppy ? 'range-bound' : analysis.bias;
    const lines = [
        `Setup: ${bias} · score ${analysis.score}/100 (a relative ranking, not a probability).`,
        `Last analyzed price: ${price(analysis.last)} · RSI(14) ${analysis.rsi.toFixed(1)} · relative volume ${analysis.rvol.toFixed(2)}×.`
    ];
    if (analysis.activeZone) {
        const zone = analysis.activeZone;
        lines.push(`Active ${zone.side === 'bull' ? 'demand' : 'supply'} order block: ${price(zone.bottom)}–${price(zone.top)} · strength ${zone.strength.toFixed(0)}/100 · ${zone.touches} touch${zone.touches === 1 ? '' : 'es'}${zone.hasFVG ? ' · FVG confluence' : ''}.`);
    } else {
        lines.push('No active order block is available on this timeframe.');
    }
    if (snapshot.ctx?.adjustments.length) {
        lines.push(`Score context: ${snapshot.ctx.adjustments.map((item)=>`${item.label} (${signed(item.delta)})`).join('; ')}.`);
    } else {
        lines.push('No additional score adjustments were reported in this snapshot.');
    }
    if (analysis.pModel != null) {
        lines.push(snapshot.model.fitted ? `Model estimate: ${(analysis.pModel * 100).toFixed(1)}%; treat as an estimate, not a guaranteed or necessarily calibrated probability.` : 'A prior-model estimate is present but is not a calibrated probability.');
    }
    return lines;
}
function technicalSection(analysis) {
    const emaPosition = analysis.ema20 > analysis.ema50 ? 'EMA20 is above EMA50' : analysis.ema20 < analysis.ema50 ? 'EMA20 is below EMA50' : 'EMA20 and EMA50 are equal';
    const lines = [
        `RSI(14): ${analysis.rsi.toFixed(1)} · ${analysis.rsi >= 70 ? 'upper momentum zone' : analysis.rsi <= 30 ? 'lower momentum zone' : 'between the commonly watched 30/70 levels'}.`,
        `${emaPosition} (${price(analysis.ema20)} / ${price(analysis.ema50)}); last price is ${direction(analysis.last - analysis.ema20)} EMA20.`,
        `ATR(14): ${price(analysis.atr)} (${analysis.last ? (analysis.atr / analysis.last * 100).toFixed(2) : '0.00'}% of price) · efficiency ratio ${analysis.er.toFixed(2)} · relative volume ${analysis.rvol.toFixed(2)}×.`
    ];
    lines.push(analysis.vwap == null ? 'VWAP is not available for this snapshot.' : `Session VWAP: ${price(analysis.vwap)} · last price is ${direction(analysis.last - analysis.vwap)} VWAP.`);
    return lines;
}
function levelsSection(analysis) {
    const lines = [
        `Support: ${analysis.support == null ? 'not available' : price(analysis.support)} · resistance: ${analysis.resistance == null ? 'not available' : price(analysis.resistance)}.`
    ];
    if (analysis.activeZone) {
        lines.push(`Active ${analysis.activeZone.side === 'bull' ? 'demand' : 'supply'} zone: ${price(analysis.activeZone.bottom)}–${price(analysis.activeZone.top)}.`);
    } else {
        lines.push('No active order-block zone is available.');
    }
    if (analysis.plan) {
        const plan = analysis.plan;
        const targets = plan.tps.map((target, i)=>`TP${i + 1} ${price(target.price)} (${target.r.toFixed(2)}R, ${target.source})`).join(' · ');
        lines.push(`Analytical levels only: ${plan.side} entry ${price(plan.entry)} · stop ${price(plan.sl)} · risk ${price(plan.risk)} (${plan.riskPct.toFixed(2)}%) · ${targets || 'no targets'} · ${plan.trigger === 'pullback' ? 'pullback' : 'entry'} trigger · validity ${plan.validity}.`);
    } else {
        lines.push('No trade plan is available for this setup.');
    }
    if (analysis.liquidityLevel != null) lines.push(`Nearest tracked liquidity level: ${price(analysis.liquidityLevel)}.`);
    return lines;
}
function structureSection(analysis) {
    const lines = [];
    const event = analysis.events.at(-1);
    lines.push(event ? `Latest structure event: ${event.kind} ${event.dir === 'bull' ? 'bullish' : 'bearish'} at ${price(event.level)} · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(event.t, true)} IST.` : 'No recent break-of-structure or change-of-character event is reported.');
    const sweep = analysis.sweeps.at(-1);
    lines.push(sweep ? `Latest liquidity sweep: ${sweep.side}-side liquidity near ${price(sweep.price)} · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(sweep.t, true)} IST.` : 'No recent liquidity sweep is reported.');
    const pools = analysis.liquidity.slice().sort((a, b)=>b.count - a.count).slice(0, 3);
    if (pools.length) lines.push(`Tracked liquidity pools: ${pools.map((pool)=>`${pool.side}-side ${price(pool.price)} (${pool.count} touches)`).join('; ')}.`);
    const gaps = analysis.fvgs.filter((gap)=>!gap.filled).slice(-3);
    if (gaps.length) lines.push(`Unfilled fair-value gaps: ${gaps.map((gap)=>`${gap.side} ${price(gap.bottom)}–${price(gap.top)}`).join('; ')}.`);
    else lines.push('No unfilled fair-value gaps are reported.');
    return lines;
}
function contextSection(ctx) {
    if (!ctx) return [
        'Market-context enrichment is not available in this snapshot.'
    ];
    const lines = [];
    if (ctx.htf?.frames.length) {
        lines.push(`Higher-timeframe trend: ${ctx.htf.frames.map((frame)=>`${frame.tf.toUpperCase()} ${frame.label}`).join(' · ')} · ${ctx.htf.confluence ? 'order-block confluence present' : 'no order-block confluence reported'}.`);
    } else {
        lines.push('Higher-timeframe trend data is unavailable.');
    }
    if (ctx.oi) {
        lines.push(`Futures OI: ${ctx.oi.buildup} · OI ${signed(ctx.oi.oiChgPct)}% · price ${signed(ctx.oi.priceChgPct)}%.`);
    } else {
        lines.push('Futures open-interest context is unavailable.');
    }
    if (ctx.regime) {
        lines.push(`Index regime: ${ctx.regime.ref} correlation ${ctx.regime.corr.toFixed(2)} · beta ${ctx.regime.beta.toFixed(2)}${ctx.regime.against ? ' · trend is against this setup' : ''}${ctx.regime.vixPenalty ? ' · volatility penalty applied' : ''}.`);
    } else {
        lines.push('Index correlation/regime context is unavailable.');
    }
    if (ctx.walls) {
        const walls = ctx.walls;
        lines.push(`Options snapshot: call wall ${walls.callWall == null ? 'unavailable' : price(walls.callWall)} · put wall ${walls.putWall == null ? 'unavailable' : price(walls.putWall)} · PCR ${walls.pcr == null ? 'unavailable' : walls.pcr.toFixed(2)} · max pain ${walls.maxPain == null ? 'unavailable' : price(walls.maxPain)} · ATM IV ${walls.atmIv == null ? 'unavailable' : `${walls.atmIv.toFixed(1)}%`}.`);
    } else {
        lines.push('Option-chain walls and statistics are unavailable.');
    }
    if (ctx.flags.ban) lines.push('Market status: this symbol is under an F&O ban.');
    if (ctx.flags.earnings) lines.push(`Results-calendar date: ${ctx.flags.earnings}.`);
    return lines;
}
function freshnessSection(snapshot) {
    const candles = snapshot.candles;
    const first = candles[0]?.t;
    const latest = candles.at(-1);
    const lines = [
        `Snapshot: ${snapshot.symbol} · ${snapshot.tf.toUpperCase()} · ${candles.length} candles${first && latest ? ` from ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(first, true)} to ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(latest.t, true)} IST` : ''}.`
    ];
    if (latest) lines.push(`Latest candle: O ${price(latest.o)} · H ${price(latest.h)} · L ${price(latest.l)} · C ${price(latest.c)} · volume ${latest.v.toLocaleString('en-IN')} · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(latest.t, true)} IST.`);
    if (snapshot.quote) {
        const quote = snapshot.quote;
        lines.push(`Latest quote sample: ${price(quote.ltp)} (${signed(quote.changePct)}% day change) · day range ${price(quote.low)}–${price(quote.high)} · volume ${quote.volume.toLocaleString('en-IN')} · received ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(quote.receivedAt, true)} IST.`);
    } else {
        lines.push('No quote sample is available; candle values may be delayed.');
    }
    return lines;
}
function riskSection(snapshot, analysis) {
    const lines = [
        `Risk checklist · ${snapshot.symbol} · ${snapshot.tf.toUpperCase()}:`
    ];
    if (analysis.plan) {
        lines.push(`Plan invalidation: ${price(analysis.plan.invalidation)} · stop ${price(analysis.plan.sl)} · entry ${price(analysis.plan.entry)}. A close through the published invalidation level invalidates the analytical plan; the latest quote is not an order-fill confirmation.`);
    } else {
        lines.push('No analytical trade plan is available, so no symbol-specific stop or invalidation level should be inferred.');
    }
    lines.push(`Volatility: ATR(14) ${price(analysis.atr)} (${analysis.last ? (analysis.atr / analysis.last * 100).toFixed(2) : '0.00'}% of price). Higher ATR generally means wider normal moves and execution uncertainty.`);
    if (snapshot.ctx?.flags.ban) lines.push('F&O ban: fresh derivative positions may be restricted; verify the current NSE ban status.');
    if (snapshot.ctx?.flags.earnings) lines.push(`Results date reported: ${snapshot.ctx.flags.earnings}; event risk may be unusually high.`);
    if (!snapshot.quote) lines.push('Quote freshness: unavailable; risk levels should not be used until a current quote is verified.');
    lines.push('Confirm liquidity, slippage, position size and exchange limits independently. Stoclio levels are not personalized risk limits.');
    return lines;
}
function watchSection(snapshot, analysis) {
    const lines = [
        `Monitoring checklist · ${snapshot.symbol} · ${snapshot.tf.toUpperCase()}:`
    ];
    lines.push(analysis.activeZone ? `Watch for interaction with the active ${analysis.activeZone.side === 'bull' ? 'demand' : 'supply'} zone ${price(analysis.activeZone.bottom)}–${price(analysis.activeZone.top)} and whether it confirms, rejects or closes through the zone.` : 'No active order block is available; wait for a confirmed structure/zone rather than assuming one exists.');
    if (analysis.plan) {
        lines.push(`Monitor entry ${price(analysis.plan.entry)}, stop ${price(analysis.plan.sl)} and invalidation ${price(analysis.plan.invalidation)}. Confirming a level on screen is not the same as an executed order.`);
    }
    lines.push(`Momentum checks: RSI(14) ${analysis.rsi.toFixed(1)}, EMA20/EMA50 ${price(analysis.ema20)} / ${price(analysis.ema50)}, and relative volume ${analysis.rvol.toFixed(2)}×.`);
    if (snapshot.ctx?.htf?.frames.length) {
        lines.push(`Higher-timeframe confirmation: ${snapshot.ctx.htf.frames.map((frame)=>`${frame.tf.toUpperCase()} ${frame.label}`).join(' · ')}.`);
    } else {
        lines.push('Higher-timeframe confirmation is unavailable in this snapshot.');
    }
    if (!snapshot.quote) lines.push('Waiting for a fresh quote sample: the latest available candle may not represent current market price.');
    else lines.push(`Latest quote received ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(snapshot.quote.receivedAt, true)} IST; compare it with the candle timestamp and provider status.`);
    return lines;
}
function dailySection(snapshot) {
    const quote = snapshot.quote;
    if (!quote) {
        const candle = snapshot.tf === '1d' ? snapshot.candles.at(-1) : null;
        if (!candle) return [
            'Daily quote data is unavailable for this snapshot; daily open, high, low, and change cannot be confirmed.'
        ];
        return [
            `Latest available daily candle (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(candle.t, true)} IST): open ${price(candle.o)} · high ${price(candle.h)} · low ${price(candle.l)} · close ${price(candle.c)} · volume ${candle.v.toLocaleString('en-IN')}. No live quote is available.`
        ];
    }
    return [
        `Daily snapshot · latest quote ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$time$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fmtIST"])(quote.receivedAt, true)} IST.`,
        `Price ${price(quote.ltp)} · change ${signed(quote.change)} (${signed(quote.changePct)}%) vs previous close ${price(quote.prevClose)}.`,
        `Open ${price(quote.open)} · high ${price(quote.high)} · low ${price(quote.low)} · volume ${quote.volume.toLocaleString('en-IN')}.`
    ];
}
function answerStoclioAI(question, snapshot, scan) {
    if (scan && isMarketScanQuestion(question)) return marketScanAnswer(question, scan);
    if (!snapshot) return generalAnswer(question);
    const { candles, analysis } = snapshot;
    if (!candles.length) return `${snapshot.symbol} · ${snapshot.tf.toUpperCase()}: no candles are available to analyze right now. Try again after data refreshes.`;
    if (!analysis) return `${snapshot.symbol} · ${snapshot.tf.toUpperCase()}: candles are available, but there is not enough usable data to form an analysis.`;
    const asksSetup = matches(question, /\b(setup|explain|summary|overview|bias|score|why|reason|model|probability|confirm)\b/);
    const asksTechnicals = matches(question, /\b(technical|indicator|rsi|ema|vwap|atr|volume|momentum|trend)\b/);
    const asksLevels = matches(question, /\b(level|entry|stop|target|risk|reward|support|resistance|plan|zone|order block)\b/);
    const asksStructure = matches(question, /\b(structure|bos|choch|sweep|liquidity|fvg|gap)\b/);
    const asksContext = matches(question, /\b(context|higher.timeframe|multi.timeframe|confluence|oi|open interest|option|pcr|wall|vix|regime|ban|result|earnings)\b/);
    const asksFreshness = matches(question, /\b(data|fresh|time|history|coverage|candle|quote|latest)\b/);
    const asksDaily = matches(question, /\b(daily|today|day change|day high|day low|day volume|previous close|prev close)\b/);
    const asksAdvice = matches(question, /\b(buy|sell|recommend|advice|should i|enter now|trade now)\b/);
    const asksRisk = matches(question, /\b(risk|risks|invalidation|invalidated|stop|scenario|what could go wrong|downside)\b/);
    const asksWatch = matches(question, /\b(watch|monitor|checklist|next|alert|confirm|confirmation|conditions)\b/);
    const asksAnything = asksSetup || asksTechnicals || asksLevels || asksStructure || asksContext || asksFreshness || asksDaily || asksRisk || asksWatch;
    const sections = [];
    if (asksSetup || !asksAnything) sections.push(setupSection(snapshot, analysis));
    if (asksTechnicals) sections.push(technicalSection(analysis));
    if (asksLevels) sections.push(levelsSection(analysis));
    if (asksStructure) sections.push(structureSection(analysis));
    if (asksContext) sections.push(contextSection(snapshot.ctx));
    if (asksFreshness) sections.push(freshnessSection(snapshot));
    if (asksDaily) sections.push(dailySection(snapshot));
    if (asksRisk) sections.push(riskSection(snapshot, analysis));
    if (asksWatch) sections.push(watchSection(snapshot, analysis));
    if (asksAdvice) sections.push([
        'I can explain Stoclio’s data and analytical levels, but cannot recommend whether you should buy or sell. Verify data freshness and apply your own risk limits.'
    ]);
    if (asksAnything && !asksAdvice) sections.push([
        'Decision support: this answer summarizes available Stoclio data, not certainty. Recheck candle/quote freshness, missing enrichment and price invalidation before acting.'
    ]);
    return [
        `${snapshot.symbol} · ${snapshot.tf.toUpperCase()}`,
        ...sections.flat()
    ].join('\n');
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/time.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/upstox-feed.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyLiveCandle",
    ()=>applyLiveCandle,
    "decodeUpstoxFeed",
    ()=>decodeUpstoxFeed
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/indicators.ts [app-client] (ecmascript)");
;
;
function varint(data, offset, end = data.length) {
    let value = 0n;
    for(let shift = 0n; offset < end && shift <= 63n; shift += 7n){
        const byte = data[offset++];
        value |= BigInt(byte & 0x7f) << shift;
        if ((byte & 0x80) === 0) return [
            value,
            offset
        ];
    }
    throw new Error('Malformed protobuf varint');
}
function field(data, offset) {
    const [tag, start] = varint(data, offset);
    const number = Number(tag >> 3n), wire = Number(tag & 7n);
    if (!number) throw new Error('Malformed protobuf field');
    if (wire === 0) {
        const [value, next] = varint(data, start);
        return {
            number,
            wire,
            value,
            next
        };
    }
    if (wire === 1) {
        if (start + 8 > data.length) throw new Error('Truncated protobuf fixed64');
        return {
            number,
            wire,
            value: data.subarray(start, start + 8),
            next: start + 8
        };
    }
    if (wire === 2) {
        const [length, content] = varint(data, start);
        const next = content + Number(length);
        if (next > data.length) throw new Error('Truncated protobuf message');
        return {
            number,
            wire,
            value: data.subarray(content, next),
            next
        };
    }
    if (wire === 5) {
        if (start + 4 > data.length) throw new Error('Truncated protobuf fixed32');
        return {
            number,
            wire,
            value: data.subarray(start, start + 4),
            next: start + 4
        };
    }
    throw new Error('Unsupported protobuf wire type');
}
function double(value) {
    if (!(value instanceof Uint8Array) || value.length !== 8) return 0;
    return new DataView(value.buffer, value.byteOffset, 8).getFloat64(0, true);
}
function parseLtpc(data) {
    let ltp = 0, cp = 0, tradeAt = 0;
    for(let offset = 0; offset < data.length;){
        const f = field(data, offset);
        offset = f.next;
        if (f.number === 1 && f.wire === 1) ltp = double(f.value);
        else if (f.number === 2 && f.wire === 0) tradeAt = Number(f.value);
        else if (f.number === 4 && f.wire === 1) cp = double(f.value);
    }
    return {
        ltp,
        cp,
        tradeAt
    };
}
function parseMarketFullFeed(data) {
    for(let offset = 0; offset < data.length;){
        const f = field(data, offset);
        offset = f.next;
        if (f.number === 1 && f.wire === 2) return parseLtpc(f.value);
    }
    return null;
}
function parseFullFeed(data) {
    for(let offset = 0; offset < data.length;){
        const f = field(data, offset);
        offset = f.next;
        if ((f.number === 1 || f.number === 2) && f.wire === 2) return parseMarketFullFeed(f.value);
    }
    return null;
}
function parseFeed(data) {
    for(let offset = 0; offset < data.length;){
        const f = field(data, offset);
        offset = f.next;
        if (f.number === 1 && f.wire === 2) return parseLtpc(f.value);
        if (f.number === 2 && f.wire === 2) return parseFullFeed(f.value);
    }
    return null;
}
function parseMapEntry(data) {
    let key = '', feed = null;
    for(let offset = 0; offset < data.length;){
        const f = field(data, offset);
        offset = f.next;
        if (f.number === 1 && f.wire === 2) key = new TextDecoder().decode(f.value);
        else if (f.number === 2 && f.wire === 2) feed = parseFeed(f.value);
    }
    return {
        key,
        feed
    };
}
function decodeUpstoxFeed(data) {
    let receivedAt = Date.now();
    const feeds = [];
    for(let offset = 0; offset < data.length;){
        const f = field(data, offset);
        offset = f.next;
        if (f.number === 2 && f.wire === 2) feeds.push(f.value);
        else if (f.number === 3 && f.wire === 0) receivedAt = Number(f.value);
    }
    return feeds.flatMap((entry)=>{
        const { key, feed } = parseMapEntry(entry);
        if (!key || !feed || !Number.isFinite(feed.ltp) || feed.ltp <= 0) return [];
        return [
            {
                key,
                ...feed,
                receivedAt: receivedAt || Date.now()
            }
        ];
    });
}
function applyLiveCandle(candles, tf, tick) {
    if (!Number.isFinite(tick.at) || !Number.isFinite(tick.ltp) || tick.ltp <= 0) return candles;
    const duration = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INTRADAY_MINUTES"][tf] * 60000;
    const bucket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$indicators$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["intradayBucket"])(duration);
    const last = candles[candles.length - 1];
    if (last && bucket(last.t) === bucket(tick.at)) {
        const out = candles.slice();
        out[out.length - 1] = {
            ...last,
            c: tick.ltp,
            h: Math.max(last.h, tick.ltp),
            l: Math.min(last.l, tick.ltp)
        };
        return out;
    }
    const istOffset = 19_800_000, sessionOpen = 33_300_000;
    const t = bucket(tick.at) * duration - istOffset + sessionOpen;
    return [
        ...candles,
        {
            t,
            o: tick.ltp,
            h: tick.ltp,
            l: tick.ltp,
            c: tick.ltp,
            v: 0
        }
    ];
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_09b41ije3d3uy._.js.map