'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { createGlobe, type GlobeHandle } from '@/lib/dot-globe-engine';

type Market = 'all' | 'us' | 'eu' | 'in';

const MARKETS: { id: Market; name: string; sub: string; icon: React.ReactNode }[] = [
  { id: 'all', name: 'All markets', sub: 'good things travel', icon: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.3 3 14.7 0 18M12 3c-3 3.3-3 14.7 0 18" /></> },
  { id: 'us', name: 'United States', sub: 'coast to coast', icon: <path d="M4 21V9l5-3v15M9 21V4l6 3v14M15 21v-8l5-2v10M3 21h18" /> },
  { id: 'eu', name: 'Europe', sub: 'across borders', icon: <path d="M12 3v3M5 21l2-10 5-5 5 5 2 10M9 21v-5a3 3 0 0 1 6 0v5M3 21h18" /> },
  { id: 'in', name: 'India', sub: 'big city energy', icon: <path d="M12 3c-2 2-4 4-4 7h8c0-3-2-5-4-7zM6 10h12v11H6zM10 21v-5a2 2 0 0 1 4 0v5M12 3V2" /> },
];

const NOTES: Record<Market, string> = {
  all: 'United States · Europe · India',
  us: 'New York · carts recovered, coast to coast',
  eu: 'Paris · catalogues live in French',
  in: 'Mumbai · UPI orders synced',
};

const PARTNERS = ['Shopify', 'ChatGPT', 'Claude'];

/** Hero: headline, calls to action, the dotted globe and the market selector that steers it. */
export function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const globe = useRef<GlobeHandle | null>(null);
  const [market, setMarket] = useState<Market>('all');

  useEffect(() => {
    if (!wrap.current) return;
    const g = createGlobe(wrap.current, { scale: 0.42, rate: 5 });
    globe.current = g;
    return () => {
      g.destroy();
      globe.current = null;
    };
  }, []);

  function pick(id: Market) {
    setMarket(id);
    const g = globe.current;
    if (!g) return;
    g.opt.filter = id === 'all' ? null : id;
    g.focus(id === 'all' ? 'world' : id, id === 'all' ? 2 : 1e9);
  }

  return (
    <section className="gutter relative mx-auto flex max-w-page flex-col items-center gap-[22px] pt-[clamp(44px,7vw,80px)] text-center">
      <p className="m-0 inline-flex items-center gap-2 rounded-chip border border-line bg-surface py-[7px] pr-3.5 pl-2 text-[13px] font-medium text-forest">
        <span className="rounded-chip bg-lime px-2 py-[3px] text-[11px] font-semibold text-ink">NEW</span>
        Agentic Shopify studio · IN · US · EU
      </p>
      <h1 className="m-0 max-w-[980px] font-display text-[clamp(42px,8.4vw,96px)] leading-none font-semibold tracking-[-0.06em] text-balance">
        Commerce,{' '}
        <span className="relative inline-block whitespace-nowrap">
          <span aria-hidden="true" className="absolute right-[-0.08em] bottom-[0.06em] left-[-0.08em] h-[0.42em] -rotate-[1.5deg] rounded-[0.12em] bg-lime" />
          <span className="relative">built</span>
        </span>{' '}
        to work.
      </h1>
      <p className="m-0 mt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[clamp(17px,1.8vw,20px)] font-semibold tracking-[-0.03em]" aria-label="Built for Shopify, ChatGPT and Claude">
        {PARTNERS.map((p, i) => (
          <span key={p} className="inline-flex items-center gap-5">
            {i > 0 ? <span aria-hidden="true" className="h-5 w-px bg-line-strong" /> : null}
            {p}
          </span>
        ))}
      </p>
      <p className="m-0 font-display text-[clamp(17px,2.4vw,22px)] font-medium tracking-[-0.04em]">the intelligence behind your commerce.</p>
      <div className="flex flex-wrap justify-center gap-2.5">
        <Link href="#start" className="rounded-chip bg-lime px-6 py-[15px] text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-[#bff24f]">
          Tell us about your project
        </Link>
        <Link href="#work" className="rounded-chip border border-line bg-surface px-6 py-[15px] text-[15px] font-semibold text-ink no-underline transition-colors hover:border-ink">
          See our work
        </Link>
      </div>

      <div className="relative mt-[18px] aspect-square w-full max-w-[600px]" data-speed="0.12">
        <div ref={wrap} className="absolute inset-[-4%] cursor-grab touch-pan-y" role="img" aria-label="Globe showing client stores and live orders across the United States, Europe and India">
          <canvas className="block h-full w-full" />
        </div>
      </div>

      <div id="markets" className="mt-7 flex w-full flex-col items-center gap-5" data-reveal>
        <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">OUR CORE MARKETS</p>
        <div role="tablist" aria-label="Markets" className="grid w-full max-w-[420px] grid-cols-2 gap-2.5 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-3">
          {MARKETS.map((m) => {
            const on = market === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => pick(m.id)}
                className={`flex min-h-[68px] min-w-0 cursor-pointer items-center gap-2.5 rounded-tile border-[1.5px] py-3 pr-3 pl-3 sm:gap-3 sm:pr-[22px] sm:pl-3.5 text-left text-ink transition-all duration-200 ${on ? 'border-ink bg-lime' : 'border-line bg-surface hover:border-line-strong'}`}
              >
                <span className="flex size-9 shrink-0 sm:size-10 items-center justify-center rounded-[12px] bg-mint">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#244A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {m.icon}
                  </svg>
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-display text-[13.5px] sm:text-[15px] font-semibold tracking-[-0.04em]">{m.name}</span>
                  <span className="text-[12px] text-muted">{m.sub}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="m-0 min-h-[22px] text-sm text-muted" aria-live="polite">
          {NOTES[market]}
        </p>
      </div>
    </section>
  );
}
