import { TIMEFRAMES, type Analysis, type Candle, type Context, type ScanResult, type Timeframe } from './types';
import { fmtIST } from './time';

type InsightAnalysis = Pick<Analysis,
  'last' | 'atr' | 'rsi' | 'ema20' | 'ema50' | 'vwap' | 'er' | 'rvol' | 'bias' | 'score' |
  'pModel' | 'activeZone' | 'plan' | 'choppy' | 'support' | 'resistance' | 'liquidityLevel' |
  'liquidity' | 'sweeps' | 'events' | 'fvgs' | 'zones'
>;
type InsightContext = Pick<Context, 'adjustments' | 'flags' | 'oi' | 'htf' | 'regime' | 'walls'>;
type InsightQuote = {
  ltp: number;
  change: number;
  changePct: number;
  open: number;
  high: number;
  low: number;
  prevClose: number;
  volume: number;
  oi: number;
  receivedAt: number;
};
export type InsightSnapshot = {
  symbol: string;
  tf: Timeframe;
  candles: Pick<Candle, 't' | 'o' | 'h' | 'l' | 'c' | 'v'>[];
  analysis: InsightAnalysis | null;
  ctx: InsightContext | null;
  quote: InsightQuote | null;
  model: { fitted: boolean };
};

const matches = (question: string, terms: RegExp) => terms.test(question.toLowerCase());
const price = (value: number) => value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const signed = (value: number, digits = 2) => `${value >= 0 ? '+' : ''}${value.toFixed(digits)}`;
const direction = (value: number) => value > 0 ? 'above' : value < 0 ? 'below' : 'at';
type MarketScanIntent = { kind: 'gainers' | 'losers' | 'setups'; side: 'bullish' | 'bearish' | null; limit: number };
export function marketScanIntent(question: string): MarketScanIntent | null {
  const limit = Math.max(1, Math.min(10, Number(question.match(/\btop\s+(\d{1,2})\b/i)?.[1] ?? 5)));
  if (matches(question, /\b(gainers?|gaining|advancers?|rising|top performers?)\b/)) return { kind: 'gainers', side: null, limit };
  if (matches(question, /\b(losers?|losing|decliners?|falling|top laggards?)\b/)) return { kind: 'losers', side: null, limit };
  if (matches(question, /\b(top|best|strongest|leading|ranked|ranking)\b/) &&
    matches(question, /\b(stocks?|shares?|equities|setups|scrips?)\b/)) {
    const side = matches(question, /\b(bullish|bull|long)\b/) ? 'bullish'
      : matches(question, /\b(bearish|bear|short)\b/) ? 'bearish' : null;
    return { kind: 'setups', side, limit };
  }
  return null;
}
export const isMarketScanQuestion = (question: string) => marketScanIntent(question) != null;

function generalAnswer(question: string): string {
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
    return `Stoclio supports ${TIMEFRAMES.map(tf => tf.toUpperCase()).join(', ')}. History and enrichment availability vary by symbol and interval. Stoclio AI reports the data actually available in the selected snapshot; missing context is not treated as a neutral signal.`;
  }
  if (matches(question, /\b(option|oi|open interest|derivative|f&o)\b/)) {
    return 'For an active F&O symbol, Stoclio AI can explain available futures open-interest buildup, option-chain walls, put/call ratio, max pain, and how reported context affected the setup score. These values may be unavailable or delayed; the answer identifies missing fields rather than filling them in.';
  }
  return 'I’m Stoclio’s market-analysis assistant. Enter an active F&O symbol to explore its setup, technical indicators, support and resistance, market structure, multi-timeframe alignment, derivatives context, and data freshness. I explain Stoclio data; I do not provide personalized trade recommendations.';
}

