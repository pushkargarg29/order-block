# Stoclio — NSE F&O Market Structure and Liquidity Analytics

Next.js 16 full-stack app. Requires Node.js 20.9 or later. No database, no login. Live market data from the configured provider.

## What's inside
- **Liquidity Board** (`/board`) — every active F&O stock scanned; top-20 bullish / bearish ranked by score × proximity. Index/VIX regime bar, OI and HTF chips, ban list excluded from ranked lists.
- **Watchlist** (`/watchlist`) — save up to 30 active F&O symbols in the browser; see timestamped/available prices, selected-timeframe rank and bias, order-block distance, trade levels and OI / HTF context together.
- **Stoclio AI** — an in-house, data-grounded assistant for explaining a stock's setup, score, levels and data freshness; no external AI service.
- **Order Block Charts** (`/chart`) — search for an active F&O stock, then view order blocks, FVGs, liquidity pools, sweeps, BOS/CHoCH, EMA 20/50, trade plan, **option OI walls & max pain**, score breakdown, OI / HTF / regime / option-chain panels and a **per-stock backtest**. Interactive 2D charts use TradingView Lightweight Charts; the chart displays its required attribution.
- **Option Chain** (`/options`) — search active NSE F&O stocks, view every available expiry and strike, compare call/put prices, OI, OI change and IV, and load a separate premium chart for any contract. Chain snapshots refresh about every 10 seconds during weekday market hours and every 60 seconds outside them; contract charts load on demand.
- **Market X-Ray** (`/xray`) — full quant table with OI build-up, HTF alignment, reference index, OI walls, PCR, flags; filters + CSV export.
- **Scan diagnostics** — inspect scan/quote coverage, failed symbols, quote sample time, regime/calendar availability and candidate-level OI/options enrichment on the homepage, Liquidity Board, Trade Plans and Market X-Ray.
- **Methodology** — every rule and weight.
- **Six timeframes** — 5m, 15m, 30m, 1h, 4h and 1d across scans, charts, plans, X-Ray and backtests.
- **Long-range daily data** — daily charts and per-stock backtests use up to 10 years of history; universe scans stay on a shorter cached window, and intraday history remains provider-limited.

## The five analytical modules
| # | Module | Where |
|---|---|---|
| 1 | Walk-forward backtest + fitted logistic score (P[+1R before stop]) | `lib/backtest.ts`, `lib/fit.ts`, `lib/model.ts`, `scripts/backtest.ts` |
| 2 | Futures OI build-up (vs previous-session OI) | `lib/context.ts` → `classifyOi` |
| 3 | Higher-timeframe agreement + OB confluence | `lib/context.ts` → `htfSummary`, model feature `htfAlign` |
| 4 | NIFTY / BANK NIFTY regime (correlation-matched), India VIX, F&O ban, results dates | `lib/context.ts`, `lib/nse.ts` |
| 5 | Option-chain OI walls, PCR, max pain, ATM IV | market-data provider client → `getOptionWalls` |

## Run locally
```bash
npm install
cp .env.example .env.local     # set your market-data provider token
npm run dev
```

Run the browser end-to-end checks with `npm run test:e2e`; install Chromium and its system dependencies with `npx playwright install --with-deps chromium`.

## Fit and evaluate the model (required before production use)
```bash
npm run backtest -- --tf 15m              # one timeframe (≈ 7 requests per stock)
npm run backtest -- --tf all              # all six supported timeframes (run at different times — rate limits)
npm run backtest -- --tf 15m --limit 50   # quick test on 50 stocks
```
When the data-quality checks pass, this writes `lib/model-weights.json` and a report in `reports/backtest-<tf>.md` (out-of-sample AUC, Brier, reliability table, and strategy hit-rate, expectancy, profit factor and drawdown). The chronological split keeps all trades with the same entry timestamp in one partition and purges training trades that have not exited before the test period. Full-sample results are labeled descriptive, not validation. Fitting is skipped unless at least 80% of requested symbols have 120 or more valid candles, there are 300 trades, and both outcomes have at least 10 examples in each split; skipped runs leave existing model weights unchanged.
Review the out-of-sample metrics, then commit the JSON and redeploy; the site badge switches to **Model fitted**. Fitting does not guarantee well-calibrated probabilities. Re-run monthly and compare the reported metrics before deploying new weights.

## Deploy on Vercel
1. Push to GitHub → import in Vercel.
2. Settings → Environment Variables → `MARKET_DATA_ACCESS_TOKEN` and `CRON_SECRET` (at least 32 characters). The methodology page is public and requires no PIN.
3. Deploy. Confirm your Vercel plan supports the `/api/scan` `maxDuration = 300` setting and configure an authenticated post-deploy warm-up.

