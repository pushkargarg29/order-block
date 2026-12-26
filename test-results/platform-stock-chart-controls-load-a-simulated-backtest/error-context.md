# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: platform.spec.ts >> stock chart controls load a simulated backtest
- Location: e2e/platform.spec.ts:239:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.options-wall-mobile')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.options-wall-mobile') with timeout 5000ms
  - waiting for locator('.options-wall-mobile')

```

```yaml
- banner:
  - link "Stoclio home":
    - /url: /
    - text: Stoc lio
  - search:
    - text: Search stocks
    - combobox "Search stocks"
    - button "Open the matching stock chart" [disabled]
  - button "Menu":
    - img
- main:
  - heading "RELIANCE" [level=1]
  - text: 1,228.80 -0.50% NEUTRAL · Score 66 Prior model · not fitted
  - paragraph: RELIANCE INDUSTRIES LTD · Lot 500
  - tablist "Analysis timeframe":
    - tab "5m"
    - tab "15m" [selected]
    - tab "30m"
    - tab "1H"
    - tab "4H"
    - tab "1D"
  - text: NIFTY 50 — —
  - emphasis: Timeframe Flat
  - emphasis: Daily Flat
  - text: BANK NIFTY — —
  - emphasis: Timeframe Flat
  - emphasis: Daily Flat
  - text: INDIA VIX — —
  - emphasis: unknown
  - text: F&O BAN 5
  - emphasis: AMBUJACEM, BANDHANBNK, KAYNES
  - text: Results (10 days) —
  - emphasis: calendar unavailable
  - heading "Trading style & indicators" [level=3]
  - paragraph: Choose a style and indicator, then verify whether it is chart-ready.
  - text: Trading style
  - combobox "Trading style":
    - option "Scalping"
    - option "Intraday" [selected]
    - option "Swing"
  - button "VWAP Chart-ready"
  - button "EMA 20 / 50 Chart-ready"
  - button "RSI 14 Chart-ready"
  - button "MACD Chart-ready"
  - button "Bollinger Bands Chart-ready"
  - button "ATR Chart-ready"
  - button "Supertrend Chart-ready"
  - button "Stochastic Values/catalog only"
  - button "CCI Values/catalog only"
  - button "ADX Values/catalog only"
  - paragraph: VWAP is available in the chart controls or quantitative-indicator values. Enable the matching overlay/pane before interpreting it.
  - 'status "MARKET CLOSED: Quote sampled just now"': MARKET CLOSED Quote sampled just now
  - text: Live stream off-hours
  - tablist "Chart view":
    - tab "2D" [selected]
    - tab "3D"
  - checkbox "Fair value gaps" [checked]
  - text: Fair value gaps
  - checkbox "EMA 20/50" [checked]
  - text: EMA 20/50
  - checkbox "Trade plan" [checked]
  - text: Trade plan
  - checkbox "Option OI walls" [checked]
  - text: Option OI walls
  - checkbox "Session VWAP (5m–30m)" [checked]
  - text: Session VWAP (5m–30m)
  - checkbox "Bollinger Bands"
  - text: Bollinger Bands
  - checkbox "Supertrend"
  - text: Supertrend
  - checkbox "RSI 14 pane"
  - text: RSI 14 pane
  - checkbox "Stochastic RSI"
  - text: Stochastic RSI
  - checkbox "MACD pane"
  - text: MACD pane
  - checkbox "ATR 14"
  - text: ATR 14
  - checkbox "Volume"
  - text: Volume
  - img "Order block candlestick chart":
    - table:
      - row "Charting by TradingView":
        - cell
        - cell "Charting by TradingView":
          - link "Charting by TradingView":
            - /url: https://www.tradingview.com/?utm_medium=lwc-link&utm_campaign=lwc-chart&utm_source=127.0.0.1/chart/RELIANCE&utm_content=lwc-5.3.0
            - img
        - cell
      - row:
        - cell
        - cell
        - cell
  - text: Bullish order block Bearish order block EMA 20 EMA 50 Liquidity level or sweep Bullish fair value gap Bearish fair value gap Call open-interest wall Put open-interest wall Maximum pain Session VWAP Scroll to zoom · drag to pan · double-click to reset
  - heading "Strategy signal" [level=3]
  - text: Strategy
  - combobox "Chart strategy":
    - option "Order-block plan" [selected]
    - option "EMA 20 / 50 crossover"
    - option "VWAP pullback"
    - option "RSI mean reversion"
    - option "Opening-range breakout"
  - paragraph: No active order-block trade plan for the latest chart data. This is an algorithmic setup, not an order or recommendation.
  - heading "Key levels" [level=3]
  - text: Resistance 1,229.10 Support 1,227.30 Liquidity 1,223.10 Active order block 1,219.30–1,222.60
  - heading "Trade plan" [level=3]
  - paragraph: "No trade plan: price is range-bound with low directional conviction."
  - heading "Quantitative indicators" [level=3]
  - text: Bias score 0.50 Efficiency 0.05 RSI 14 56.45 Stochastic RSI 14 (14, 3) 100.00 / 98.98 (K/D) Relative volume 2.32× Average true range (14) 2.36 Session VWAP 1,227.66 EMA 20 / 50 1,227.05 / 1,227.80 Bollinger lower / upper (20, 2) 1,223.74 / 1,229.28 Supertrend (10, 3) 1,222.22 · Bullish MACD / signal / histogram (12, 26, 9) -0.02 / -0.41 / 0.38
  - heading "Score breakdown" [level=3]
  - paragraph: The model output is adjusted by context factors to produce the final score. Prior weights are not calibrated probabilities.
  - text: Prior-model output (not a probability) 65.6/100 Final score 66
  - heading "Futures open-interest build-up" [level=3]
  - paragraph: Futures open-interest data is unavailable before market open or when no data is available for this contract.
  - heading "Higher-timeframe agreement" [level=3]
  - paragraph: Higher-timeframe data is currently unavailable.
  - heading "Index and India VIX regime" [level=3]
  - paragraph: Index-regime data is currently unavailable.
  - heading "Options-chain open-interest walls" [level=3]
  - link "All expiries & strikes":
    - /url: /options?symbol=RELIANCE
  - paragraph: Options-chain data is unavailable.
  - heading "Backtest — RELIANCE · 15M" [level=3]
  - button "Run backtest"
  - text: Strategy
  - combobox "Backtest strategy":
    - option "Order-block plan" [selected]
    - option "EMA 20 / 50 crossover"
    - option "VWAP pullback"
    - option "RSI mean reversion"
    - option "Opening-range breakout"
  - paragraph: Walk-forward order-block retests with invalidated blocks skipped, a far-edge stop and a 50% / 30% / 20% exit ladder at 1R / 2R / 3R. Intraday trades square off at 15:15; daily trades close after 10 sessions if TP1 is not reached. Estimated costs are 0.06% per side. These are transparent rule-based simulations, not calibrated predictions or proprietary systems.
  - heading "Market-structure event log" [level=3]
  - table:
    - rowgroup:
      - row "Time (IST) Event Direction Level":
        - columnheader "Time (IST)"
        - columnheader "Event"
        - columnheader "Direction"
        - columnheader "Level"
    - rowgroup:
      - row "24 Dec, 15:30 CHoCH Bullish 1,228.00":
        - cell "24 Dec, 15:30"
        - cell "CHoCH"
        - cell "Bullish"
        - cell "1,228.00"
      - row "24 Dec, 12:15 CHoCH Bearish 1,225.70":
        - cell "24 Dec, 12:15"
        - cell "CHoCH"
        - cell "Bearish"
        - cell "1,225.70"
      - row "24 Dec, 09:15 BOS Bullish 1,231.60":
        - cell "24 Dec, 09:15"
        - cell "BOS"
        - cell "Bullish"
        - cell "1,231.60"
      - row "23 Dec, 14:00 BOS Bullish 1,229.10":
        - cell "23 Dec, 14:00"
        - cell "BOS"
        - cell "Bullish"
        - cell "1,229.10"
      - row "22 Dec, 15:15 CHoCH Bullish 1,233.70":
        - cell "22 Dec, 15:15"
        - cell "CHoCH"
        - cell "Bullish"
        - cell "1,233.70"
      - row "22 Dec, 12:15 BOS Bearish 1,223.00":
        - cell "22 Dec, 12:15"
        - cell "BOS"
        - cell "Bearish"
        - cell "1,223.00"
      - row "21 Dec, 12:30 BOS Bearish 1,236.70":
        - cell "21 Dec, 12:30"
        - cell "BOS"
        - cell "Bearish"
        - cell "1,236.70"
      - row "21 Dec, 09:15 CHoCH Bearish 1,252.00":
        - cell "21 Dec, 09:15"
        - cell "CHoCH"
        - cell "Bearish"
        - cell "1,252.00"
      - row "18 Dec, 10:15 BOS Bullish 1,247.90":
        - cell "18 Dec, 10:15"
        - cell "BOS"
        - cell "Bullish"
        - cell "1,247.90"
      - row "18 Dec, 09:15 CHoCH Bullish 1,243.00":
        - cell "18 Dec, 09:15"
        - cell "CHoCH"
        - cell "Bullish"
        - cell "1,243.00"
      - row "16 Dec, 15:00 BOS Bearish 1,246.20":
        - cell "16 Dec, 15:00"
        - cell "BOS"
        - cell "Bearish"
        - cell "1,246.20"
      - row "16 Dec, 11:45 BOS Bearish 1,255.00":
        - cell "16 Dec, 11:45"
        - cell "BOS"
        - cell "Bearish"
        - cell "1,255.00"