function marketScanAnswer(question: string, scan: Pick<ScanResult, 'tf' | 'at' | 'total' | 'scanned' | 'quoteAt' | 'quoteCoverage' | 'rows'>): string {
  const intent = marketScanIntent(question);
  if (!intent) return generalAnswer(question);
  const quoteRows = scan.rows.filter(row => row.changePct != null && Number.isFinite(row.changePct));
  const quoteCoverage = scan.quoteCoverage == null ? `${quoteRows.length}/${scan.total}` : `${Math.round(scan.quoteCoverage * scan.total)}/${scan.total}`;
  if (intent.kind !== 'setups') {
    const sorted = [...quoteRows].sort((a, b) => intent.kind === 'gainers'
      ? (b.changePct ?? -Infinity) - (a.changePct ?? -Infinity)
      : (a.changePct ?? Infinity) - (b.changePct ?? Infinity));
    const movers = sorted.slice(0, intent.limit);
    const label = intent.kind === 'gainers' ? 'gainers' : 'losers';
    const sampledAt = scan.quoteAt ?? scan.at;
    const heading = `Top ${intent.limit} NSE F&O ${label} · daily change · quotes ${quoteCoverage} · ${fmtIST(sampledAt, true)} IST`;
    if (!movers.length) return `${heading}\nDaily quote changes are unavailable in this scan. Try again after quote data refreshes.`;
    return [
      heading,
      ...movers.map((row, index) => `${index + 1}. ${row.symbol} · ${signed(row.changePct ?? 0)}% · ₹${price(row.ltp)}`),
      `${scan.scanned}/${scan.total} F&O stocks were scanned. Daily movers use the latest available quote versus the previous close; after market close, these reflect the last session.`
    ].join('\n');
  }

  const side = intent.side;
  const limit = intent.limit;
  const rows = scan.rows.filter(row =>
    !row.choppy && row.zone && !row.ctx.flags.ban && row.bias !== 'neutral' && (!side || row.bias === side)
  ).slice(0, limit);
  const heading = `Top ${limit} ${side ? `${side} ` : ''}qualifying NSE F&O setups · ${scan.tf.toUpperCase()} · scan ${scan.scanned}/${scan.total} · ${fmtIST(scan.at, true)} IST`;
  if (!rows.length) {
    return `${heading}\nNo qualifying setups were found in this scan. Try another timeframe or check again after the next data refresh. This is a market scan, not a trade recommendation.`;
  }
  const list = rows.map((row, index) => {
    const zone = row.zone
      ? ` · ${row.bias === 'bullish' ? 'demand' : 'supply'} ${price(row.zone.bottom)}–${price(row.zone.top)}`
      : '';
    return `${index + 1}. ${row.symbol} · ${row.bias} · rank ${row.rank} · score ${row.score}/100 · ₹${price(row.ltp)}${zone}`;
  });
  return [heading, ...list, 'Ranked by Stoclio setup score and order-block proximity. Ranking is not a forecast or personalized recommendation.'].join('\n');
}

export function answerMarketMovers(
  question: string,
  stocks: { symbol: string; ltp: number; changePct: number; receivedAt: number }[],
  total: number
): string {
  const intent = marketScanIntent(question);
  if (!intent || intent.kind === 'setups') return generalAnswer(question);
  const ordered = [...stocks].filter(stock => Number.isFinite(stock.changePct))
    .sort((a, b) => intent.kind === 'gainers' ? b.changePct - a.changePct : a.changePct - b.changePct);
  const movers = ordered.slice(0, intent.limit);
  const sampledAt = stocks.reduce<number | null>((oldest, stock) =>
    oldest == null ? stock.receivedAt : Math.min(oldest, stock.receivedAt), null);
  const label = intent.kind === 'gainers' ? 'gainers' : 'losers';
  const heading = `Top ${intent.limit} NSE F&O ${label} · daily change · quotes ${ordered.length}/${total}${sampledAt ? ` · ${fmtIST(sampledAt, true)} IST` : ''}`;
  if (!movers.length) return `${heading}\nDaily quote changes are unavailable. Try again after quote data refreshes.`;
  return [
    heading,
    ...movers.map((row, index) => `${index + 1}. ${row.symbol} · ${signed(row.changePct)}% · ₹${price(row.ltp)}`),
    `Daily movers use the latest available quote versus the previous close; after market close, these reflect the last session.`
  ].join('\n');
}

function setupSection(snapshot: InsightSnapshot, analysis: InsightAnalysis): string[] {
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
    lines.push(`Score context: ${snapshot.ctx.adjustments.map(item => `${item.label} (${signed(item.delta)})`).join('; ')}.`);
  } else {
    lines.push('No additional score adjustments were reported in this snapshot.');
  }
  if (analysis.pModel != null) {
    lines.push(snapshot.model.fitted
      ? `Model estimate: ${(analysis.pModel * 100).toFixed(1)}%; treat as an estimate, not a guaranteed or necessarily calibrated probability.`
      : 'A prior-model estimate is present but is not a calibrated probability.');
  }
  return lines;
}

