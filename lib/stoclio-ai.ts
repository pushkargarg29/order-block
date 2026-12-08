import { TIMEFRAMES, type Analysis, type Candle, type Context, type Timeframe } from './types';
import { fmtIST } from './time';

type InsightAnalysis = Pick<Analysis, 'bias' | 'score' | 'pModel' | 'activeZone' | 'plan' | 'choppy'>;
type InsightContext = Pick<Context, 'adjustments' | 'flags'>;
export type InsightSnapshot = {
  symbol: string;
  tf: Timeframe;
  candles: Pick<Candle, 't'>[];
  analysis: InsightAnalysis | null;
  ctx: InsightContext | null;
  quote: { receivedAt: number } | null;
  model: { fitted: boolean };
};

const isQuestion = (question: string, terms: RegExp) => terms.test(question.toLowerCase());
const price = (value: number) => value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function answerStoclioAI(question: string, snapshot?: InsightSnapshot | null): string {
  if (!snapshot) {
    if (isQuestion(question, /\b(score|scores|scoring|rank|model|probability)\b/)) {
      return 'Stoclio ranks setups using market structure, directional bias, distance to the active order block, and available market context. A score is a ranking—not a guaranteed outcome. Model outputs are not calibrated probabilities unless clearly identified.';
    }
    if (isQuestion(question, /\b(timeframes?|intervals?|history|data)\b/)) {
      return `Stoclio supports ${TIMEFRAMES.map(tf => tf.toUpperCase()).join(', ')}. Available history varies by interval and instrument; chart and backtest views show the data actually retrieved.`;
    }
    return 'Ask about Stoclio scoring, or enter an active F&O symbol to review its current setup, levels, context, and data time.';
  }

  const { symbol, tf, candles, analysis, ctx } = snapshot;
  if (!candles.length) return `${symbol} · ${tf.toUpperCase()}: no candles are available to analyze right now. Try again after data refreshes.`;
  if (!analysis) return `${symbol} · ${tf.toUpperCase()}: candles are available, but there is not enough usable data to form an analysis.`;

  const lines = [`${symbol} · ${tf.toUpperCase()}`];
  const bias = analysis.choppy ? 'range-bound' : analysis.bias;
  lines.push(`Bias: ${bias} · score ${analysis.score}/100. The score ranks setups; it is not a guaranteed outcome.`);

  if (analysis.activeZone) {
    const zone = analysis.activeZone;
    lines.push(`Active ${zone.side === 'bull' ? 'demand' : 'supply'} order block: ${price(zone.bottom)}–${price(zone.top)}.`);
  } else {
    lines.push('No active order block is available on this timeframe.');
  }

  if (analysis.plan) {
    const plan = analysis.plan;
    const targets = plan.tps.map((target, i) => `TP${i + 1} ${price(target.price)}`).join(' · ');
    lines.push(`Plan levels: entry ${price(plan.entry)} · stop ${price(plan.sl)} · ${targets}. These are analytical levels, not an instruction to trade.`);
  } else {
    lines.push('No trade plan is available for this setup.');
  }

  if (isQuestion(question, /\b(why|score|reason|context|confirm|oi|open interest|trend)\b/) && ctx?.adjustments.length) {
    lines.push(`Context affecting the score: ${ctx.adjustments.map(item => `${item.label} (${item.delta >= 0 ? '+' : ''}${item.delta.toFixed(2)})`).join('; ')}.`);
  } else if (isQuestion(question, /\b(why|score|reason|context|confirm|oi|open interest|trend)\b/)) {
    lines.push('No additional score adjustments were reported for this snapshot.');
  }

  if (isQuestion(question, /\b(data|fresh|time|history|coverage)\b/)) {
    const latestCandle = candles[candles.length - 1].t;
    lines.push(`Latest candle: ${fmtIST(latestCandle, true)} IST${snapshot.quote ? ` · latest quote sample: ${fmtIST(snapshot.quote.receivedAt, true)} IST` : ' · no quote sample is available'}.`);
  }

  if (isQuestion(question, /\b(buy|sell|recommend|advice|should i|enter|trade now)\b/)) {
    lines.push('I can explain Stoclio’s data, but cannot recommend whether you should buy or sell. Verify freshness and consider your own risk limits.');
  }

  if (analysis.pModel != null) {
    lines.push(snapshot.model.fitted
      ? `Model estimate: ${(analysis.pModel * 100).toFixed(1)}% for reaching +1R before the stop; calibration is not guaranteed.`
      : 'The prior-model output is not a calibrated probability.');
  }
  if (ctx?.flags.ban) lines.push('Market flag: this symbol is under an F&O ban.');
  if (ctx?.flags.earnings) lines.push(`Results-calendar flag: ${ctx.flags.earnings}.`);
  return lines.join('\n');
}