- contentinfo:
  - region "About Stoclio":
    - link "Stoclio home":
      - /url: /
      - text: Stoc lio
    - paragraph: A structured market-analysis workspace for NSE F&O stocks, designed to review market structure, liquidity, derivatives context and analytical plans.
  - navigation "Platform pages":
    - heading "Platform" [level=4]
    - link "Liquidity Board":
      - /url: /board
    - link "Order Block Charts":
      - /url: /chart
    - link "Trade Plans":
      - /url: /plans
    - link "Market X-Ray":
      - /url: /xray
  - navigation "Legal and resources":
    - heading "Resources" [level=4]
    - link "Disclaimer & Risk":
      - /url: /disclaimer
    - link "Data & methodology":
      - /url: /methodology
  - paragraph: © 2026 Stoclio.
  - timer "Indian Standard Time 26 Dec 2026, 10:46:51":
    - text: 26 Dec 2026
    - strong: 10:46:51 IST
  - paragraph: Stoclio is not a SEBI-registered investment adviser or research analyst. Data and analytical outputs may be delayed, incomplete or unavailable. Nothing on this platform is investment advice or an order. Trading derivatives involves substantial risk.
- complementary "Market ticker":
  - text: NIFTY
  - strong: 25,280.4
  - emphasis: "-0.96%"
  - text: Delayed/stale SENSEX
  - strong: 82,141.19
  - emphasis: "-0.99%"
  - text: Delayed/stale BANK NIFTY
  - strong: 62,977.1
  - emphasis: "-0.02%"
  - text: Delayed/stale GOLD
  - strong: 3,646.7
  - emphasis: +0.00%
  - text: Delayed/stale SILVER
  - strong: "42.75"
  - emphasis: +0.00%
  - text: Delayed/stale CRUDE OIL
  - strong: "80.93"
  - emphasis: +0.00%
  - text: Delayed/stale TOP GAINERS TOP LOSERS Gainer/loser quotes unavailable
