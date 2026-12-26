'use client';

import { useEffect, useState } from 'react';

export default function FooterClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const date = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(now);
  const time = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(now);

  return (
    <div className="footer-clock" role="timer" aria-label={`Indian Standard Time ${date}, ${time}`}>
      <span>{date}</span>
      <strong>{time} <small>IST</small></strong>
    </div>
  );
}
