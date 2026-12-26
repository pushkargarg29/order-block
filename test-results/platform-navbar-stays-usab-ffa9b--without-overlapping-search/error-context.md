# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: platform.spec.ts >> navbar stays usable at desktop widths without overlapping search
- Location: e2e/platform.spec.ts:49:1

# Error details

```
Error: locator.boundingBox: Error: strict mode violation: getByRole('search') resolved to 2 elements:
    1) <form role="search" class="stock-search-form">…</form> aka getByRole('search').filter({ hasText: 'Search stocks' })
    2) <form role="search" class="stock-search-form">…</form> aka getByRole('search').filter({ hasText: 'Analyze an NSE F&O stock' })

Call log:
  - waiting for getByRole('search')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - link "Stoclio home" [ref=e4] [cursor=pointer]:
        - /url: ""
        - generic [ref=e5]:
          - generic [ref=e6]: Stoc
          - generic [ref=e7]: lio
      - search [ref=e9]:
        - generic [ref=e10]: Search stocks
        - combobox "Search stocks" [ref=e11]
        - button "Open the matching stock chart" [disabled] [ref=e12]
      - button "Menu" [ref=e16] [cursor=pointer]
  - main [ref=e19]:
    - generic [ref=e20]:
      - generic [ref=e21]:
        - generic [ref=e22]:
          - generic [ref=e23]: NSE F&O MARKET INTELLIGENCE
          - heading "Understand the market before you act." [level=1] [ref=e26]:
            - generic [ref=e27]: Understand
            - generic [ref=e28]: the market
            - generic [ref=e30]: before you act.
          - paragraph [ref=e31]: Explore NSE F&O stocks with market structure, liquidity, derivatives context and transparent analytical plans—then verify every result with the methodology and live-data status.
          - generic [ref=e32]:
            - generic [ref=e33]: Analyze a symbol
            - generic [ref=e34]:
              - search [ref=e35]:
                - generic [ref=e36]: Analyze an NSE F&O stock
                - combobox "Analyze an NSE F&O stock" [ref=e37]
                - button "Open the matching stock chart" [disabled] [ref=e38]
              - paragraph [ref=e42]: Search by symbol or company name · Active NSE futures and options stocks
          - generic [ref=e43]:
            - link "View market leaders" [ref=e44] [cursor=pointer]:
              - /url: board
            - link "Why these results?" [ref=e48] [cursor=pointer]:
              - /url: methodology
          - paragraph [ref=e51]: Search a stock Review the evidence Check the risk
        - generic [ref=e55]:
          - generic [ref=e56]:
            - generic [ref=e57]: MARKET SCANNER
            - generic [ref=e58]:
              - generic [ref=e59]: Leading setup
              - generic [ref=e60]: Ranked from the latest available scan.
          - generic [ref=e61]:
            - generic [ref=e62]: TIMEFRAME
            - tablist "Analysis timeframe" [ref=e63]:
              - tab "5m" [ref=e64] [cursor=pointer]
              - tab "15m" [selected] [ref=e65] [cursor=pointer]
              - tab "30m" [ref=e66] [cursor=pointer]
              - tab "1H" [ref=e67] [cursor=pointer]
              - tab "4H" [ref=e68] [cursor=pointer]
              - tab "1D" [ref=e69] [cursor=pointer]
          - generic [ref=e70]: Loading current market data…
      - generic [ref=e74]:
        - generic [ref=e75]:
          - generic [ref=e76]: NIFTY 50
          - generic [ref=e77]: —
        - generic [ref=e78]:
          - generic [ref=e79]: BANK NIFTY
          - generic [ref=e80]: —
        - generic [ref=e81]:
          - generic [ref=e82]: INDIA VIX
          - generic [ref=e83]: —
        - generic [ref=e84]:
          - generic [ref=e85]: Stocks scanned
          - generic [ref=e86]: —
          - generic [ref=e87]: NSE F&O · 15M
        - generic [ref=e89]:
          - generic [ref=e90]: Bullish
          - generic [ref=e91]: —
          - generic [ref=e92]: qualifying setups
        - generic [ref=e93]:
          - generic [ref=e94]: Bearish
          - generic [ref=e95]: —
          - generic [ref=e96]: qualifying setups
        - generic [ref=e97]:
          - generic [ref=e98]: Range-bound
          - generic [ref=e99]: —
          - generic [ref=e100]: not included in bullish or bearish totals
        - generic [ref=e101]:
          - generic [ref=e102]: Updated
          - generic [ref=e103]: —
    - generic [ref=e104]:
      - generic [ref=e105]: Market leaders · selected timeframe
      - heading "Highest-ranked NSE setups" [level=2] [ref=e106]
      - paragraph [ref=e107]: Ranked by quantitative score and proximity to the order block. Select any security to open its detailed analysis.
      - link "See the full Liquidity Board" [ref=e112] [cursor=pointer]:
        - /url: board
    - generic [ref=e115]:
      - generic [ref=e116]: NSE market globe · live scan
      - heading "One market globe. The available scan." [level=2] [ref=e117]
      - paragraph [ref=e118]: Each point represents a stock included in the available NSE F&O scan. Latitude tracks directional score, color shows bias, and point size reflects setup strength. Rotate, filter by direction and timeframe, or open a chart; missing or stale data is not represented as confirmation.
    - generic [ref=e121]:
      - generic [ref=e122]: How it works
      - heading "Every active F&O stock. One consistent analysis." [level=2] [ref=e123]
      - paragraph [ref=e124]: Five steps run on every scan, using the same rules you can read on the methodology page.
      - list [ref=e125]:
        - listitem [ref=e126]:
          - text: "01"
          - heading "Scan" [level=3] [ref=e127]
          - paragraph [ref=e128]: Every NSE stock with an active futures contract is analyzed using recent candles and quotes; futures open interest is retrieved for the strongest candidates.
        - listitem [ref=e129]:
          - text: "02"
          - heading "Detect" [level=3] [ref=e130]
          - paragraph [ref=e131]: Market structure (BOS / CHoCH), order blocks, fair value gaps, liquidity pools and liquidity sweeps, without look-ahead bias.
        - listitem [ref=e132]:
          - text: "03"
          - heading "Score" [level=3] [ref=e133]
          - paragraph [ref=e134]: A walk-forward logistic model can estimate the chance that the nearest order block holds to +1R. Until fitted, Stoclio uses prior weights that are not calibrated probabilities.
        - listitem [ref=e135]:
          - text: "04"
          - heading "Confirm" [level=3] [ref=e136]
          - paragraph [ref=e137]: Futures open-interest build-up, higher-timeframe trend, NIFTY / BANK NIFTY market regime, India VIX and options open-interest walls adjust the score.
        - listitem [ref=e138]:
          - text: "05"
          - heading "Plan & rank" [level=3] [ref=e139]
          - paragraph [ref=e140]: Each valid setup receives an entry, stop loss and TP1–TP3. Setups with the highest scores and greatest proximity to entry rank first.
    - generic [ref=e141]:
      - generic [ref=e142]: Why Stoclio
      - heading "Built for NSE market analysis, not generic market noise." [level=2] [ref=e143]
      - paragraph [ref=e144]: Stoclio brings structure, liquidity and context into one review workflow—while keeping model and data limitations visible.
      - generic [ref=e145]:
        - article [ref=e146]:
          - text: "01"
          - heading "One consistent review workflow" [level=3] [ref=e147]
          - paragraph [ref=e148]: Move from universe scan to symbol chart, active levels and trade-plan review without switching analytical frameworks.
        - article [ref=e149]:
          - text: "02"
          - heading "Context, not just a signal" [level=3] [ref=e150]
          - paragraph [ref=e151]: Market structure is reviewed alongside higher timeframes, open-interest build-up, options walls, index regime and availability status.
        - article [ref=e152]:
          - text: "03"
          - heading "Transparent by design" [level=3] [ref=e153]
          - paragraph [ref=e154]: Scores, fitted/prior model states and fixed context adjustments are separated and explainable instead of presented as certainty.
        - article [ref=e155]:
          - text: "04"
          - heading "Built for India’s active F&O universe" [level=3] [ref=e156]
          - paragraph [ref=e157]: Timeframes, NSE sessions, derivatives context and contract terminology are designed around Indian stock-futures and options data.
        - article [ref=e158]:
          - text: "05"
          - heading "Fast access, no account gate" [level=3] [ref=e159]
          - paragraph [ref=e160]: Explore public market analytics, methodology and symbol workflows without an account or subscription wall.
        - article [ref=e161]:
          - text: "06"
          - heading "Evidence before conviction" [level=3] [ref=e162]
          - paragraph [ref=e163]: Forming, confirmed, unavailable and stale states help users distinguish a live idea from a complete and actionable review.
    - generic [ref=e164]:
      - heading "Explore Stoclio" [level=2] [ref=e165]
      - generic [ref=e166]:
        - link [ref=e167] [cursor=pointer]:
          - /url: board
          - generic [ref=e172]:
            - heading "Liquidity Board" [level=3] [ref=e173]
            - paragraph [ref=e174]: Ranked setups across NSE F&O.
        - link [ref=e175] [cursor=pointer]:
          - /url: watchlist
          - generic [ref=e180]:
            - heading "Watchlist" [level=3] [ref=e181]
            - paragraph [ref=e182]: Keep your key stocks in view.
        - link [ref=e183] [cursor=pointer]:
          - /url: chart
          - generic [ref=e188]:
            - heading "Order Block Charts" [level=3] [ref=e189]
            - paragraph [ref=e190]: Explore market structure in 6 timeframes.
        - link [ref=e191] [cursor=pointer]:
          - /url: plans
          - generic [ref=e196]:
            - heading "Trade Plans" [level=3] [ref=e197]
            - paragraph [ref=e198]: Clear entries, stops and targets.
        - link [ref=e199] [cursor=pointer]:
          - /url: xray
          - generic [ref=e204]:
            - heading "Market X-Ray" [level=3] [ref=e205]
            - paragraph [ref=e206]: Scan the full F&O universe.
        - link [ref=e207] [cursor=pointer]:
          - /url: options
          - generic [ref=e212]:
            - heading "Option Chain" [level=3] [ref=e213]
            - paragraph [ref=e214]: All strikes and expiries with contract charts.
    - generic [ref=e215]:
      - generic [ref=e216]: Market analysis engine
      - heading "Five layers of confirmation" [level=2] [ref=e217]
      - paragraph [ref=e218]: Order blocks are evaluated alongside complementary market, volatility and derivatives data.
      - generic [ref=e219]:
        - generic [ref=e221]:
          - text: "01"
          - heading "Backtested score" [level=3] [ref=e222]
          - paragraph [ref=e223]: Walk-forward backtest net of 0.06% costs per side. Calibration status is shown on every page.
        - generic [ref=e225]:
          - text: "02"
          - heading "Futures open-interest build-up" [level=3] [ref=e226]
          - paragraph [ref=e227]: Long build-up, short build-up, short covering or long unwinding compared with the previous session.
        - generic [ref=e229]:
          - text: "03"
          - heading "Higher-timeframe agreement" [level=3] [ref=e230]
          - paragraph [ref=e231]: Lower-timeframe blocks are weighted by the higher-timeframe trend, with a bonus when zones overlap.
        - generic [ref=e233]:
          - text: "04"
          - heading "Index and VIX regime" [level=3] [ref=e234]
          - paragraph [ref=e235]: Each stock is matched to NIFTY or BANK NIFTY by correlation; VIX spikes, F&O bans and upcoming results are flagged.
        - generic [ref=e237]:
          - text: "05"
          - heading "Options open-interest walls" [level=3] [ref=e238]
          - paragraph [ref=e239]: Highest call and put open-interest strikes, put-call ratio and max pain are shown on charts and considered as targets.
        - link [ref=e240] [cursor=pointer]:
          - /url: methodology
          - heading "Read the full methodology" [level=3] [ref=e244]
          - paragraph [ref=e245]: Review the rules, model weights and known limitations.
    - generic [ref=e246]:
      - heading "Stoclio capabilities" [level=2] [ref=e247]
      - paragraph [ref=e248]: Review available platform workflows without implying that Stoclio prevents losses or guarantees outcomes.
      - generic [ref=e249]:
        - generic [ref=e250]:
          - generic [ref=e251]: ✓
          - paragraph [ref=e252]: Market structure and liquidity in one review
        - generic [ref=e253]:
          - generic [ref=e254]: ✓
          - paragraph [ref=e255]: Supported charts and analytical plans
        - generic [ref=e256]:
          - generic [ref=e257]: ✓
          - paragraph [ref=e258]: Ranked scans with visible limitations
        - generic [ref=e259]:
          - generic [ref=e260]: ✓
          - paragraph [ref=e261]: Methodology and data-status explanations
    - generic [ref=e262]:
      - heading "Questions, answered" [level=2] [ref=e263]
      - generic [ref=e264]:
        - group [ref=e265]:
          - generic "Which stocks does Stoclio cover?" [ref=e266] [cursor=pointer]:
            - text: Which stocks does Stoclio cover?
            - generic [aria-hidden] [ref=e267]: +
        - group [ref=e268]:
          - generic "How frequently is market data updated?" [ref=e269] [cursor=pointer]:
            - text: How frequently is market data updated?
            - generic [aria-hidden] [ref=e270]: +
        - group [ref=e271]:
          - generic "How are entry, stop loss and TP1–TP3 set?" [ref=e272] [cursor=pointer]:
            - text: How are entry, stop loss and TP1–TP3 set?
            - generic [aria-hidden] [ref=e273]: +
        - group [ref=e274]:
          - generic "What does the score mean?" [ref=e275] [cursor=pointer]:
            - text: What does the score mean?
            - generic [aria-hidden] [ref=e276]: +
        - group [ref=e277]:
          - generic "Which timeframes are supported?" [ref=e278] [cursor=pointer]:
            - text: Which timeframes are supported?
            - generic [aria-hidden] [ref=e279]: +
        - group [ref=e280]:
          - generic "Do I need an account?" [ref=e281] [cursor=pointer]:
            - text: Do I need an account?
            - generic [aria-hidden] [ref=e282]: +
        - group [ref=e283]:
          - generic "Does Stoclio provide investment advice?" [ref=e284] [cursor=pointer]:
            - text: Does Stoclio provide investment advice?
            - generic [aria-hidden] [ref=e285]: +
    - generic [ref=e286]:
      - heading "Review the highest-ranked NSE setups" [level=2] [ref=e287]
      - paragraph [ref=e288]: NSE market data, documented methodology and no registration requirement.
      - link "Open Liquidity Board" [ref=e289] [cursor=pointer]:
        - /url: board
  - contentinfo [ref=e292]:
    - generic [ref=e293]:
      - generic [ref=e294]:
        - region "About Stoclio" [ref=e295]:
          - link "Stoclio home" [ref=e296] [cursor=pointer]:
            - /url: ""
            - generic [ref=e297]:
              - generic [ref=e298]: Stoc
              - generic [ref=e299]: lio
          - paragraph [ref=e300]: A structured market-analysis workspace for NSE F&O stocks, designed to review market structure, liquidity, derivatives context and analytical plans.
        - navigation "Platform pages" [ref=e301]:
          - heading "Platform" [level=4] [ref=e302]
          - link "Liquidity Board" [ref=e303] [cursor=pointer]:
            - /url: board
          - link "Order Block Charts" [ref=e304] [cursor=pointer]:
            - /url: chart
          - link "Trade Plans" [ref=e305] [cursor=pointer]:
            - /url: plans
          - link "Market X-Ray" [ref=e306] [cursor=pointer]:
            - /url: xray
        - navigation "Legal and resources" [ref=e307]:
          - heading "Resources" [level=4] [ref=e308]
          - link "Disclaimer & Risk" [ref=e309] [cursor=pointer]:
            - /url: disclaimer
          - link "Data & methodology" [ref=e310] [cursor=pointer]:
            - /url: methodology
      - generic [ref=e311]:
        - generic [ref=e312]:
          - paragraph [ref=e313]: © 2026 Stoclio.
          - timer "Indian Standard Time 26 Dec 2026, 10:46:25" [ref=e315]:
            - generic [ref=e316]: 26 Dec 2026
            - strong [ref=e317]: 10:46:25 IST
        - paragraph [ref=e318]: Stoclio is not a SEBI-registered investment adviser or research analyst. Data and analytical outputs may be delayed, incomplete or unavailable. Nothing on this platform is investment advice or an order. Trading derivatives involves substantial risk.
  - complementary "Market ticker" [ref=e319]:
    - generic [ref=e320]:
      - generic [ref=e321]:
        - generic [ref=e322]:
          - generic [ref=e323]:
            - generic [ref=e324]: NIFTY
            - strong [ref=e325]: —
            - emphasis [ref=e326]: Unavailable
            - 'generic "Provider/exchange-reported timestamp: not provided · received: not provided · Not independently exchange-verified" [ref=e327]': No timestamp
          - generic [ref=e328]:
            - generic [ref=e329]: SENSEX
            - strong [ref=e330]: —
            - emphasis [ref=e331]: Unavailable
            - 'generic "Provider/exchange-reported timestamp: not provided · received: not provided · Not independently exchange-verified" [ref=e332]': No timestamp
          - generic [ref=e333]:
            - generic [ref=e334]: BANK NIFTY
            - strong [ref=e335]: —
            - emphasis [ref=e336]: Unavailable
            - 'generic "Provider/exchange-reported timestamp: not provided · received: not provided · Not independently exchange-verified" [ref=e337]': No timestamp
          - generic [ref=e338]:
            - generic [ref=e339]: GOLD
            - strong [ref=e340]: —
            - emphasis [ref=e341]: Unavailable
            - 'generic "Provider/exchange-reported timestamp: not provided · received: not provided · Not independently exchange-verified" [ref=e342]': No timestamp
          - generic [ref=e343]:
            - generic [ref=e344]: SILVER
            - strong [ref=e345]: —
            - emphasis [ref=e346]: Unavailable
            - 'generic "Provider/exchange-reported timestamp: not provided · received: not provided · Not independently exchange-verified" [ref=e347]': No timestamp
          - generic [ref=e348]:
            - generic [ref=e349]: CRUDE OIL
            - strong [ref=e350]: —
            - emphasis [ref=e351]: Unavailable
            - 'generic "Provider/exchange-reported timestamp: not provided · received: not provided · Not independently exchange-verified" [ref=e352]': No timestamp
        - generic [ref=e353]: MARKET CLOSED · Snapshot timestamp unavailable
        - generic "Top three F&O gainers and losers" [ref=e355]:
          - generic [ref=e356]: TOP GAINERS
          - generic [ref=e357]: TOP LOSERS
        - generic [ref=e358]: Gainer/loser quotes unavailable
      - generic [aria-hidden] [ref=e359]:
        - generic [ref=e360]:
          - generic [ref=e361]:
            - generic [ref=e362]: NIFTY
            - strong [ref=e363]: —
            - emphasis [ref=e364]: Unavailable
          - generic [ref=e365]:
            - generic [ref=e366]: SENSEX
            - strong [ref=e367]: —
            - emphasis [ref=e368]: Unavailable
          - generic [ref=e369]:
            - generic [ref=e370]: BANK NIFTY
            - strong [ref=e371]: —
            - emphasis [ref=e372]: Unavailable
          - generic [ref=e373]:
            - generic [ref=e374]: GOLD
            - strong [ref=e375]: —
            - emphasis [ref=e376]: Unavailable
          - generic [ref=e377]:
            - generic [ref=e378]: SILVER
            - strong [ref=e379]: —
            - emphasis [ref=e380]: Unavailable
          - generic [ref=e381]:
            - generic [ref=e382]: CRUDE OIL
            - strong [ref=e383]: —
            - emphasis [ref=e384]: Unavailable
        - generic [ref=e385]: MARKET CLOSED · Snapshot timestamp unavailable
        - generic [ref=e387]:
          - generic [ref=e388]: TOP GAINERS
          - generic [ref=e389]: TOP LOSERS
  - button "Open Stoclio AI assistant" [ref=e391] [cursor=pointer]:
    - generic [aria-hidden] [ref=e392]: ✦
    - generic [ref=e393]: Stoclio AI
  - dialog "Terms & risk notice" [ref=e395]:
    - heading "Terms & risk notice" [level=1] [ref=e396]
    - paragraph [ref=e397]: Stoclio provides educational market analytics and does not provide investment advice. Analysis and trade plans may be delayed or inaccurate, and trading in futures and options involves substantial risk.
    - generic [ref=e398] [cursor=pointer]:
      - checkbox "I have read and understand this notice and agree to use Stoclio at my own risk." [ref=e399]
      - generic [ref=e400]: I have read and understand this notice and agree to use Stoclio at my own risk.
    - button "Accept and enter" [disabled] [ref=e401]
  - button "Open Next.js Dev Tools" [ref=e407] [cursor=pointer]
```

