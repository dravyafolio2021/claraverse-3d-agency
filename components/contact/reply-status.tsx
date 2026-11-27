'use client';

import { useEffect, useState } from 'react';

/** Live studio status from Mumbai time: open Mon–Sat 10:00–19:00 IST. */
function status(d: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const h = Number(get('hour')), m = Number(get('minute')), day = get('weekday');
  const open = day !== 'Sun' && h >= 10 && h < 19;
  return { time: `${get('hour')}:${get('minute')}`, open, mins: h * 60 + m };
}

export function ReplyStatus({ variant = 'chip' }: { variant?: 'chip' | 'card' }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(t);
  }, []);
  const s = now ? status(now) : null;
  const label = !s ? 'Replies within one working day' : s.open ? 'Studio open · replies today' : 'Studio closed · replies next working day';

  if (variant === 'chip') {
    return (
      <span className="inline-flex min-h-[54px] items-center gap-2.5 rounded-chip border border-line bg-surface px-[18px] text-sm text-muted">
        <span className={`size-2 rounded-full ${s && !s.open ? 'bg-[#E0A63A] shadow-[0_0_0_4px_rgba(224,166,58,0.2)]' : 'bg-leaf shadow-[0_0_0_4px_rgba(128,191,36,0.2)]'}`} />
        {label}
      </span>
    );
  }
  return (
    <div className="flex flex-col gap-5 rounded-card border border-line bg-surface p-6">
      <div className="flex items-center justify-between">
        <b className="text-[15px]">Mumbai studio</b>
        <span className={`inline-flex items-center gap-1.5 rounded-chip px-2.5 py-1 text-[11px] font-bold ${s && !s.open ? 'bg-[#FBEFD9] text-[#8a5a12]' : 'bg-mint text-forest'}`}>
          <span className={`size-1.5 rounded-full ${s && !s.open ? 'bg-[#E0A63A]' : 'bg-leaf'}`} />
          {s ? (s.open ? 'Open now' : 'Closed now') : 'Mon–Sat'}
        </span>
      </div>
      <div className="flex items-end justify-between gap-4">
        <b className="font-display text-[44px] leading-none font-semibold tracking-[-0.06em] tabular-nums">{s ? s.time : '--:--'}</b>
        <span className="pb-1 text-right text-[13px] leading-snug text-muted">
          Mon–Sat, 10:00–19:00 IST
          <br />
          US and Europe calls on request
        </span>
      </div>
      {/* the working day, with now marked */}
      <div className="relative h-2 rounded-full bg-line" aria-hidden="true">
        <span className="absolute inset-y-0 rounded-full bg-lime" style={{ left: `${(10 / 24) * 100}%`, width: `${(9 / 24) * 100}%` }} />
        {s ? <span className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-ink" style={{ left: `${(s.mins / 1440) * 100}%` }} /> : null}
      </div>
    </div>
  );
}
