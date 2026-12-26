'use client';

import { useEffect, useState } from 'react';

type Service = { bucket: string; status: string; cooldownMs: number; lastSuccessAt: number | null; latencyMs: number | null; failures: number };
type Health = { configured: boolean; providerQuota: { remaining30m: number }; services: Service[]; at: number };

export default function PlatformHealth() {
  const [health, setHealth] = useState<Health | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const response = await fetch('/api/platform-health', { cache: 'no-store' });
        if (response.ok && active) setHealth(await response.json());
      } catch { /* Keep prior health snapshot. */ }
    };
    void load();
    const timer = window.setInterval(load, 30000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const latest = health?.services.reduce<number | null>((value, service) =>
    value == null ? service.lastSuccessAt : service.lastSuccessAt == null ? value : Math.max(value, service.lastSuccessAt), null);
  const overall = !health ? 'checking' : !health.configured ? 'not configured' : health.services.some(service => service.status === 'cooldown') ? 'cooldown' : 'available';
  const latestLabel = latest
    ? new Date(latest).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
    : 'No refresh';
  const averageLatency = health?.services.reduce<number[]>((values, service) =>
    service.latencyMs == null ? values : [...values, service.latencyMs], []) ?? [];
  const latency = averageLatency.length ? Math.round(averageLatency.reduce((sum, value) => sum + value, 0) / averageLatency.length) : null;

  return (
    <div className="platform-health">
      <button type="button" className={`platform-health-trigger ${overall}`} onClick={() => setOpen(value => !value)} aria-expanded={open} aria-haspopup="dialog">
        <span className="platform-health-trigger-dot" aria-hidden="true" />
        <span className="platform-health-trigger-copy"><small>Platform health</small><b>{overall}</b></span>
        <span className="platform-health-trigger-meta">{latency == null ? '—' : `${latency} ms`}<i>•</i>{latestLabel}</span>
      </button>
      {open && (
        <section className="platform-health-panel" role="dialog" aria-label="Platform health details">
          <header className="platform-health-panel-head">
            <div><span>System status</span><h3>Platform health</h3></div>
            <div className="platform-health-panel-actions">
              <span className={`platform-health-state ${overall}`}>{overall}</span>
              <button type="button" className="platform-health-close" onClick={() => setOpen(false)} aria-label="Close platform health">×</button>
            </div>
          </header>
          <div className="platform-health-summary">
            <div><small>Data access</small><b>{health?.configured ? 'Configured' : 'Not configured'}</b></div>
            <div><small>API latency</small><b>{latency == null ? 'Unavailable' : `${latency} ms avg`}</b></div>
            <div><small>30m quota</small><b>{health?.providerQuota.remaining30m ?? '—'} remaining</b></div>
            <div><small>Last refresh</small><b>{latestLabel} IST</b></div>
          </div>
          <div className="platform-health-services">
            <div className="platform-health-services-head"><span>Service</span><span>Status</span><span>Latency</span></div>
            {health?.services.map(service => (
              <div className="platform-health-service" key={service.bucket}>
                <b>{service.bucket}</b>
                <span className={`service-status ${service.status}`}>{service.status === 'cooldown' ? `${Math.ceil(service.cooldownMs / 1000)}s cooldown` : service.status}</span>
                <small>{service.latencyMs == null ? '—' : `${service.latencyMs} ms`}</small>
                {service.failures > 0 && <em>{service.failures} failed</em>}
              </div>
            ))}
            {!health && <p className="platform-health-loading">Loading platform status…</p>}
          </div>
          <p className="platform-health-note">Status reflects this server instance and may differ across deployments or regions. No exchange/provider name is displayed in this public view.</p>
        </section>
      )}
    </div>
  );
}
