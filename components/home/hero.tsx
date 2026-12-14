'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { createGlobe, type GlobeHandle } from '@/lib/dot-globe-engine';
import { LAND_POINTS } from '@/lib/land-points';

type Market = 'all' | 'us' | 'eu' | 'in';

const MARKETS: { id: Market; name: string; sub: string; icon: React.ReactNode }[] = [
  { id: 'all', name: 'All markets', sub: 'good things travel', icon: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.3 3 14.7 0 18M12 3c-3 3.3-3 14.7 0 18" /></> },
  { id: 'us', name: 'United States', sub: 'coast to coast', icon: <path d="M4 21V9l5-3v15M9 21V4l6 3v14M15 21v-8l5-2v10M3 21h18" /> },
  { id: 'eu', name: 'Europe', sub: 'across borders', icon: <path d="M12 3v3M5 21l2-10 5-5 5 5 2 10M9 21v-5a3 3 0 0 1 6 0v5M3 21h18" /> },
  { id: 'in', name: 'India', sub: 'big city energy', icon: <path d="M12 3c-2 2-4 4-4 7h8c0-3-2-5-4-7zM6 10h12v11H6zM10 21v-5a2 2 0 0 1 4 0v5M12 3V2" /> },
];

const NOTES: Record<Market, string> = {
  all: 'United States · Europe · India',
  us: 'United States · Shopify design, development and growth',
  eu: 'Europe · storefronts for cross-border commerce',
  in: 'India · Shopify stores for ambitious D2C brands',
};

// The same landmask and initial projection as the canvas engine. Rendered in static HTML
// so a slow/missing client bundle, unsupported canvas or reduced-motion user never sees a blank hero.
const globeDots = (() => {
  const buckets = ['', '', '', ''];
  const d = Math.PI / 180, yaw = 2 * d, pitch = 28 * d, radius = 252;
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  for (let i = 0; i < LAND_POINTS.length; i += 2) {
    const lat = LAND_POINTS[i] / 10 * d, lon = LAND_POINTS[i + 1] / 10 * d;
    const x = Math.cos(lat) * Math.sin(lon), y = Math.sin(lat), z = Math.cos(lat) * Math.cos(lon);
    const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
    if (z2 <= .02) continue;
    const bucket = z2 > .75 ? 3 : z2 > .5 ? 2 : z2 > .25 ? 1 : 0;
    buckets[bucket] += 'M' + (300 + x1 * radius).toFixed(1) + ' ' + (300 - y2 * radius).toFixed(1) + 'h.01';
  }
  return buckets;
})();
function GlobeFallback() {
  return (
    <svg viewBox="0 0 600 600" aria-hidden="true" focusable="false" style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none'}}>
      <defs><radialGradient id="hero-earth-light" cx="33%" cy="30%" r="75%"><stop offset="0" stopColor="#FFFFFF"/><stop offset=".62" stopColor="#F0F5E8"/><stop offset="1" stopColor="#D9E4CB"/></radialGradient></defs>
      <circle cx="300" cy="300" r="267.12" fill="none" stroke="#80BF24" strokeOpacity=".18" strokeWidth="5"/>
      <circle cx="300" cy="300" r="252" fill="url(#hero-earth-light)" stroke="#244A1A" strokeOpacity=".16"/>
      {globeDots.map((points,i)=><path key={i} d={points} fill="none" stroke="#244A1A" strokeOpacity={[.28,.5,.75,.95][i]} strokeWidth={[2.1,2.6,3.1,3.5][i]} strokeLinecap="round"/>)}
    </svg>
  );
}

/** Hero: headline, calls to action, the dotted globe and the market selector that steers it. */
export function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const globe = useRef<GlobeHandle | null>(null);
  const [market, setMarket] = useState<Market>('all');

  useEffect(() => {
    if (!wrap.current) return;
    try {
      const g = createGlobe(wrap.current, { scale: 0.42, rate: 5 });
      globe.current = g;
      return () => {
        g.destroy();
        globe.current = null;
      };
    } catch (error) {
      // The server-rendered globe remains visible even if the browser cannot start Canvas2D.
      console.warn('Interactive globe unavailable; showing static globe.', error);
    }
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
      <h1 className="m-0 max-w-[980px] font-display text-[clamp(34px,8.4vw,96px)] leading-none font-semibold tracking-[-0.06em] text-balance">
        Commerce,{' '}
        <span className="relative inline-block whitespace-nowrap">
          <span aria-hidden="true" className="absolute right-[-0.08em] bottom-[0.06em] left-[-0.08em] h-[0.42em] -rotate-[1.5deg] rounded-[0.12em] bg-lime" />
          <span className="relative">built</span>
        </span>{' '}
        to work.
      </h1>
      <div className="mt-1 flex flex-wrap items-center justify-center gap-x-[22px] gap-y-3" aria-label="Built for Shopify, ChatGPT and Claude">
        <span className="inline-flex items-center gap-2 text-[20px] font-bold italic tracking-[-0.04em] sm:text-[22px]">
          <svg width="24" height="26" viewBox="0 0 24 26" aria-hidden="true"><path d="M5 7h14l1.5 15.5a1.5 1.5 0 0 1-1.5 1.6H5a1.5 1.5 0 0 1-1.5-1.6z" fill="#80BF24"/><path d="M8 9V6.5a4 4 0 0 1 8 0V9" fill="none" stroke="#244A1A" strokeWidth="1.8" strokeLinecap="round"/><text x="12" y="20" textAnchor="middle" fontFamily="Inter,Arial,sans-serif" fontWeight="700" fontSize="11" fill="#F7F8F4">S</text></svg>
          shopify
        </span>
        <span aria-hidden="true" className="hidden h-7 w-px bg-line-strong sm:block"/>
        <span className="inline-flex items-center gap-2 text-[18px] font-medium tracking-[-0.02em] sm:text-[19px]">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#071009" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M12 2.5l7.5 4.3v8.6L12 19.7l-7.5-4.3V6.8z"/><path d="M12 7.5l3.8 2.2v4.4L12 16.3l-3.8-2.2V9.7z"/><path d="M12 2.5v5M19.5 6.8l-3.7 2.9M19.5 15.4l-3.7-1.3M12 21.5v-5M4.5 15.4l3.7-1.3M4.5 6.8l3.7 2.9"/></svg>
          ChatGPT
        </span>
        <span className="inline-flex items-center gap-2 text-[20px] font-medium tracking-[-0.02em] sm:text-[22px]" style={{fontFamily:"Georgia, 'Times New Roman', serif"}}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="#D97757" strokeWidth="2.4" strokeLinecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/></svg>
          Claude
        </span>
      </div>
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
        <div ref={wrap} className="absolute inset-[-4%] cursor-grab touch-pan-y" role="img" aria-label="Interactive illustration of our core markets: United States, Europe and India">
          <GlobeFallback />
          <canvas className="relative block h-full w-full" style={{position:'absolute',inset:0,width:'100%',height:'100%'}} />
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
