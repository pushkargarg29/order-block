'use client';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { usePathname } from 'next/navigation';
import { isTimeframe, TIMEFRAMES, type Timeframe } from '@/lib/types';
import { marketScanIntent } from '@/lib/stoclio-ai';
import Icon from './Icon';

type Message = { role: 'assistant' | 'user'; text: string };
type StockChoice = { symbol: string; name: string };
const welcome: Message = {
  role: 'assistant',
  text: 'Search an active NSE F&O stock for its setup and daily data, or ask for top gainers, losers, or ranked setups across the F&O market.'
};
const suggestions = ['Analyze setup', 'Why this score?', 'Key levels & plan', 'Risks & invalidation', 'OI & market context', 'What should I watch?'];

export default function StoclioAI() {
  const pathname = usePathname();
  const [timeframe, setTimeframe] = useState<Timeframe>('15m');
  const [open, setOpen] = useState(false);
  const [symbol, setSymbol] = useState('');
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [busy, setBusy] = useState(false);
  const [busyLabel, setBusyLabel] = useState('Reviewing Stoclio data…');
  const [error, setError] = useState('');
  const [universe, setUniverse] = useState<StockChoice[] | null>(null);
  const [symbolsLoading, setSymbolsLoading] = useState(false);
  const [symbolListError, setSymbolListError] = useState('');
  const [symbolFocused, setSymbolFocused] = useState(false);
  const feed = useRef<HTMLDivElement>(null);
  const symbolMatches = useMemo(() => {
    const query = symbol.trim().toUpperCase();
    if (!query || !universe) return [];
    const priority = (stock: StockChoice) => stock.symbol === query ? 0
      : stock.symbol.startsWith(query) ? 1
        : stock.symbol.includes(query) ? 2 : 3;
    return universe.filter(stock => stock.symbol.includes(query) || stock.name.toUpperCase().includes(query))
      .sort((a, b) => priority(a) - priority(b) || a.symbol.localeCompare(b.symbol)).slice(0, 6);
  }, [symbol, universe]);

  useEffect(() => {
    const match = pathname.match(/^\/chart\/([^/]+)/);
    if (!match) return;
    try { setSymbol(decodeURIComponent(match[1]).toUpperCase()); } catch { setSymbol(''); }
  }, [pathname]);

  useEffect(() => {
    if (!open || universe) return;
    let active = true;
    setSymbolsLoading(true);
    setSymbolListError('');
    fetch('/api/universe')
      .then(async response => {
        const result = await response.json();
        if (!response.ok) throw new Error(typeof result.error === 'string' ? result.error : 'Could not load active stocks.');
        if (!Array.isArray(result.symbols)) throw new Error('Stock list response was invalid.');
        return result.symbols.flatMap((stock: unknown) => {
          if (!stock || typeof stock !== 'object') return [];
          const item = stock as Record<string, unknown>;
          return typeof item.symbol === 'string' && typeof item.name === 'string'
            ? [{ symbol: item.symbol, name: item.name } satisfies StockChoice]
            : [];
        });
      })
      .then(stocks => { if (active) setUniverse(stocks); })
      .catch(cause => { if (active) setSymbolListError(cause instanceof Error ? cause.message : 'Stock suggestions are unavailable.'); })
      .finally(() => { if (active) setSymbolsLoading(false); });
    return () => { active = false; };
  }, [open, universe]);

  useEffect(() => { feed.current?.scrollTo({ top: feed.current.scrollHeight, behavior: 'smooth' }); }, [messages, busy]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const ask = async (text = question, selectedSymbol = symbol) => {
    const prompt = text.trim();
    if (!prompt || busy) return;
    const requestedSymbol = selectedSymbol.trim().toUpperCase();
    setMessages(previous => [...previous, { role: 'user', text: prompt }]);
    setQuestion('');
    setError('');
    const scanIntent = marketScanIntent(prompt);
    setBusyLabel(scanIntent?.kind === 'gainers' || scanIntent?.kind === 'losers'
      ? 'Checking latest NSE F&O quotes…'
      : scanIntent?.kind === 'setups' ? 'Scanning and ranking NSE F&O setups…' : 'Reviewing Stoclio data…');
    setBusy(true);
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: prompt, symbol: requestedSymbol, tf: timeframe })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(typeof result.error === 'string' ? result.error : 'Stoclio AI could not answer right now.');
      setMessages(previous => [...previous, { role: 'assistant', text: result.answer }]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Stoclio AI could not answer right now.');
    } finally {
      setBusy(false);
    }
  };

  const analyzeSymbol = (value = symbol) => {
    const query = value.trim().toUpperCase();
    const exact = universe?.find(stock => stock.symbol === query);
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

  const selectSuggestion = (stock: StockChoice) => analyzeSymbol(stock.symbol);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); void ask(); };

  return (
    <div className="stoclio-ai-root">
      {open && (
        <section className="stoclio-ai-panel" role="dialog" aria-modal="false" aria-labelledby="stoclio-ai-title">
          <header className="stoclio-ai-header">
            <div className="stoclio-ai-mark" aria-hidden="true">✦</div>
            <div><h2 id="stoclio-ai-title">Stoclio AI</h2><p>Evidence-grounded market insights</p></div>
            <button type="button" className="stoclio-ai-new" onClick={() => { setMessages([welcome]); setQuestion(''); setError(''); }} aria-label="Start a new conversation">New chat</button>
            <button type="button" className="stoclio-ai-close" onClick={() => setOpen(false)} aria-label="Close Stoclio AI">×</button>
          </header>
          <div className="stoclio-ai-controls">
            <label className="stoclio-ai-symbol-field">
              <span>Stock symbol</span>
              <div className="stoclio-ai-symbol-control">
                <input
                  value={symbol}
                  onFocus={() => setSymbolFocused(true)}
                  onBlur={() => window.setTimeout(() => setSymbolFocused(false), 120)}
                  onChange={event => { setSymbol(event.target.value.toUpperCase().replace(/[^A-Z0-9&\-\s]/g, '').slice(0, 40)); setSymbolFocused(true); }}
                  onKeyDown={event => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      if (symbolMatches.length) selectSuggestion(symbolMatches[0]);
                      else analyzeSymbol();
                    }
                    if (event.key === 'Escape') setSymbolFocused(false);
                  }}
                  placeholder="Search active F&O stock…"
                  maxLength={40}
                  autoComplete="off"
                  role="combobox"
                  aria-autocomplete="list"
                  aria-expanded={symbolFocused && !!symbol.trim()}
                  aria-controls="stoclio-ai-symbol-options"
                  aria-label="Search active NSE F&O stocks"
                  disabled={busy}
                />
                <button type="button" className="stoclio-ai-analyze" onClick={() => analyzeSymbol()} disabled={busy || !symbol.trim()}>Analyze</button>
              </div>
              {symbolFocused && !!symbol.trim() && (
                <ul className="stoclio-ai-symbol-options" id="stoclio-ai-symbol-options" role="listbox">
                  {symbolsLoading && <li className="stoclio-ai-symbol-empty" role="status">Loading active NSE F&O stocks…</li>}
                  {!symbolsLoading && symbolMatches.map(stock => (
                    <li key={stock.symbol} role="option" aria-selected={false}>
                      <button type="button" onPointerDown={event => event.preventDefault()} onClick={() => selectSuggestion(stock)}>
                        <b>{stock.symbol}</b><span>{stock.name}</span><small>F&O</small>
                      </button>
                    </li>
                  ))}
                  {!symbolsLoading && universe && !symbolMatches.length && <li className="stoclio-ai-symbol-empty">No active NSE F&O stock matches your search.</li>}
                  {!symbolsLoading && !universe && symbolListError && <li className="stoclio-ai-symbol-empty">{symbolListError}</li>}
                </ul>
              )}
            </label>
            <label>
              <span>Timeframe</span>
              <select value={timeframe} onChange={event => { if (isTimeframe(event.target.value)) setTimeframe(event.target.value); }}>
                {TIMEFRAMES.map(tf => <option key={tf} value={tf}>{tf.toUpperCase()}</option>)}
              </select>
            </label>
          </div>
          {symbolListError && !universe && <p className="stoclio-ai-symbol-hint" role="status">Could not load active F&amp;O stocks: {symbolListError}</p>}
          <div className="stoclio-ai-messages" ref={feed} aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${index}-${message.role}`} className={`stoclio-ai-message ${message.role}`}>
                <p>{message.text}</p>
                {message.role === 'assistant' && (
                  <button type="button" className="stoclio-ai-copy" onClick={() => void navigator.clipboard?.writeText(message.text)} aria-label="Copy response">Copy</button>
                )}
              </div>
            ))}
            {busy && <div className="stoclio-ai-message assistant" role="status"><p>{busyLabel}</p></div>}
          </div>
          <div className="stoclio-ai-suggestions">
            {suggestions.map(text => <button key={text} type="button" disabled={busy} onClick={() => void ask(text)}>{text}</button>)}
          </div>
          {error && <p className="stoclio-ai-error" role="alert">{error}</p>}
          <form className="stoclio-ai-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="stoclio-ai-question">Ask Stoclio AI</label>
            <input id="stoclio-ai-question" value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about this setup…" maxLength={500} disabled={busy} />
            <button type="submit" disabled={busy || !question.trim()} aria-label="Send question"><Icon name="send" size={17} /></button>
          </form>
          <p className="stoclio-ai-disclaimer">Specialized Stoclio analysis—not a general-purpose AI or trade recommendation. Uses available Stoclio data; no external AI service.</p>
        </section>
      )}
      <button type="button" className={`stoclio-ai-launcher${open ? ' open' : ''}`} onClick={() => setOpen(value => !value)} aria-label={open ? 'Close Stoclio AI assistant' : 'Open Stoclio AI assistant'} aria-expanded={open}>
        {open ? <span aria-hidden="true">×</span> : <><span aria-hidden="true">✦</span><span className="stoclio-ai-launcher-label">Stoclio AI</span></>}
      </button>
    </div>
  );
}
