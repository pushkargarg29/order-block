# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: platform.spec.ts >> market globe canvas draws a populated scan
- Location: e2e/platform.spec.ts:110:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 53

- Array []
+ Array [
+   "Hydration failed because the server rendered text didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:
+
+ - A server/client branch `if (typeof window !== 'undefined')`.
+ - Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.
+ - Date formatting in a user's locale which doesn't match the server.
+ - External changing data without sending a snapshot of it along with the HTML.
+ - Invalid HTML tag nesting.
+
+ It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.
+
+ https://react.dev/link/hydration-mismatch
+
+   ...
+     <SegmentViewNode type=\"layout\" pagePath=\"layout.tsx\">
+       <SegmentTrieNode>
+       <link>
+       <script>
+       <script>
+       <RootLayout>
+         <html lang=\"en\">
+           <body>
+             <TermsAcceptanceGate>
+               <TimeframeProvider>
+                 <MarketFeedProvider>
+                   <ScrollProgress>
+                   <Navbar>
+                   <main>
+                   <Footer>
+                     <footer className=\"footer\">
+                       <div className=\"container\">
+                         <div>
+                         <div className=\"foot-bottom\">
+                           <div className=\"footer-hea...\">
+                             <p>
+                             <div className=\"footer-hea...\">
+                               <FooterClock>
+                                 <div
+                                   className=\"footer-clock\"
+                                   role=\"timer\"
+ +                                 aria-label=\"Indian Standard Time 26 Dec 2026, 10:46:34\"
+ -                                 aria-label=\"Indian Standard Time 26 Dec 2026, 10:46:33\"
+                                 >
+                                   <span>
+                                   <strong>
+ +                                   10:46:34
+ -                                   10:46:33
+                                     ...
+                           ...
+                   ...
+               ...
+ ",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e6] [cursor=pointer]:
    - button "Open Next.js Dev Tools" [ref=e7]
    - generic [ref=e11]:
      - button "Open issues overlay" [ref=e12]:
        - generic [ref=e13]:
          - generic [aria-hidden] [ref=e14]: "0"
          - generic [ref=e15]: "1"
        - generic [ref=e16]: Issue
      - button "Collapse issues badge" [ref=e17]
  - banner [ref=e20]:
    - generic [ref=e21]:
      - link "Stoclio home" [ref=e22] [cursor=pointer]:
        - /url: ""
        - generic [ref=e23]:
          - generic [ref=e24]: Stoc
          - generic [ref=e25]: lio
      - search [ref=e27]:
        - generic [ref=e28]: Search stocks
        - combobox "Search stocks" [ref=e29]
        - button "Open the matching stock chart" [disabled] [ref=e30]
      - button "Menu" [ref=e34] [cursor=pointer]
  - main [ref=e37]:
    - generic [ref=e38]:
      - generic [ref=e39]:
        - generic [ref=e40]:
          - generic [ref=e41]: NSE F&O MARKET INTELLIGENCE
          - heading "Understand the market before you act." [level=1] [ref=e44]:
            - generic [ref=e45]: Understand
            - generic [ref=e46]: the market
            - generic [ref=e48]: before you act.
          - paragraph [ref=e49]: Explore NSE F&O stocks with market structure, liquidity, derivatives context and transparent analytical plans—then verify every result with the methodology and live-data status.
          - generic [ref=e50]:
            - generic [ref=e51]: Analyze a symbol
            - generic [ref=e52]:
              - search [ref=e53]:
                - generic [ref=e54]: Analyze an NSE F&O stock
                - combobox "Analyze an NSE F&O stock" [ref=e55]
                - button "Open the matching stock chart" [disabled] [ref=e56]
              - paragraph [ref=e60]: Search by symbol or company name · Active NSE futures and options stocks
          - generic [ref=e61]:
            - link "View market leaders" [ref=e62] [cursor=pointer]:
              - /url: board
            - link "Why these results?" [ref=e66] [cursor=pointer]:
              - /url: methodology
          - paragraph [ref=e69]: Search a stock Review the evidence Check the risk
        - generic [ref=e73]:
          - generic [ref=e74]:
            - generic [ref=e75]: MARKET SCANNER
            - generic [ref=e76]:
              - generic [ref=e77]: Leading setup
              - generic [ref=e78]: Ranked from the latest available scan.
          - generic [ref=e79]:
            - generic [ref=e80]: TIMEFRAME
            - tablist "Analysis timeframe" [ref=e81]:
              - tab "5m" [ref=e82] [cursor=pointer]
              - tab "15m" [selected] [ref=e83] [cursor=pointer]
              - tab "30m" [ref=e84] [cursor=pointer]
              - tab "1H" [ref=e85] [cursor=pointer]
              - tab "4H" [ref=e86] [cursor=pointer]
              - tab "1D" [ref=e87] [cursor=pointer]
          - generic [ref=e88]: Loading current market data…
      - generic [ref=e91]:
        - generic [ref=e92]:
          - 'status "MARKET CLOSED: Quotes sampled just now" [ref=e93]':
            - generic [ref=e95]: MARKET CLOSED
            - generic [ref=e96]: Quotes sampled just now
          - group [ref=e97]:
            - generic "Data diagnostics" [ref=e98] [cursor=pointer]
        - generic [ref=e99]:
          - generic [ref=e100]:
            - generic [ref=e101]: NIFTY 50
            - generic [ref=e102]: —
          - generic [ref=e103]:
            - generic [ref=e104]: BANK NIFTY
            - generic [ref=e105]: —
          - generic [ref=e106]:
            - generic [ref=e107]: INDIA VIX
            - generic [ref=e108]: —
          - generic [ref=e109]:
            - generic [ref=e110]: Stocks scanned
            - generic [ref=e112]:
              - text: "1"
              - generic [ref=e113]: /1
            - generic [ref=e114]: NSE F&O · 15M
          - generic [ref=e116]:
            - generic [ref=e117]: Bullish
            - generic [ref=e118]: "1"
            - generic [ref=e119]: qualifying setups
          - generic [ref=e120]:
            - generic [ref=e121]: Bearish
            - generic [ref=e122]: "0"
            - generic [ref=e123]: qualifying setups
          - generic [ref=e124]:
            - generic [ref=e125]: Range-bound
            - generic [ref=e126]: "0"
            - generic [ref=e127]: not included in bullish or bearish totals
          - generic [ref=e128]:
            - generic [ref=e129]: Updated
            - generic [ref=e130]: 10:46
            - generic [ref=e131]: prior model · not fitted
    - generic [ref=e132]:
      - generic [ref=e133]: Market leaders · selected timeframe
      - heading "Highest-ranked NSE setups" [level=2] [ref=e134]
      - paragraph [ref=e135]: Ranked by quantitative score and proximity to the order block. Select any security to open its detailed analysis.
      - generic [ref=e136]:
        - generic [ref=e137]:
          - heading "Highest-ranked bullish setups" [level=3] [ref=e138]
          - paragraph [ref=e142]: No qualifying bullish setups are available.
        - generic [ref=e143]:
          - heading "Highest-ranked bearish setups" [level=3] [ref=e144]
          - paragraph [ref=e148]: No qualifying bearish setups are available.
      - link "See the full Liquidity Board" [ref=e150] [cursor=pointer]:
        - /url: board
    - generic [ref=e153]:
      - generic [ref=e154]: NSE market globe · live scan
      - heading "One market globe. The available scan." [level=2] [ref=e155]
      - paragraph [ref=e156]: Each point represents a stock included in the available NSE F&O scan. Latitude tracks directional score, color shows bias, and point size reflects setup strength. Rotate, filter by direction and timeframe, or open a chart; missing or stale data is not represented as confirmation.
      - generic [ref=e158]:
        - generic [ref=e159]:
          - generic [ref=e160]:
            - generic [ref=e161]: MARKET INTELLIGENCE · 15M
            - 'status "MARKET CLOSED: Scan just now" [ref=e162]':
              - generic [ref=e164]: MARKET CLOSED
              - generic [ref=e165]: Scan just now
          - generic [ref=e166]:
            - generic [ref=e167]: TIMEFRAME
            - tablist "Analysis timeframe" [ref=e168]:
              - tab "5m" [ref=e169] [cursor=pointer]
              - tab "15m" [selected] [ref=e170] [cursor=pointer]
              - tab "30m" [ref=e171] [cursor=pointer]
              - tab "1H" [ref=e172] [cursor=pointer]
              - tab "4H" [ref=e173] [cursor=pointer]
              - tab "1D" [ref=e174] [cursor=pointer]
        - group "Filter globe markers by market direction" [ref=e175]:
          - button "All 1" [pressed] [ref=e176] [cursor=pointer]:
            - text: All
            - generic [ref=e177]: "1"
          - button "Bullish 1" [ref=e178] [cursor=pointer]:
            - text: Bullish
            - generic [ref=e179]: "1"
          - button "Bearish 0" [ref=e180] [cursor=pointer]:
            - text: Bearish
            - generic [ref=e181]: "0"
          - button "Range-bound 0" [ref=e182] [cursor=pointer]:
            - text: Range-bound
            - generic [ref=e183]: "0"
          - generic [ref=e184]: 1 markers visible
        - generic [ref=e185]:
          - generic:
            - text: NSE F&O SCAN
            - generic: 1 / 1
          - img "Interactive market globe showing 1 NSE F&O stocks on 15m. Drag or use arrow keys to rotate; select a point to open its chart." [ref=e186]
        - complementary [ref=e187]:
          - generic [ref=e188]:
            - generic [ref=e189]: SCAN COVERAGE
            - generic [ref=e190]: 100%
            - paragraph [ref=e191]: 1 of 1 contracts analyzed · 0 unavailable
            - generic "100.0% scan coverage" [ref=e192]
          - generic [ref=e194]:
            - generic [ref=e195]: MARKET BREADTH
            - generic [ref=e196]: 1 / 0
            - paragraph [ref=e197]: qualifying bullish / bearish setups
            - generic "1 bullish and 0 bearish setups" [ref=e198]
          - generic [ref=e201]:
            - generic [ref=e202]: TOP-RANKED SETUP
            - button "RELIANCE bullish · 78" [ref=e203] [cursor=pointer]:
              - generic [ref=e204]: RELIANCE
              - generic [ref=e205]: bullish · 78
          - generic [ref=e206]:
            - generic [ref=e207]: INDEX / VOLATILITY
            - generic [ref=e208]:
              - generic [ref=e209]: NIFTY 50
              - generic [ref=e210]: —
              - emphasis [ref=e211]: —
            - generic [ref=e212]:
              - generic [ref=e213]: INDIA VIX
              - generic [ref=e214]: —
              - emphasis [ref=e215]: unavailable
          - generic [ref=e216]:
            - generic [ref=e217]: Bullish
            - generic [ref=e219]: Bearish
            - generic [ref=e221]: Range-bound
        - generic [ref=e223]:
          - generic [ref=e224]: Drag to rotate · use filters and timeframe to refine the scan
          - button "Zoom in" [ref=e225] [cursor=pointer]: +
          - button "Zoom out" [ref=e226] [cursor=pointer]: −
          - button "Reset view" [ref=e227] [cursor=pointer]
    - generic [ref=e233]:
      - generic [ref=e234]: How it works
      - heading "Every active F&O stock. One consistent analysis." [level=2] [ref=e235]
      - paragraph [ref=e236]: Five steps run on every scan, using the same rules you can read on the methodology page.
      - list [ref=e237]:
        - listitem [ref=e238]:
          - text: "01"
          - heading "Scan" [level=3] [ref=e239]
          - paragraph [ref=e240]: Every NSE stock with an active futures contract is analyzed using recent candles and quotes; futures open interest is retrieved for the strongest candidates.
        - listitem [ref=e241]:
          - text: "02"
          - heading "Detect" [level=3] [ref=e242]
          - paragraph [ref=e243]: Market structure (BOS / CHoCH), order blocks, fair value gaps, liquidity pools and liquidity sweeps, without look-ahead bias.
        - listitem [ref=e244]:
          - text: "03"
          - heading "Score" [level=3] [ref=e245]
          - paragraph [ref=e246]: A walk-forward logistic model can estimate the chance that the nearest order block holds to +1R. Until fitted, Stoclio uses prior weights that are not calibrated probabilities.
        - listitem [ref=e247]:
          - text: "04"
          - heading "Confirm" [level=3] [ref=e248]
          - paragraph [ref=e249]: Futures open-interest build-up, higher-timeframe trend, NIFTY / BANK NIFTY market regime, India VIX and options open-interest walls adjust the score.
        - listitem [ref=e250]:
          - text: "05"
          - heading "Plan & rank" [level=3] [ref=e251]
          - paragraph [ref=e252]: Each valid setup receives an entry, stop loss and TP1–TP3. Setups with the highest scores and greatest proximity to entry rank first.
    - generic [ref=e253]:
      - generic [ref=e254]: Why Stoclio
      - heading "Built for NSE market analysis, not generic market noise." [level=2] [ref=e255]
      - paragraph [ref=e256]: Stoclio brings structure, liquidity and context into one review workflow—while keeping model and data limitations visible.
      - generic [ref=e257]:
        - article [ref=e258]:
          - text: "01"
          - heading "One consistent review workflow" [level=3] [ref=e259]
          - paragraph [ref=e260]: Move from universe scan to symbol chart, active levels and trade-plan review without switching analytical frameworks.
        - article [ref=e261]:
          - text: "02"
          - heading "Context, not just a signal" [level=3] [ref=e262]
          - paragraph [ref=e263]: Market structure is reviewed alongside higher timeframes, open-interest build-up, options walls, index regime and availability status.
        - article [ref=e264]:
          - text: "03"
          - heading "Transparent by design" [level=3] [ref=e265]
          - paragraph [ref=e266]: Scores, fitted/prior model states and fixed context adjustments are separated and explainable instead of presented as certainty.
        - article [ref=e267]:
          - text: "04"
          - heading "Built for India’s active F&O universe" [level=3] [ref=e268]
          - paragraph [ref=e269]: Timeframes, NSE sessions, derivatives context and contract terminology are designed around Indian stock-futures and options data.
        - article [ref=e270]:
          - text: "05"
          - heading "Fast access, no account gate" [level=3] [ref=e271]
          - paragraph [ref=e272]: Explore public market analytics, methodology and symbol workflows without an account or subscription wall.
        - article [ref=e273]:
          - text: "06"
          - heading "Evidence before conviction" [level=3] [ref=e274]
          - paragraph [ref=e275]: Forming, confirmed, unavailable and stale states help users distinguish a live idea from a complete and actionable review.
    - generic [ref=e276]:
      - heading "Explore Stoclio" [level=2] [ref=e277]
      - generic [ref=e278]:
        - link [ref=e279] [cursor=pointer]:
          - /url: board
          - generic [ref=e284]:
            - heading "Liquidity Board" [level=3] [ref=e285]
            - paragraph [ref=e286]: Ranked setups across NSE F&O.
        - link [ref=e287] [cursor=pointer]:
          - /url: watchlist
          - generic [ref=e292]:
            - heading "Watchlist" [level=3] [ref=e293]
            - paragraph [ref=e294]: Keep your key stocks in view.
        - link [ref=e295] [cursor=pointer]:
          - /url: chart
          - generic [ref=e300]:
            - heading "Order Block Charts" [level=3] [ref=e301]
            - paragraph [ref=e302]: Explore market structure in 6 timeframes.
        - link [ref=e303] [cursor=pointer]:
          - /url: plans
          - generic [ref=e308]:
            - heading "Trade Plans" [level=3] [ref=e309]
            - paragraph [ref=e310]: Clear entries, stops and targets.
        - link [ref=e311] [cursor=pointer]:
          - /url: xray
          - generic [ref=e316]:
            - heading "Market X-Ray" [level=3] [ref=e317]
            - paragraph [ref=e318]: Scan the full F&O universe.
        - link [ref=e319] [cursor=pointer]:
          - /url: options
          - generic [ref=e324]:
            - heading "Option Chain" [level=3] [ref=e325]
            - paragraph [ref=e326]: All strikes and expiries with contract charts.
    - generic [ref=e327]:
      - generic [ref=e328]: Market analysis engine
      - heading "Five layers of confirmation" [level=2] [ref=e329]
      - paragraph [ref=e330]: Order blocks are evaluated alongside complementary market, volatility and derivatives data.
      - generic [ref=e331]:
        - generic [ref=e333]:
          - text: "01"
          - heading "Backtested score" [level=3] [ref=e334]
          - paragraph [ref=e335]: Walk-forward backtest net of 0.06% costs per side. Calibration status is shown on every page.
        - generic [ref=e337]:
          - text: "02"
          - heading "Futures open-interest build-up" [level=3] [ref=e338]
          - paragraph [ref=e339]: Long build-up, short build-up, short covering or long unwinding compared with the previous session.
        - generic [ref=e341]:
          - text: "03"
          - heading "Higher-timeframe agreement" [level=3] [ref=e342]
          - paragraph [ref=e343]: Lower-timeframe blocks are weighted by the higher-timeframe trend, with a bonus when zones overlap.
        - generic [ref=e345]:
          - text: "04"
          - heading "Index and VIX regime" [level=3] [ref=e346]
          - paragraph [ref=e347]: Each stock is matched to NIFTY or BANK NIFTY by correlation; VIX spikes, F&O bans and upcoming results are flagged.
        - generic [ref=e349]:
          - text: "05"
          - heading "Options open-interest walls" [level=3] [ref=e350]
          - paragraph [ref=e351]: Highest call and put open-interest strikes, put-call ratio and max pain are shown on charts and considered as targets.
        - link [ref=e352] [cursor=pointer]:
          - /url: methodology
          - heading "Read the full methodology" [level=3] [ref=e356]
          - paragraph [ref=e357]: Review the rules, model weights and known limitations.
    - generic [ref=e358]:
      - heading "Stoclio capabilities" [level=2] [ref=e359]
      - paragraph [ref=e360]: Review available platform workflows without implying that Stoclio prevents losses or guarantees outcomes.
      - generic [ref=e361]:
        - generic [ref=e362]:
          - generic [ref=e363]: ✓
          - paragraph [ref=e364]: Market structure and liquidity in one review
        - generic [ref=e365]:
          - generic [ref=e366]: ✓
          - paragraph [ref=e367]: Supported charts and analytical plans
        - generic [ref=e368]:
          - generic [ref=e369]: ✓
          - paragraph [ref=e370]: Ranked scans with visible limitations
        - generic [ref=e371]:
          - generic [ref=e372]: ✓
          - paragraph [ref=e373]: Methodology and data-status explanations
    - generic [ref=e374]:
      - heading "Questions, answered" [level=2] [ref=e375]
      - generic [ref=e376]:
        - group [ref=e377]:
          - generic "Which stocks does Stoclio cover?" [ref=e378] [cursor=pointer]:
            - text: Which stocks does Stoclio cover?
            - generic [aria-hidden] [ref=e379]: +
        - group [ref=e380]:
          - generic "How frequently is market data updated?" [ref=e381] [cursor=pointer]:
            - text: How frequently is market data updated?
            - generic [aria-hidden] [ref=e382]: +
        - group [ref=e383]:
          - generic "How are entry, stop loss and TP1–TP3 set?" [ref=e384] [cursor=pointer]:
            - text: How are entry, stop loss and TP1–TP3 set?
            - generic [aria-hidden] [ref=e385]: +
        - group [ref=e386]:
          - generic "What does the score mean?" [ref=e387] [cursor=pointer]:
            - text: What does the score mean?
            - generic [aria-hidden] [ref=e388]: +
        - group [ref=e389]:
          - generic "Which timeframes are supported?" [ref=e390] [cursor=pointer]:
            - text: Which timeframes are supported?
            - generic [aria-hidden] [ref=e391]: +
        - group [ref=e392]:
          - generic "Do I need an account?" [ref=e393] [cursor=pointer]:
            - text: Do I need an account?
            - generic [aria-hidden] [ref=e394]: +
        - group [ref=e395]:
          - generic "Does Stoclio provide investment advice?" [ref=e396] [cursor=pointer]:
            - text: Does Stoclio provide investment advice?
            - generic [aria-hidden] [ref=e397]: +
    - generic [ref=e398]:
      - heading "Review the highest-ranked NSE setups" [level=2] [ref=e399]
      - paragraph [ref=e400]: NSE market data, documented methodology and no registration requirement.
      - link "Open Liquidity Board" [ref=e401] [cursor=pointer]:
        - /url: board
  - contentinfo [ref=e404]:
    - generic [ref=e405]:
      - generic [ref=e406]:
        - region "About Stoclio" [ref=e407]:
          - link "Stoclio home" [ref=e408] [cursor=pointer]:
            - /url: ""
            - generic [ref=e409]:
              - generic [ref=e410]: Stoc
              - generic [ref=e411]: lio
          - paragraph [ref=e412]: A structured market-analysis workspace for NSE F&O stocks, designed to review market structure, liquidity, derivatives context and analytical plans.
        - navigation "Platform pages" [ref=e413]:
          - heading "Platform" [level=4] [ref=e414]
          - link "Liquidity Board" [ref=e415] [cursor=pointer]:
            - /url: board
          - link "Order Block Charts" [ref=e416] [cursor=pointer]:
            - /url: chart
          - link "Trade Plans" [ref=e417] [cursor=pointer]:
            - /url: plans
          - link "Market X-Ray" [ref=e418] [cursor=pointer]:
            - /url: xray
        - navigation "Legal and resources" [ref=e419]:
          - heading "Resources" [level=4] [ref=e420]
          - link "Disclaimer & Risk" [ref=e421] [cursor=pointer]:
            - /url: disclaimer
          - link "Data & methodology" [ref=e422] [cursor=pointer]:
            - /url: methodology
      - generic [ref=e423]:
        - generic [ref=e424]:
          - paragraph [ref=e425]: © 2026 Stoclio.
          - timer "Indian Standard Time 26 Dec 2026, 10:46:35" [ref=e427]:
            - generic [ref=e428]: 26 Dec 2026
            - strong [ref=e429]: 10:46:35 IST
        - paragraph [ref=e430]: Stoclio is not a SEBI-registered investment adviser or research analyst. Data and analytical outputs may be delayed, incomplete or unavailable. Nothing on this platform is investment advice or an order. Trading derivatives involves substantial risk.
  - complementary "Market ticker" [ref=e431]:
    - generic [ref=e432]:
      - generic [ref=e433]:
        - generic [ref=e434]:
          - generic [ref=e435]:
            - generic [ref=e436]: NIFTY
            - strong [ref=e437]: 25,280.4
            - emphasis [ref=e438]: "-0.96%"
            - 'generic "Provider/exchange-reported timestamp: 2026-12-24T10:11:08.000Z · received: 2026-12-26T05:16:34.430Z · Not independently exchange-verified" [ref=e439]': Delayed/stale
          - generic [ref=e440]:
            - generic [ref=e441]: SENSEX
            - strong [ref=e442]: 82,141.19
            - emphasis [ref=e443]: "-0.99%"
            - 'generic "Provider/exchange-reported timestamp: 2026-12-24T10:12:25.000Z · received: 2026-12-26T05:16:34.431Z · Not independently exchange-verified" [ref=e444]': Delayed/stale
          - generic [ref=e445]:
            - generic [ref=e446]: BANK NIFTY
            - strong [ref=e447]: 62,977.1
            - emphasis [ref=e448]: "-0.02%"
            - 'generic "Provider/exchange-reported timestamp: 2026-12-24T10:11:08.000Z · received: 2026-12-26T05:16:34.431Z · Not independently exchange-verified" [ref=e449]': Delayed/stale
          - generic [ref=e450]:
            - generic [ref=e451]: GOLD
            - strong [ref=e452]: 3,646.7
            - emphasis [ref=e453]: +0.00%
            - 'generic "Provider/exchange-reported timestamp: 2026-12-24T18:44:57.000Z · received: 2026-12-26T05:16:34.419Z · Not independently exchange-verified" [ref=e454]': Delayed/stale
          - generic [ref=e455]:
            - generic [ref=e456]: SILVER
            - strong [ref=e457]: "42.75"
            - emphasis [ref=e458]: +0.00%
            - 'generic "Provider/exchange-reported timestamp: 2026-12-24T18:44:59.000Z · received: 2026-12-26T05:16:34.429Z · Not independently exchange-verified" [ref=e459]': Delayed/stale
          - generic [ref=e460]:
            - generic [ref=e461]: CRUDE OIL
            - strong [ref=e462]: "80.93"
            - emphasis [ref=e463]: +0.00%
            - 'generic "Provider/exchange-reported timestamp: 2026-12-24T18:44:59.000Z · received: 2026-12-26T05:16:34.419Z · Not independently exchange-verified" [ref=e464]': Delayed/stale
        - generic [ref=e465]: MARKET CLOSED · Refreshed 0s ago
        - generic "Top three F&O gainers and losers" [ref=e467]:
          - generic [ref=e468]: TOP GAINERS
          - generic [ref=e469]:
            - generic [ref=e470]: RELIANCE
            - emphasis [ref=e471]: +0.80%
          - generic [ref=e472]: TOP LOSERS
          - generic [ref=e473]:
            - generic [ref=e474]: RELIANCE
            - emphasis [ref=e475]: +0.80%
      - generic [aria-hidden] [ref=e476]:
        - generic [ref=e477]:
          - generic [ref=e478]:
            - generic [ref=e479]: NIFTY
            - strong [ref=e480]: 25,280.4
            - emphasis [ref=e481]: "-0.96%"
          - generic [ref=e482]:
            - generic [ref=e483]: SENSEX
            - strong [ref=e484]: 82,141.19
            - emphasis [ref=e485]: "-0.99%"
          - generic [ref=e486]:
            - generic [ref=e487]: BANK NIFTY
            - strong [ref=e488]: 62,977.1
            - emphasis [ref=e489]: "-0.02%"
          - generic [ref=e490]:
            - generic [ref=e491]: GOLD
            - strong [ref=e492]: 3,646.7
            - emphasis [ref=e493]: +0.00%
          - generic [ref=e494]:
            - generic [ref=e495]: SILVER
            - strong [ref=e496]: "42.75"
            - emphasis [ref=e497]: +0.00%
          - generic [ref=e498]:
            - generic [ref=e499]: CRUDE OIL
            - strong [ref=e500]: "80.93"
            - emphasis [ref=e501]: +0.00%
        - generic [ref=e502]: MARKET CLOSED · Refreshed 0s ago
        - generic [ref=e504]:
          - generic [ref=e505]: TOP GAINERS
          - generic [ref=e506]:
            - generic [ref=e507]: RELIANCE
            - emphasis [ref=e508]: +0.80%
          - generic [ref=e509]: TOP LOSERS
          - generic [ref=e510]:
            - generic [ref=e511]: RELIANCE
            - emphasis [ref=e512]: +0.80%
  - button "Open Stoclio AI assistant" [ref=e514] [cursor=pointer]:
    - generic [aria-hidden] [ref=e515]: ✦
    - generic [ref=e516]: Stoclio AI
  - alert [ref=e517]
```

# Test source

```ts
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
  60  |   const [menuBox, searchBox] = await Promise.all([menu.boundingBox(), search.boundingBox()]);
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
> 149 |   expect(errors).toEqual([]);
      |                  ^ Error: expect(received).toEqual(expected) // deep equality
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
  161 |   await page.route('**/api/options/chart?**', async route => {
  162 |     const params = new URL(route.request().url()).searchParams;
  163 |     chartTimeframes.push(params.get('tf') ?? '');
  164 |     await route.fulfill({
  165 |       json: {
  166 |         symbol: 'RELIANCE',
  167 |         expiry,
  168 |         strike: 25000,
  169 |         right: 'CE',
  170 |         timeframe: params.get('tf') ?? '5m',
  171 |         candles,
  172 |         at: Date.now()
  173 |       }
  174 |     });
  175 |   });
  176 |   await page.route('**/api/options?**', route => route.fulfill({
  177 |     json: {
  178 |       symbol: 'RELIANCE',
  179 |       name: 'Reliance Industries',
  180 |       expiry,
  181 |       expiries: [expiry],
  182 |       lotSize: 250,
  183 |       spot: 25000,
  184 |       rows: [
  185 |         {
  186 |           strike: 25000,
  187 |           call: { ltp: null, close: 150, volume: 1000, oi: 5000, previousOi: 4500, bid: null, bidQuantity: null, ask: null, askQuantity: null, iv: 18, delta: 0.5, gamma: null, theta: null, vega: null, probabilityOfProfit: null },
  188 |           put: { ltp: null, close: 145, volume: 900, oi: 6000, previousOi: 5500, bid: null, bidQuantity: null, ask: null, askQuantity: null, iv: 19, delta: -0.5, gamma: null, theta: null, vega: null, probabilityOfProfit: null }
  189 |         },
  190 |         {
  191 |           strike: 25100,
  192 |           call: { ltp: null, close: 100, volume: 500, oi: 3000, previousOi: 2800, bid: null, bidQuantity: null, ask: null, askQuantity: null, iv: 17, delta: 0.4, gamma: null, theta: null, vega: null, probabilityOfProfit: null },
  193 |           put: null
  194 |         }
  195 |       ],
  196 |       metrics: { callOi: 8000, putOi: 6000, pcr: 0.75, maxPain: 25000, atmStrike: 25000 },
  197 |       marketOpen: false,
  198 |       at: Date.now()
  199 |     }
  200 |   }));
  201 | 
  202 |   await acceptTerms(page);
  203 |   await page.getByRole('button', { name: 'Menu' }).click();
  204 |   await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Option Chain' }).click();
  205 |   await expect(page.getByRole('heading', { name: 'Options Chain' })).toBeVisible();
  206 |   await expect(page.getByRole('heading', { name: 'RELIANCE option chain' })).toBeVisible();
  207 | 
  208 |   await page.getByLabel('Filter strike').fill('25000');
  209 |   await expect(page.getByRole('button', { name: `Show chart for RELIANCE ${expiry} 25000 CE` })).toBeVisible();
  210 |   await page.getByRole('button', { name: `Show chart for RELIANCE ${expiry} 25000 CE` }).click();
  211 |   await expect(page.getByRole('heading', { name: `RELIANCE ${expiry} 25000 CE` })).toBeVisible();
  212 | 
  213 |   await page.getByRole('tab', { name: '15m' }).click();
  214 |   await expect.poll(() => chartTimeframes).toContain('15m');
  215 |   expect(errors).toEqual([]);
  216 | });
  217 | 
  218 | test('watchlist search adds and removes an active symbol', async ({ page }) => {
  219 |   const errors: string[] = [];
  220 |   page.on('pageerror', error => errors.push(error.message));
  221 |   await page.addInitScript(() => sessionStorage.setItem('stoclio:terms-accepted', 'true'));
  222 |   await stubJson(page, '**/api/universe', universe);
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
```