## Rate limits & refresh (important)
The configured provider allows **500 requests/min and 2,000 per 30 min per API**. Each Stoclio server instance applies a conservative 1,500-request/30-minute client budget per API bucket, in addition to:
- sharing daily and intraday candle history, quotes, and derivatives data through Next.js Data Cache across server instances,
- refreshing chart snapshots no more than once per minute intraday (daily charts about every five minutes), while live WebSocket prices patch the forming bar,
- refreshing full-universe intraday scans about every three minutes and daily scans about every five minutes, while live WebSocket prices continue to update,
- caching shared five-minute intraday history for up to four minutes during market hours,
- one shared 4-second quote cache for all visitors,
- OI for the top 60 and option chains for the top 25 candidates per scan (10-minute cache).

The **first cold scan** downloads and analyzes history across the full F&O universe, so it can exceed ten seconds. Cached snapshots remain available while refreshes run, and a provider `Retry-After` cooldown is honored rather than retrying into the provider limit or presenting incomplete coverage as a successful scan. Upstream quota and visitor API limits are held in process memory, so they require no Redis service. On serverless deployments these limits are per running instance and reset when an instance restarts; use Vercel Firewall or another platform-level control if globally shared enforcement is required. An active provider cooldown cannot be cleared client-side.

## Limitations
- Module adjustments (OI, regime, walls, results) are documented heuristics, not fitted — the provider does not provide all historical OI / option chains required for a fair backtest.
- The offline backtest uses today's F&O list (survivorship bias).
- The results calendar comes from NSE's website and may be blocked from cloud IPs; the UI then shows "calendar unavailable".
- Live prices use the provider WebSocket during market hours, with polling as a fallback; WebSocket availability depends on the provider connection.
- The displayed market-session state uses NSE weekday trading hours and does not include an exchange holiday calendar. Closed-session option prices use the provider-reported close; provider snapshots may be delayed or incomplete.

## Security
Per-request nonce CSP (`frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`), `X-Frame-Options: DENY`, HSTS preload, nosniff, Referrer-Policy, Permissions-Policy, COOP/CORP, `poweredByHeader` off. API: same-origin enforcement, strict input validation, no-store responses, per-instance in-memory rate limits, and provider token never sent to the browser.

## Speed (v7)
- **Edge caching:** `/api/scan`, `/api/top`, `/api/candles`, `/api/quotes` and `/api/universe` are cached on Vercel's edge with stale-while-revalidate. Visitors get the last result instantly while it refreshes in the background.
- **No waiting on the server:** once a scan exists, requests return it immediately and refresh it in the background (`waitUntil`).
- **Shared history:** daily and 5-minute history is stored in the Next.js Data Cache, so new server instances skip the slow history download.
- **One-request hero:** `/api/top` returns the #1 setup and its chart together, and the homepage preloads it before the page scripts run.
- **Warm-up:** `vercel.json` runs `/api/warm` at 09:10 and 15:20 IST on weekdays. Set `CRON_SECRET` in Vercel; it is sent automatically by Vercel Cron and is mandatory in production.
- After every new deployment the edge cache is cleared. Schedule an authenticated warm-up after deployment; a cold provider scan can exceed five seconds.

## Instant loading (v8)
- **Data in the first page load:** Home, Liquidity Board, Trade Plans, Market X-Ray and every chart page are rendered on the server with the latest data already included (`lib/snapshot.ts`), so there is no wait for a second request.
- **Shared snapshots:** the latest scan, the homepage hero and each chart are kept in the Next.js Data Cache, shared by all Vercel instances. New instances and new visitors get them immediately while a fresh copy is computed in the background.
- **Never block a page:** if a snapshot is not ready within about 0.5 s, the page is sent straight away with a skeleton and fills in as soon as data arrives.
- **Fast navigation:** one shared client store across pages, last-seen data remembered in the browser, the selected scan preloaded on idle, charts preloaded on hover or tap, timeframe-specific refresh intervals, and `app/loading.tsx` for immediate page transitions.
- A five-second target applies to the application shell and warm cached responses. It cannot be guaranteed for a cold full-universe scan, a provider outage, or user-triggered backtests without changing the product’s data/compute architecture.

## Local environment
Copy `.env.example` to `.env.local` and set `MARKET_DATA_ACCESS_TOKEN`. Generate a unique, long random `CRON_SECRET` for deployments; never commit either value.
