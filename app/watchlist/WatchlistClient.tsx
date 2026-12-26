'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import type { ScanRow } from '@/lib/types';
import { addWatchlistSymbol, MAX_WATCHLIST_SIZE, normalizeWatchlist, removeWatchlistSymbol } from '@/lib/watchlist';
import { useTimeframe } from '@/components/TimeframeProvider';
import { useLiveQuotes, useScan } from '@/components/useScan';
import { useMarketFeedStatus } from '@/components/marketFeedStore';
import TfSwitch from '@/components/TfSwitch';
import { f2, pct } from '@/components/fmt';
import { fmtIST } from '@/lib/time';
import Icon from '@/components/Icon';

type InstrumentOption = { symbol: string; name: string };
type SortMode = 'score' | 'change' | 'symbol';
const STORAGE_KEY = 'stoclio:watchlist:v1';

export default function WatchlistClient() {
  const [timeframe, setTimeframe] = useTimeframe();
  const { data: scan, error, loading } = useScan(timeframe);
  const feedStatus = useMarketFeedStatus();
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [universe, setUniverse] = useState<InstrumentOption[]>([]);
  const [universeError, setUniverseError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortMode>('score');
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!universe.length) return;
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      setWatchlist(normalizeWatchlist(saved, new Set(universe.map(item => item.symbol))));
    } catch {
      setWatchlist([]);
    } finally {
      setReady(true);
    }
  }, [universe]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
    } catch {
      setMessage('Watchlist changes could not be saved in this browser.');
    }
  }, [ready, watchlist]);

  useEffect(() => {
    let active = true;
    fetch('/api/universe')
      .then(async response => {
        const body = await response.json() as { symbols?: InstrumentOption[]; error?: string };
        if (!response.ok) throw new Error(body.error || 'Could not load active F&O symbols.');
        if (!Array.isArray(body.symbols)) throw new Error('The active F&O symbol list was invalid.');
        if (active) setUniverse(body.symbols);
      })
      .catch(cause => {
        if (active) setUniverseError(cause instanceof Error ? cause.message : 'Could not load active F&O symbols.');
      });
    return () => { active = false; };
  }, []);

  const allowedSymbols = useMemo(() => new Set(universe.map(item => item.symbol)), [universe]);
  const live = useLiveQuotes(watchlist);
  const rows = useMemo(() => {
    const bySymbol = new Map((scan?.rows ?? []).map(row => [row.symbol, row]));
    const items = watchlist.map(symbol => ({ symbol, row: bySymbol.get(symbol), quote: live[symbol] }));
    return items.sort((a, b) => {
      if (sort === 'symbol') return a.symbol.localeCompare(b.symbol);
      if (sort === 'change') return (b.quote?.changePct ?? b.row?.changePct ?? -Infinity) - (a.quote?.changePct ?? a.row?.changePct ?? -Infinity);
      return (b.row?.rank ?? -Infinity) - (a.row?.rank ?? -Infinity);
    });
  }, [live, scan, sort, watchlist]);

  const matches = useMemo(() => {
    const search = query.trim().toUpperCase();
    if (!search) return [];
    return universe.filter(item => !watchlist.includes(item.symbol)
      && (item.symbol.includes(search) || item.name.toUpperCase().includes(search))).slice(0, 6);
  }, [query, universe, watchlist]);

  const add = (symbol: string) => {
    const next = addWatchlistSymbol(watchlist, symbol, allowedSymbols);
    if (next === watchlist) {
      setMessage(watchlist.length >= MAX_WATCHLIST_SIZE ? `A watchlist can contain up to ${MAX_WATCHLIST_SIZE} symbols.` : 'That symbol is not available in the active F&O universe.');
      return;
    }
    setWatchlist(next);
    setQuery('');
    setMessage(`${symbol} added to your watchlist.`);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (matches[0]) add(matches[0].symbol);
    else if (!query.trim()) setMessage('Enter a symbol or company name to search.');
    else if (universe.length) setMessage('No active F&O symbol matched that search.');
  };

  const activeRows = rows.filter(item => item.row);
  const bullish = activeRows.filter(item => item.row?.bias === 'bullish').length;
  const bearish = activeRows.filter(item => item.row?.bias === 'bearish').length;
  const nearZone = activeRows.filter(item => item.row?.zone && item.row.zone.distATR <= 0.5).length;

  return (
    <div className="container">
      <header className="page-head watchlist-head">
        <div>
          <span className="watchlist-kicker">YOUR MARKET DESK</span>
          <h1><span className="grad">Watchlist</span></h1>
          <p className="muted">Timestamped/available prices and timeframe-specific setups for the NSE F&amp;O stocks you follow. Saved only in this browser.</p>
        </div>
        <div className="toolbar">
          <span className={`watchlist-feed-status ${feedStatus === 'connected' ? 'live' : ''}`}>
            <i />{feedStatus === 'connected' ? 'Live feed connected' : feedStatus === 'connecting' ? 'Connecting to live feed' : feedStatus === 'reconnecting' ? 'Live feed reconnecting' : 'REST quotes / off-hours'}
          </span>
          <TfSwitch value={timeframe} onChange={setTimeframe} />
        </div>
      </header>

      <form className="watchlist-search" onSubmit={submit} role="search">
        <label className="sr-only" htmlFor="watchlist-symbol">Add an active NSE F&amp;O stock</label>
        <input
          id="watchlist-symbol"
          className="input"
          type="search"
          autoComplete="off"
          placeholder="Add a symbol or company name…"
          value={query}
          onChange={event => { setQuery(event.target.value); setMessage(null); }}
          aria-expanded={matches.length > 0}
          aria-controls="watchlist-matches"
        />
        <button className="btn btn-primary" type="submit" disabled={!matches.length}>
          Add to watchlist
        </button>
        {matches.length > 0 && (
          <ul id="watchlist-matches" className="watchlist-matches" role="listbox" aria-label="Matching active F&O stocks">
            {matches.map(item => (
              <li key={item.symbol} role="option" aria-selected="false">
                <button type="button" onClick={() => add(item.symbol)}>
                  <b>{item.symbol}</b><span>{item.name}</span><i>+</i>
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>

      {(message || universeError || error) && (
        <div className={`notice ${universeError || error ? 'err' : ''}`} role={universeError || error ? 'alert' : 'status'}>
          {universeError || error || message}
        </div>
      )}

      <section className="watchlist-summary" aria-label="Watchlist summary">
        <div className="card watchlist-metric"><small>TRACKING</small><b>{watchlist.length}<span> / {MAX_WATCHLIST_SIZE}</span></b><p>Saved in this browser</p></div>
        <div className="card watchlist-metric"><small>BULLISH SETUPS</small><b className="bull">{bullish}</b><p>{timeframe.toUpperCase()} scan</p></div>
        <div className="card watchlist-metric"><small>BEARISH SETUPS</small><b className="bear">{bearish}</b><p>{timeframe.toUpperCase()} scan</p></div>
        <div className="card watchlist-metric"><small>NEAR ORDER BLOCK</small><b>{nearZone}</b><p>Within 0.5 ATR</p></div>
      </section>

      <div className="watchlist-list-head">
        <div>
          <h2>Tracked securities</h2>
          <p className="dim">{scan ? `${timeframe.toUpperCase()} scan · ${fmtIST(scan.at, true)} IST` : loading ? 'Loading the current market scan…' : 'Waiting for the market scan.'}</p>
        </div>
        <label className="watchlist-sort">Sort by
          <select className="input" value={sort} onChange={event => setSort(event.target.value as SortMode)}>
            <option value="score">Signal rank</option>
            <option value="change">Price change</option>
            <option value="symbol">Symbol</option>
          </select>
        </label>
      </div>

      {!ready || !universe.length ? (
        <div className="card watchlist-empty">{universeError ? 'The symbol directory is unavailable.' : 'Loading your watchlist…'}</div>
      ) : !watchlist.length ? (
        <div className="card watchlist-empty">
          <span className="watchlist-empty-icon">＋</span>
          <h3>Build your personal market desk</h3>
          <p>Search an active F&amp;O symbol above to see its live price, bias, order-block distance and trade levels together.</p>
        </div>
      ) : (
        <section className="watchlist-grid" aria-label="Tracked NSE F&O stocks">
          {rows.map(({ symbol, row, quote }) => (
            <WatchCard
              key={symbol}
              symbol={symbol}
              row={row}
              price={quote?.ltp ?? row?.ltp}
              change={quote?.changePct ?? row?.changePct ?? null}
              live={!!quote}
              timeframe={timeframe}
              onRemove={() => setWatchlist(current => removeWatchlistSymbol(current, symbol))}
            />
          ))}
        </section>
      )}
      <p className="watchlist-footnote">Live quote availability depends on the market session and data feed. Setup metrics refresh with the selected timeframe scan; prices alone do not confirm a trade entry.</p>
    </div>
  );
}

function WatchCard({ symbol, row, price, change, live, timeframe, onRemove }: {
  symbol: string;
  row?: ScanRow;
  price?: number;
  change: number | null;
  live: boolean;
  timeframe: string;
  onRemove: () => void;
}) {
  const bias = row?.bias ?? 'neutral';
  return (
    <article className="card watch-card">
      <div className="watch-card-head">
        <div>
          <Link className="watch-symbol" href={`/chart/${encodeURIComponent(symbol)}?tf=${timeframe}`}>{symbol}</Link>
          <span className={`pill pill-sm ${bias === 'bullish' ? 'bullp' : bias === 'bearish' ? 'bearp' : 'neutp'}`}>{row?.choppy ? 'Range-bound' : row?.bias ?? 'Awaiting scan'}</span>
        </div>
        <button type="button" className="watch-remove" onClick={onRemove} aria-label={`Remove ${symbol} from watchlist`} title={`Remove ${symbol}`}>×</button>
      </div>
      <div className="watch-price-row">
        <b className="watch-price mono">{price == null ? '—' : f2(price)}</b>
        <span className={`mono ${(change ?? 0) >= 0 ? 'bull' : 'bear'}`}>{pct(change)}</span>
        {live && <span className="watch-live-tag"><i />LIVE</span>}
      </div>
      <div className="watch-signal">
        <span>Signal rank</span><b>{row ? `#${row.rank} · ${row.score}/100` : 'Not in current scan'}</b>
      </div>
      <div className="watch-levels">
        <div><small>ORDER BLOCK</small><b className="mono">{row?.zone ? `${f2(row.zone.bottom)}–${f2(row.zone.top)}` : '—'}</b></div>
        <div><small>DISTANCE</small><b className="mono">{row?.zone ? `${row.zone.distATR.toFixed(2)} ATR` : '—'}</b></div>
      </div>
      {row?.plan && (
        <div className="watch-plan">
          <span>Entry <b className="mono">{f2(row.plan.entry)}</b></span>
          <span>Stop <b className="mono bear">{f2(row.plan.sl)}</b></span>
          <span>TP1 <b className="mono bull">{f2(row.plan.tps[0]?.price)}</b></span>
        </div>
      )}
      <div className="watch-context">
        <span>OI <b>{row?.ctx.oi?.buildup ?? '—'}</b></span>
        <span>HTF <b>{row?.ctx.htf ? row.ctx.htf.align > 0.2 ? <>Aligned <Icon name="trend-up" size={13} /></> : row.ctx.htf.align < -0.2 ? <>Aligned <Icon name="trend-down" size={13} /></> : 'Mixed' : '—'}</b></span>
      </div>
      <Link className="watch-chart-link" href={`/chart/${encodeURIComponent(symbol)}?tf=${timeframe}`}>Open full analysis <Icon name="arrow-up-right" size={16} /></Link>
    </article>
  );
}