function technicalSection(analysis: InsightAnalysis): string[] {
  const emaPosition = analysis.ema20 > analysis.ema50 ? 'EMA20 is above EMA50' : analysis.ema20 < analysis.ema50 ? 'EMA20 is below EMA50' : 'EMA20 and EMA50 are equal';
  const lines = [
    `RSI(14): ${analysis.rsi.toFixed(1)} · ${analysis.rsi >= 70 ? 'upper momentum zone' : analysis.rsi <= 30 ? 'lower momentum zone' : 'between the commonly watched 30/70 levels'}.`,
    `${emaPosition} (${price(analysis.ema20)} / ${price(analysis.ema50)}); last price is ${direction(analysis.last - analysis.ema20)} EMA20.`,
    `ATR(14): ${price(analysis.atr)} (${analysis.last ? (analysis.atr / analysis.last * 100).toFixed(2) : '0.00'}% of price) · efficiency ratio ${analysis.er.toFixed(2)} · relative volume ${analysis.rvol.toFixed(2)}×.`
  ];
  lines.push(analysis.vwap == null
    ? 'VWAP is not available for this snapshot.'
    : `Session VWAP: ${price(analysis.vwap)} · last price is ${direction(analysis.last - analysis.vwap)} VWAP.`);
  return lines;
}

function levelsSection(analysis: InsightAnalysis): string[] {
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
    const targets = plan.tps.map((target, i) => `TP${i + 1} ${price(target.price)} (${target.r.toFixed(2)}R, ${target.source})`).join(' · ');
    lines.push(`Analytical levels only: ${plan.side} entry ${price(plan.entry)} · stop ${price(plan.sl)} · risk ${price(plan.risk)} (${plan.riskPct.toFixed(2)}%) · ${targets || 'no targets'} · ${plan.trigger === 'pullback' ? 'pullback' : 'entry'} trigger · validity ${plan.validity}.`);
  } else {
    lines.push('No trade plan is available for this setup.');
  }
  if (analysis.liquidityLevel != null) lines.push(`Nearest tracked liquidity level: ${price(analysis.liquidityLevel)}.`);
  return lines;
}

function structureSection(analysis: InsightAnalysis): string[] {
  const lines: string[] = [];
  const event = analysis.events.at(-1);
  lines.push(event
    ? `Latest structure event: ${event.kind} ${event.dir === 'bull' ? 'bullish' : 'bearish'} at ${price(event.level)} · ${fmtIST(event.t, true)} IST.`
    : 'No recent break-of-structure or change-of-character event is reported.');
  const sweep = analysis.sweeps.at(-1);
  lines.push(sweep
    ? `Latest liquidity sweep: ${sweep.side}-side liquidity near ${price(sweep.price)} · ${fmtIST(sweep.t, true)} IST.`
    : 'No recent liquidity sweep is reported.');
  const pools = analysis.liquidity.slice().sort((a, b) => b.count - a.count).slice(0, 3);
  if (pools.length) lines.push(`Tracked liquidity pools: ${pools.map(pool => `${pool.side}-side ${price(pool.price)} (${pool.count} touches)`).join('; ')}.`);
  const gaps = analysis.fvgs.filter(gap => !gap.filled).slice(-3);
  if (gaps.length) lines.push(`Unfilled fair-value gaps: ${gaps.map(gap => `${gap.side} ${price(gap.bottom)}–${price(gap.top)}`).join('; ')}.`);
  else lines.push('No unfilled fair-value gaps are reported.');
  return lines;
}