# Test source

```ts
  1   | import { expect, test, type Page } from '@playwright/test';
  2   | 
  3   | const expiry = '2026-12-31';
  4   | const universe = {
  5   |   count: 2,
  6   |   symbols: [
  7   |     { symbol: 'RELIANCE', name: 'Reliance Industries' },
  8   |     { symbol: 'TCS', name: 'Tata Consultancy Services' }
  9   |   ]
  10  | };
  11  | const emptyScan = {
  12  |   tf: '15m',
  13  |   at: Date.now(),
  14  |   total: 2,
  15  |   scanned: 2,
  16  |   failed: 0,
  17  |   rows: [],
  18  |   regime: null,
  19  |   model: { fitted: false, trainedAt: null, samples: 0 }
  20  | };
  21  | const candles = Array.from({ length: 60 }, (_, index) => {
  22  |   const close = 25000 + index * 2;
  23  |   return {
  24  |     t: Date.parse('2026-12-14T09:15:00+05:30') + index * 900_000,
  25  |     o: close - 1,
  26  |     h: close + 2,
  27  |     l: close - 2,
  28  |     c: close,
  29  |     v: 1000 + index
  30  |   };
  31  | });
  32  | 
  33  | async function stubJson(page: Page, pattern: string, body: unknown) {
  34  |   await page.route(pattern, route => route.fulfill({ json: body }));
  35  | }
  36  | 
  37  | async function acceptTerms(page: Page) {
  38  |   await page.goto('/');
  39  |   const dialog = page.getByRole('dialog', { name: 'Terms & risk notice' });
  40  |   if (await dialog.isVisible()) {
  41  |     const accept = dialog.getByRole('button', { name: 'Accept and enter' });
  42  |     await expect(accept).toBeDisabled();
  43  |     await dialog.getByRole('checkbox').check();
  44  |     await accept.click();
  45  |     await expect(dialog).toBeHidden();
  46  |   }
  47  | }
  48  | 
  49  | test('navbar stays usable at desktop widths without overlapping search', async ({ page }) => {
  50  |   await page.setViewportSize({ width: 1366, height: 768 });
  51  |   await page.addInitScript(() => sessionStorage.setItem('stoclio:terms-accepted', 'true'));
  52  |   await page.goto('/');
  53  | 
  54  |   const navigation = page.getByRole('navigation', { name: 'Primary navigation' });
  55  |   const menu = page.getByRole('button', { name: 'Menu' });
  56  |   const search = page.getByRole('search');
  57  |   await expect(menu).toBeVisible();
  58  |   await expect(navigation).toBeHidden();
  59  | 
> 60  |   const [menuBox, searchBox] = await Promise.all([menu.boundingBox(), search.boundingBox()]);
      |                                                                              ^ Error: locator.boundingBox: Error: strict mode violation: getByRole('search') resolved to 2 elements:
  61  |   expect(menuBox).not.toBeNull();
  62  |   expect(searchBox).not.toBeNull();
  63  |   expect(menuBox!.x).toBeGreaterThanOrEqual(searchBox!.x + searchBox!.width);
  64  | 
  65  |   await menu.click();
  66  |   await expect(navigation.getByRole('link', { name: 'Liquidity Board' })).toBeVisible();
  67  |   await navigation.getByRole('link', { name: 'Watchlist' }).click();
  68  |   await expect(page).toHaveURL(/\/watchlist$/);
  69  |   await expect(navigation).toBeHidden();
  70  | 
  71  |   await page.setViewportSize({ width: 2560, height: 900 });
  72  |   await page.goto('/');
  73  |   await expect(navigation).toBeVisible();
  74  |   await expect(menu).toBeHidden();
  75  |   const [logoBox, navigationBox, wideSearchBox] = await Promise.all([
  76  |     page.getByRole('link', { name: 'Stoclio home' }).boundingBox(),
  77  |     navigation.boundingBox(),
  78  |     search.boundingBox()
  79  |   ]);
  80  |   expect(logoBox).not.toBeNull();
  81  |   expect(navigationBox).not.toBeNull();
  82  |   expect(wideSearchBox).not.toBeNull();
  83  |   expect(navigationBox!.x).toBeGreaterThanOrEqual(logoBox!.x + logoBox!.width);
  84  |   expect(wideSearchBox!.x).toBeGreaterThanOrEqual(navigationBox!.x + navigationBox!.width);
  85  | });
  86  | 
  87  | test('timeframe selections stay isolated to their page', async ({ page }) => {
  88  |   await page.addInitScript(() => sessionStorage.setItem('stoclio:terms-accepted', 'true'));
  89  |   await page.route('**/api/scan?**', route => {
  90  |     const tf = new URL(route.request().url()).searchParams.get('tf') ?? '15m';
  91  |     return route.fulfill({ json: { ...emptyScan, tf, at: Date.now() } });
  92  |   });
  93  |   await stubJson(page, '**/api/quotes?**', { at: Date.now(), coverage: 0, quotes: {} });
  94  | 
  95  |   await page.goto('/board');
  96  |   await page.getByRole('tab', { name: '5m', exact: true }).click();
  97  |   await expect(page.getByRole('tab', { name: '5m', exact: true })).toHaveAttribute('aria-selected', 'true');
  98  | 
  99  |   await page.goto('/plans');
  100 |   await expect(page.getByRole('tab', { name: '15m', exact: true })).toHaveAttribute('aria-selected', 'true');
  101 |   await page.getByRole('tab', { name: '1H' }).click();
  102 |   await expect(page.getByRole('tab', { name: '1H' })).toHaveAttribute('aria-selected', 'true');
  103 | 
  104 |   await page.goto('/board');
  105 |   await expect(page.getByRole('tab', { name: '5m', exact: true })).toHaveAttribute('aria-selected', 'true');
  106 |   await page.goto('/plans');
  107 |   await expect(page.getByRole('tab', { name: '1H' })).toHaveAttribute('aria-selected', 'true');
  108 | });
  109 | 
  110 | test('market globe canvas draws a populated scan', async ({ page }) => {
  111 |   const errors: string[] = [];
  112 |   page.on('pageerror', error => errors.push(error.message));
  113 |   await page.addInitScript(() => sessionStorage.setItem('stoclio:terms-accepted', 'true'));
  114 |   await page.route('**/api/scan?**', async route => {
  115 |     await new Promise(resolve => setTimeout(resolve, 500));
  116 |     await route.fulfill({ json: {
  117 |       ...emptyScan,
  118 |       at: Date.now(),
  119 |       total: 1,
  120 |       scanned: 1,
  121 |       scanCoverage: 1,
  122 |       rows: [{
  123 |         symbol: 'RELIANCE', name: 'Reliance Industries', ltp: 2500, changePct: 0.8,
  124 |         bias: 'bullish', score: 78, pModel: null, rank: 82, signed: 78, choppy: false,
  125 |         er: 0.5, rsi: 57, rvol: 1.2, atrPct: 1.5, zone: null,
  126 |         support: null, resistance: null, liquidity: null, plan: null, lastEvent: null, sweep: null,
  127 |         ctx: {
  128 |           oi: null, htf: null, regime: null, walls: null,
  129 |           flags: { ban: false, earnings: null }, adjustments: []
  130 |         }
  131 |       }]
  132 |     } });
  133 |   });
  134 |   await stubJson(page, '**/api/quotes?**', { at: Date.now(), coverage: 0, quotes: {} });
  135 | 
  136 |   await page.goto('/');
  137 |   const canvas = page.getByRole('img', { name: /Interactive market globe showing 1/ });
  138 |   await canvas.scrollIntoViewIfNeeded();
  139 |   await expect(canvas).toBeVisible();
  140 |   await expect.poll(() => canvas.evaluate(node => {
  141 |     const canvas = node as HTMLCanvasElement;
  142 |     const context = canvas.getContext('2d');
  143 |     if (!context) return 0;
  144 |     const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  145 |     let count = 0;
  146 |     for (let i = 3; i < data.length; i += 16) if (data[i] > 0) count++;
  147 |     return count;
  148 |   })).toBeGreaterThan(100);
  149 |   expect(errors).toEqual([]);
  150 | });
  151 | 
  152 | test('terms, primary navigation, and options contract chart work end to end', async ({ page }) => {
  153 |   const errors: string[] = [];
  154 |   const chartTimeframes: string[] = [];
  155 |   page.on('pageerror', error => errors.push(error.message));
  156 | 
  157 |   await stubJson(page, '**/api/universe', universe);
  158 |   await stubJson(page, '**/api/scan?**', emptyScan);
  159 |   await stubJson(page, '**/api/quotes?**', { at: Date.now(), coverage: 0, quotes: {} });
  160 | 
```