'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { usePathname } from 'next/navigation';
import { isTimeframe, TIMEFRAMES } from '@/lib/types';
import { useTimeframe } from './TimeframeProvider';

type Message = { role: 'assistant' | 'user'; text: string };
const welcome: Message = {
  role: 'assistant',
  text: 'I can explain Stoclio’s analysis, score, levels, and data time. Enter an active F&O symbol or ask how Stoclio works.'
};
const suggestions = ['Explain setup', 'Why this score?', 'Show levels', 'How is scoring done?'];

export default function StoclioAI() {
  const pathname = usePathname();
  const [timeframe, setTimeframe] = useTimeframe();
  const [open, setOpen] = useState(false);
  const [symbol, setSymbol] = useState('');
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const feed = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const match = pathname.match(/^\/chart\/([^/]+)/);
    if (!match) return;
    try { setSymbol(decodeURIComponent(match[1]).toUpperCase()); } catch { setSymbol(''); }
  }, [pathname]);

  useEffect(() => { feed.current?.scrollTo({ top: feed.current.scrollHeight, behavior: 'smooth' }); }, [messages, busy]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const ask = async (text = question) => {
    const prompt = text.trim();
    if (!prompt || busy) return;
    setMessages(previous => [...previous, { role: 'user', text: prompt }]);
    setQuestion('');
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: prompt, symbol: symbol.trim().toUpperCase(), tf: timeframe })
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

  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); void ask(); };

  return (
    <div className="stoclio-ai-root">
      {open && (
        <section className="stoclio-ai-panel" role="dialog" aria-modal="false" aria-labelledby="stoclio-ai-title">
          <header className="stoclio-ai-header">
            <div className="stoclio-ai-mark" aria-hidden="true">✦</div>
            <div><h2 id="stoclio-ai-title">Stoclio AI</h2><p>In-house market insights</p></div>
            <button type="button" className="stoclio-ai-close" onClick={() => setOpen(false)} aria-label="Close Stoclio AI">×</button>
          </header>
          <div className="stoclio-ai-controls">
            <label>
              <span>Stock symbol</span>
              <input value={symbol} onChange={event => setSymbol(event.target.value.toUpperCase().replace(/[^A-Z0-9&\-]/g, '').slice(0, 20))} placeholder="e.g. RELIANCE" maxLength={20} />
            </label>
            <label>
              <span>Timeframe</span>
              <select value={timeframe} onChange={event => { if (isTimeframe(event.target.value)) setTimeframe(event.target.value); }}>
                {TIMEFRAMES.map(tf => <option key={tf} value={tf}>{tf.toUpperCase()}</option>)}
              </select>
            </label>
          </div>
          <div className="stoclio-ai-messages" ref={feed} aria-live="polite">
            {messages.map((message, index) => (
              <p key={`${index}-${message.role}`} className={`stoclio-ai-message ${message.role}`}>{message.text}</p>
            ))}
            {busy && <p className="stoclio-ai-message assistant" role="status">Reviewing Stoclio data…</p>}
          </div>
          <div className="stoclio-ai-suggestions">
            {suggestions.map(text => <button key={text} type="button" disabled={busy} onClick={() => void ask(text)}>{text}</button>)}
          </div>
          {error && <p className="stoclio-ai-error" role="alert">{error}</p>}
          <form className="stoclio-ai-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="stoclio-ai-question">Ask Stoclio AI</label>
            <input id="stoclio-ai-question" value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about this setup…" maxLength={500} disabled={busy} />
            <button type="submit" disabled={busy || !question.trim()} aria-label="Send question">↑</button>
          </form>
          <p className="stoclio-ai-disclaimer">Analysis only—not a recommendation. Uses Stoclio data; no external AI service.</p>
        </section>
      )}
      <button type="button" className={`stoclio-ai-launcher${open ? ' open' : ''}`} onClick={() => setOpen(value => !value)} aria-label={open ? 'Close Stoclio AI assistant' : 'Open Stoclio AI assistant'} aria-expanded={open}>
        {open ? <span aria-hidden="true">×</span> : <><span aria-hidden="true">✦</span><span className="stoclio-ai-launcher-label">Stoclio AI</span></>}
      </button>
    </div>
  );
}