function contextSection(ctx: InsightContext | null): string[] {
  if (!ctx) return ['Market-context enrichment is not available in this snapshot.'];
  const lines: string[] = [];
  if (ctx.htf?.frames.length) {
    lines.push(`Higher-timeframe trend: ${ctx.htf.frames.map(frame => `${frame.tf.toUpperCase()} ${frame.label}`).join(' · ')} · ${ctx.htf.confluence ? 'order-block confluence present' : 'no order-block confluence reported'}.`);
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

function freshnessSection(snapshot: InsightSnapshot): string[] {
  const candles = snapshot.candles;
  const first = candles[0]?.t;
  const latest = candles.at(-1);
  const lines = [
    `Snapshot: ${snapshot.symbol} · ${snapshot.tf.toUpperCase()} · ${candles.length} candles${first && latest ? ` from ${fmtIST(first, true)} to ${fmtIST(latest.t, true)} IST` : ''}.`
  ];
  if (latest) lines.push(`Latest candle: O ${price(latest.o)} · H ${price(latest.h)} · L ${price(latest.l)} · C ${price(latest.c)} · volume ${latest.v.toLocaleString('en-IN')} · ${fmtIST(latest.t, true)} IST.`);
  if (snapshot.quote) {
    const quote = snapshot.quote;
    lines.push(`Latest quote sample: ${price(quote.ltp)} (${signed(quote.changePct)}% day change) · day range ${price(quote.low)}–${price(quote.high)} · volume ${quote.volume.toLocaleString('en-IN')} · received ${fmtIST(quote.receivedAt, true)} IST.`);
  } else {
    lines.push('No quote sample is available; candle values may be delayed.');
  }
  return lines;
}

function riskSection(snapshot: InsightSnapshot, analysis: InsightAnalysis): string[] {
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

function watchSection(snapshot: InsightSnapshot, analysis: InsightAnalysis): string[] {
  const lines = [
    `Monitoring checklist · ${snapshot.symbol} · ${snapshot.tf.toUpperCase()}:`
  ];
  lines.push(analysis.activeZone
    ? `Watch for interaction with the active ${analysis.activeZone.side === 'bull' ? 'demand' : 'supply'} zone ${price(analysis.activeZone.bottom)}–${price(analysis.activeZone.top)} and whether it confirms, rejects or closes through the zone.`
    : 'No active order block is available; wait for a confirmed structure/zone rather than assuming one exists.');
  if (analysis.plan) {
    lines.push(`Monitor entry ${price(analysis.plan.entry)}, stop ${price(analysis.plan.sl)} and invalidation ${price(analysis.plan.invalidation)}. Confirming a level on screen is not the same as an executed order.`);
  }
  lines.push(`Momentum checks: RSI(14) ${analysis.rsi.toFixed(1)}, EMA20/EMA50 ${price(analysis.ema20)} / ${price(analysis.ema50)}, and relative volume ${analysis.rvol.toFixed(2)}×.`);
  if (snapshot.ctx?.htf?.frames.length) {
    lines.push(`Higher-timeframe confirmation: ${snapshot.ctx.htf.frames.map(frame => `${frame.tf.toUpperCase()} ${frame.label}`).join(' · ')}.`);
  } else {
    lines.push('Higher-timeframe confirmation is unavailable in this snapshot.');
  }
  if (!snapshot.quote) lines.push('Waiting for a fresh quote sample: the latest available candle may not represent current market price.');
  else lines.push(`Latest quote received ${fmtIST(snapshot.quote.receivedAt, true)} IST; compare it with the candle timestamp and provider status.`);
  return lines;
}

function dailySection(snapshot: InsightSnapshot): string[] {
  const quote = snapshot.quote;
  if (!quote) {
    const candle = snapshot.tf === '1d' ? snapshot.candles.at(-1) : null;
    if (!candle) return ['Daily quote data is unavailable for this snapshot; daily open, high, low, and change cannot be confirmed.'];
    return [`Latest available daily candle (${fmtIST(candle.t, true)} IST): open ${price(candle.o)} · high ${price(candle.h)} · low ${price(candle.l)} · close ${price(candle.c)} · volume ${candle.v.toLocaleString('en-IN')}. No live quote is available.`];
  }
  return [
    `Daily snapshot · latest quote ${fmtIST(quote.receivedAt, true)} IST.`,
    `Price ${price(quote.ltp)} · change ${signed(quote.change)} (${signed(quote.changePct)}%) vs previous close ${price(quote.prevClose)}.`,
    `Open ${price(quote.open)} · high ${price(quote.high)} · low ${price(quote.low)} · volume ${quote.volume.toLocaleString('en-IN')}.`
  ];
}

export function answerStoclioAI(
  question: string,
  snapshot?: InsightSnapshot | null,
  scan?: Pick<ScanResult, 'tf' | 'at' | 'total' | 'scanned' | 'quoteAt' | 'quoteCoverage' | 'rows'> | null
): string {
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
  const sections: string[][] = [];
  if (asksSetup || !asksAnything) sections.push(setupSection(snapshot, analysis));
  if (asksTechnicals) sections.push(technicalSection(analysis));
  if (asksLevels) sections.push(levelsSection(analysis));
  if (asksStructure) sections.push(structureSection(analysis));
  if (asksContext) sections.push(contextSection(snapshot.ctx));
  if (asksFreshness) sections.push(freshnessSection(snapshot));
  if (asksDaily) sections.push(dailySection(snapshot));
  if (asksRisk) sections.push(riskSection(snapshot, analysis));
  if (asksWatch) sections.push(watchSection(snapshot, analysis));
  if (asksAdvice) sections.push(['I can explain Stoclio’s data and analytical levels, but cannot recommend whether you should buy or sell. Verify data freshness and apply your own risk limits.']);
  if (asksAnything && !asksAdvice) sections.push([
    'Decision support: this answer summarizes available Stoclio data, not certainty. Recheck candle/quote freshness, missing enrichment and price invalidation before acting.'
  ]);
  return [`${snapshot.symbol} · ${snapshot.tf.toUpperCase()}`, ...sections.flat()].join('\n');
}