- button "Open Stoclio AI assistant": Stoclio AI
- alert: RELIANCE
```

# Test source

```ts
  223 |   await stubJson(page, '**/api/scan?**', emptyScan);
  224 |   await stubJson(page, '**/api/quotes?**', { at: Date.now(), coverage: 0, quotes: {} });
  225 | 
  226 |   await page.goto('/watchlist');
  227 |   await expect(page.getByRole('heading', { name: 'Watchlist' })).toBeVisible();
  228 |   await page.getByLabel('Add an active NSE F&O stock').fill('RELIANCE');
  229 |   await page.getByRole('option').getByRole('button').click();
  230 | 
  231 |   await expect(page.getByRole('status')).toContainText('RELIANCE added to your watchlist.');
  232 |   const card = page.getByRole('article').filter({ hasText: 'RELIANCE' });
  233 |   await expect(card).toBeVisible();
  234 |   await card.getByRole('button', { name: 'Remove RELIANCE from watchlist' }).click();
  235 |   await expect(page.getByText('Build your personal market desk')).toBeVisible();
  236 |   expect(errors).toEqual([]);
  237 | });
  238 | 
  239 | test('stock chart controls load a simulated backtest', async ({ page }) => {
  240 |   const errors: string[] = [];
  241 |   const requestedExpiries: string[] = [];
  242 |   page.on('pageerror', error => errors.push(error.message));
  243 |   await page.setViewportSize({ width: 390, height: 844 });
  244 |   await page.addInitScript(() => sessionStorage.setItem('stoclio:terms-accepted', 'true'));
  245 |   await stubJson(page, '**/api/universe', universe);
  246 |   await stubJson(page, '**/api/scan?**', emptyScan);
  247 |   await stubJson(page, '**/api/quotes?**', { at: Date.now(), coverage: 0, quotes: {} });
  248 |   await page.route('**/api/options?**', route => {
  249 |     const params = new URL(route.request().url()).searchParams;
  250 |     const selectedExpiry = params.get('expiry') || expiry;
  251 |     requestedExpiries.push(selectedExpiry);
  252 |     return route.fulfill({ json: {
  253 |       symbol: params.get('symbol') || 'RELIANCE',
  254 |       name: 'Reliance Industries',
  255 |       expiry: selectedExpiry,
  256 |       expiries: [expiry, '2027-01-07'],
  257 |       lotSize: 250,
  258 |       spot: 25000,
  259 |       rows: [],
  260 |       metrics: { callOi: 0, putOi: 0, pcr: null, maxPain: null, atmStrike: null },
  261 |       marketOpen: false,
  262 |       at: Date.now()
  263 |     } });
  264 |   });
  265 |   await stubJson(page, '**/api/candles?**', {
  266 |     symbol: 'RELIANCE',
  267 |     name: 'Reliance Industries',
  268 |     lot: 250,
  269 |     tf: '15m',
  270 |     candles,
  271 |     analysis: {
  272 |       last: 25000, atr: 100, rsi: 50, ema20: 25000, ema50: 24900, vwap: null, er: 0.5, rvol: 1,
  273 |       trend: 0, biasScore: 0, bias: 'neutral', choppy: true, pModel: null, score: 0, rank: 0, proximity: 0,
  274 |       zones: [], activeZone: null, fvgs: [], liquidity: [], sweeps: [], events: [],
  275 |       support: null, resistance: null, liquidityLevel: null, plan: null, ema20Series: [], ema50Series: [],
  276 |       features: null, planLevels: []
  277 |     },
  278 |     ctx: {
  279 |       oi: null,
  280 |       htf: null,
  281 |       regime: null,
  282 |       walls: {
  283 |         expiry: '2026-12-29', spot: 25000, callWall: 7500, callWallOi: 209875,
  284 |         putWall: 7000, putWallOi: 106375, pcr: 0.58, maxPain: 7300, atmIv: 27.5,
  285 |         topCalls: [{ strike: 7500, oi: 209875, chgOi: 13875 }],
  286 |         topPuts: [{ strike: 7000, oi: 106375, chgOi: 1500 }]
  287 |       },
  288 |       flags: { ban: false, earnings: null },
  289 |       adjustments: []
  290 |     },
  291 |     regime: null,
  292 |     model: { fitted: false, trainedAt: null },
  293 |     quote: null,
  294 |     at: Date.now()
  295 |   });
  296 |   await stubJson(page, '**/api/backtest?**', {
  297 |     symbol: 'RELIANCE',
  298 |     tf: '15m',
  299 |     strategy: 'ema-crossover',
  300 |     bars: 100,
  301 |     from: candles[0].t,
  302 |     to: candles[candles.length - 1].t,
  303 |     quant: {
  304 |       strategy: 'ema-crossover',
  305 |       trades: 0,
  306 |       winRate: 0,
  307 |       expectancyR: 0,
  308 |       profitFactor: null,
  309 |       maxDrawdownR: 0,
  310 |       recent: []
  311 |     },
  312 |     model: { fitted: false, trainedAt: null, samples: 0, oos: null },
  313 |     costPctPerSide: 0.06
  314 |   });
  315 | 
  316 |   await page.goto('/chart');
  317 |   await page.getByRole('combobox', { name: 'Search active NSE F&O stocks by symbol or company name' }).fill('RELIANCE');
  318 |   await page.getByRole('option').getByRole('button').click();
  319 |   await expect(page).toHaveURL(/\/chart\/RELIANCE/);
  320 |   await expect(page.getByRole('heading', { name: 'RELIANCE', exact: true })).toBeVisible();
  321 |   await page.getByRole('heading', { name: 'Options-chain open-interest walls' }).scrollIntoViewIfNeeded();
  322 |   await expect(page.locator('.options-wall-table')).toBeHidden();
> 323 |   await expect(page.locator('.options-wall-mobile')).toBeVisible();
      |                                                      ^ Error: expect(locator).toBeVisible() failed
  324 |   await expect(page.locator('.options-wall-mobile-side').first()).toContainText('7500');
  325 |   await expect(page.getByRole('link', { name: 'All expiries & strikes' })).toHaveAttribute('href', '/options?symbol=RELIANCE');
  326 |   await page.getByRole('tab', { name: '3D' }).click();
  327 |   await expect(page.getByRole('tab', { name: '3D' })).toHaveAttribute('aria-selected', 'true');
  328 |   await page.getByRole('tab', { name: '2D' }).click();
  329 |   await page.getByLabel('Chart strategy').selectOption('ema-crossover');
  330 |   await page.getByRole('button', { name: 'Run backtest' }).click();
  331 |   await expect(page.getByText('100 bars')).toBeVisible();
  332 |   await expect(page.getByRole('heading', { name: 'Recent simulated trades' })).toBeVisible();
  333 |   await page.getByRole('link', { name: 'All expiries & strikes' }).click();
  334 |   await expect(page).toHaveURL(/\/options\?symbol=RELIANCE$/);
  335 |   await expect(page.getByLabel(/F&O stock/)).toHaveValue('RELIANCE');
  336 |   await expect(page.locator('#options-symbol-list option')).toHaveCount(2);
  337 |   await page.getByLabel('Expiry').selectOption('2027-01-07');
  338 |   await expect.poll(() => requestedExpiries).toContain('2027-01-07');
  339 |   expect(errors).toEqual([]);
  340 | });
  341 | 
```