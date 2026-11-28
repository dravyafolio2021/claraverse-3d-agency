'use client';

import { useState } from 'react';
import { Eyebrow, Scene, useScene, type V } from '@/components/about/about-experience';
import { ArrowIcon } from '@/components/brand';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { serviceHref } from '@/lib/site-data';
import { cn } from '@/lib/utils';
import { Audit, Check, Packages, Questions, type Pkg } from './industry-kit';
import './industry-exp.css';

const IMG = (n: string) => `/industries/fashion/${n}.webp`;
const RUST = '#B4532A';

/* ---------- 1. Hero: the lookbook opens, then you can shop it ---------- */

const SPOTS = [
  { k: 'kurta', name: 'Handloom linen kurta', price: '₹3,290', x: '66%', y: '40%', side: 'left' as const, a: 0.56 },
  { k: 'dupatta', name: 'Sheer cotton dupatta', price: '₹1,590', x: '74%', y: '52%', side: 'right' as const, a: 0.64 },
  { k: 'juttis', name: 'Tan leather juttis', price: '₹1,600', x: '69%', y: '95%', side: 'left' as const, a: 0.72 },
];

function Hero() {
  const s = useScene(3);
  return (
    <Scene scene={s} screens={2.6} label="Fashion and apparel" className="bg-paper">
      <div className="fx-hero absolute inset-0">
        <div className="fx-copy relative z-[2] mx-auto flex h-full max-w-page flex-col justify-start gap-5 px-4 pt-[104px] lg:justify-center lg:pt-[60px]">
          <Eyebrow>INDUSTRIES · FASHION & APPAREL</Eyebrow>
          <h1 className="m-0 max-w-[600px] font-display text-[clamp(36px,5.2vw,76px)] lg:max-w-[min(600px,48vw)] leading-[0.98] font-semibold tracking-[-0.065em] text-balance">
            Collections that sell out, <span style={{ color: RUST }}>not sit out.</span>
          </h1>
          <p className="m-0 max-w-[min(460px,46vw)] text-[clamp(15px,1.4vw,18px)] leading-relaxed text-muted max-lg:max-w-[460px]">Shopify stores for fashion and ethnic wear labels, built for drops, sizes and complete looks. Scroll to step into the lookbook.</p>
          <div className="flex flex-wrap gap-2" aria-hidden="true">
            {['Drops & waitlists', 'Size & fit', 'Shop the look', 'COD & exchanges'].map((t) => (
              <span key={t} className="rounded-chip border border-line bg-surface px-3 py-1.5 text-[12.5px] font-semibold text-forest">{t}</span>
            ))}
          </div>
        </div>
        <div className="fx-frame absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG('look')} alt="" width={1600} height={1067} fetchPriority="high" className="fx-look absolute inset-0 h-full w-full object-cover" />
          <span className="fx-shade absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(20,10,4,.6))]" />
          <div className="fx-spots absolute">
            {SPOTS.map((p) => (
              <span key={p.k} className="fx-spot absolute" style={{ left: p.x, top: p.y, '--a': p.a } as V}>
                <span className="relative flex size-5 items-center justify-center rounded-full bg-paper shadow-[0_0_0_6px_rgba(247,248,244,.35)]">
                  <span className="size-2 rounded-full" style={{ background: RUST }} />
                </span>
                <span className={cn('absolute top-1/2 hidden -translate-y-1/2 flex-col whitespace-nowrap rounded-[12px] bg-surface/95 px-3 py-2 text-ink shadow-[0_14px_40px_rgba(0,0,0,.25)] sm:flex', p.side === 'left' ? 'right-8' : 'left-8')}>
                  <span className="text-[11px] font-semibold text-muted">{p.name}</span>
                  <b className="text-[13px]">{p.price}</b>
                </span>
              </span>
            ))}
          </div>
          <div className="fx-bar absolute inset-x-0 bottom-[4svh] mx-auto flex w-[min(520px,calc(100%-32px))] lg:right-auto lg:left-[max(16px,calc((100vw-1200px)/2+16px))] lg:mx-0 items-center gap-3 rounded-[20px] bg-surface/95 p-2.5 pl-4 text-ink shadow-[0_20px_60px_rgba(0,0,0,.3)] backdrop-blur">
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[11px] font-bold tracking-[0.1em] uppercase" style={{ color: RUST }}>Shop the look</span>
              <b className="truncate text-[14px]">The Courtyard set · 3 pieces · ₹6,480</b>
            </span>
            <span className="rounded-chip bg-ink px-4 py-2.5 text-[13px] font-bold text-lime">Add the look</span>
          </div>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 2. Drop day ---------- */

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const DROP = [
  { t: 'Mon', title: 'Teaser reel goes out', note: 'Creators post the first look', pos: 'xl:left-0 xl:top-[8%]' },
  { t: 'Wed', title: 'Waitlist opens', note: 'Early access for the list', pos: 'xl:right-0 xl:top-[14%]' },
  { t: 'Fri 7:00 pm', title: 'The drop goes live', note: 'Store stays fast under load', pos: 'xl:left-[2%] xl:top-[50%]' },
  { t: 'Fri 7:40 pm', title: 'M and L sell out', note: '“Notify me” replaces the button', pos: 'xl:right-[2%] xl:top-[52%]' },
  { t: 'Sat', title: 'L is back in stock', note: 'Waitlist gets it first', pos: 'xl:left-[8%] xl:bottom-[4%]' },
];

function DropPhone({ step }: { step: number }) {
  const live = step >= 2;
  const soldOut = (z: string) => step === 3 && (z === 'M' || z === 'L') ? true : step >= 4 && z === 'M';
  return (
    <div className="relative mx-auto flex h-full max-h-[540px] w-auto flex-col overflow-hidden rounded-[34px] border-[7px] border-ink bg-surface shadow-[0_40px_90px_rgba(7,16,9,.25)]" style={{ aspectRatio: '9 / 18.5' }}>
      <div className="relative min-h-0 flex-1">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG('drop')} alt="" width={900} height={900} className="absolute inset-0 h-full w-full object-cover" />
        <span className={cn('absolute top-3 left-3 rounded-chip px-2.5 py-1 text-[11px] font-bold transition-colors duration-500', live ? 'bg-lime text-ink' : 'bg-ink text-paper')}>{live ? 'LIVE NOW' : step === 1 ? 'EARLY ACCESS' : 'DROPS FRIDAY'}</span>
        <div className={cn('absolute inset-x-3 top-12 flex items-center gap-2.5 rounded-[14px] bg-surface/95 p-2.5 text-ink shadow-lg transition-[opacity,translate] duration-500', step >= 4 ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0')}>
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-[#25D366] text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z" /></svg>
          </span>
          <span className="text-[11.5px] leading-snug"><b>Your size L is back.</b> Reserved for the waitlist till Sunday.</span>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 p-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <b className="text-[14px] leading-tight">Indigo block-print kurta</b>
          <span className="text-[13px] font-semibold">₹2,890</span>
        </div>
        {live ? (
          <div className="flex gap-1.5">
            {SIZES.map((z) => (
              <span key={z} className={cn('flex h-8 flex-1 items-center justify-center rounded-[9px] border text-[12px] font-bold transition-colors duration-500', soldOut(z) ? 'border-line text-sage line-through' : z === 'S' ? 'border-ink bg-ink text-paper' : 'border-line-strong')}>{z}</span>
            ))}
          </div>
        ) : (
          <div className="flex h-8 items-center justify-between rounded-[9px] bg-paper px-3 text-[12px] font-semibold tabular-nums">
            <span>{step === 1 ? 'Opens for you in' : 'Drops in'}</span>
            <span>{step === 1 ? '00 : 28 : 14' : '2d : 14h : 22m'}</span>
          </div>
        )}
        <span className={cn('flex h-10 items-center justify-center rounded-[11px] text-[13px] font-bold transition-colors duration-500', step === 3 ? 'bg-paper text-ink' : 'bg-lime text-ink')}>
          {step === 0 ? 'Join the waitlist · 1,240 in' : step === 1 ? 'Shop before everyone' : step === 3 ? 'Notify me for M or L' : 'Add to bag'}
        </span>
      </div>
    </div>
  );
}

function DropDay() {
  const s = useScene(DROP.length);
  return (
    <Scene scene={s} screens={3.6} label="Drop day" className="bg-[#F4EEE6] text-ink">
      <div className="mx-auto grid h-full max-w-page content-start gap-5 px-4 pt-[84px] pb-6 sm:content-center lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12">
        <div className="flex flex-col gap-3 lg:gap-5">
          <Eyebrow>01 · DROP DAY</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(24px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Drop day, <span style={{ color: RUST }}>without the crash.</span>
          </h2>
          <p className="m-0 hidden max-w-[400px] text-[15px] leading-relaxed text-muted sm:block">Teasers, waitlists, early access and restock alerts, on a store that stays fast when everyone shows up at once.</p>
          <div className="flex items-center gap-2.5 xl:hidden" aria-live="polite">
            <span className="rounded-chip bg-ink px-2.5 py-1 text-[11px] font-bold text-lime">{DROP[s.step].t}</span>
            <b className="text-[14px]">{DROP[s.step].title}</b>
          </div>
          <div className="mt-2 hidden gap-1.5 lg:flex" aria-hidden="true">
            {DROP.map((d, i) => <span key={d.t} className={cn('h-1 flex-1 rounded-full transition-colors duration-500', i <= s.step ? 'bg-ink' : 'bg-ink/10')} />)}
          </div>
        </div>
        <div className="relative h-[min(64svh,540px)] lg:h-[min(72svh,600px)]">
          <div className="absolute inset-0 flex justify-center">
            <DropPhone step={s.step} />
          </div>
          {DROP.map((d, i) => (
            <div key={d.t} className={cn('absolute hidden w-[184px] flex-col gap-1 rounded-[16px] border border-line bg-surface p-3 shadow-[0_18px_44px_rgba(7,16,9,.1)] transition-[opacity,translate,scale] duration-500 xl:flex', d.pos, i <= s.step ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-3 scale-95 opacity-0', i < s.step && 'opacity-60')}>
              <span className="self-start rounded-chip px-2 py-0.5 text-[10.5px] font-bold text-paper" style={{ background: i === s.step ? RUST : '#071009' }}>{d.t}</span>
              <b className="text-[13.5px] leading-snug">{d.title}</b>
              <span className="text-[12px] leading-snug text-muted">{d.note}</span>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 3. Fit finder ---------- */

const HEIGHTS = ['Under 5′3″', '5′3″–5′6″', '5′7″–5′10″', 'Over 5′10″'];
const USUAL = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const FITS = ['Snug', 'Regular', 'Relaxed'];
const CHEST = [36, 38, 40, 42, 44, 46];
const LENGTH = [42, 44, 45, 46];

function FitFinder() {
  const [h, setH] = useState(1);
  const [u, setU] = useState(2);
  const [f, setF] = useState(1);
  const rec = Math.max(0, Math.min(USUAL.length - 1, u + (f === 0 ? -1 : f === 2 ? 1 : 0)));
  const tall = h === 3;
  return (
    <section aria-label="Size and fit finder" className="gutter mx-auto max-w-page py-[clamp(88px,11vw,144px)]">
      <div className="grid overflow-hidden rounded-panel border border-line bg-surface lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="relative min-h-[260px] lg:min-h-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG('tape')} alt="A tailor's measuring tape on folded fabric" width={900} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute right-3 bottom-3 left-3 flex items-center gap-3 rounded-[18px] bg-surface/95 p-3 text-ink backdrop-blur sm:right-4 sm:bottom-4 sm:left-4 sm:gap-4 sm:p-4">
            <svg width="54" height="64" viewBox="0 0 54 64" fill="none" aria-hidden="true" className="shrink-0">
              <path d="M18 3l-12 7 4 12 6-3v42h22V19l6 3 4-12-12-7c-2 4-5 6-9 6s-7-2-9-6z" stroke="#071009" strokeWidth="1.6" strokeLinejoin="round" fill="#F4EEE6" />
              <path d="M14 30h26" stroke={RUST} strokeWidth="1.6" strokeDasharray="2 2" />
              <path d="M44 22v39" stroke={RUST} strokeWidth="1.6" strokeDasharray="2 2" />
            </svg>
            <span className="grid flex-1 grid-cols-3 gap-2" aria-live="polite">
              {[['Chest', `${CHEST[rec]}″`], ['Length', `${LENGTH[h]}″`], ['Fit', FITS[f]]].map(([k, v]) => (
                <span key={k} className="flex flex-col">
                  <span className="text-[11px] font-semibold text-muted">{k}</span>
                  <b className="font-display text-[15px] tracking-[-0.04em] sm:text-[18px]">{v}</b>
                </span>
              ))}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-5 p-[clamp(22px,4vw,48px)]">
          <Eyebrow>02 · SIZE & FIT</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(24px,3vw,40px)] leading-[1.04] font-semibold tracking-[-0.055em]">
            The trial room, <span className="text-sage">in three taps.</span>
          </h2>
          <Picker label="1 · Your height" options={HEIGHTS} value={h} onPick={setH} />
          <Picker label="2 · Size you usually buy" options={USUAL} value={u} onPick={setU} square />
          <Picker label="3 · How you like it to fit" options={FITS} value={f} onPick={setF} />
          <div className="mt-1 flex flex-col gap-4 border-t border-line pt-5">
            <div className="flex items-center gap-4" aria-live="polite">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-[16px] font-display text-[22px] font-semibold text-paper" style={{ background: RUST }}>{USUAL[rec]}</span>
              <span className="flex min-w-0 flex-col">
                <span className="text-[11px] font-bold tracking-[0.1em] text-forest uppercase">Your size in this kurta</span>
                <b className="text-[15px] leading-snug">{USUAL[rec]}, {tall ? 'in the tall length' : 'regular length'}{rec !== u ? `, one ${rec > u ? 'up' : 'down'} from your usual ${USUAL[u]}` : ', same as your usual'}</b>
              </span>
            </div>
            <StartProjectButton source="industry-fashion-fit-finder" className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-chip border-0 bg-ink px-5 text-[13.5px] font-semibold text-paper">
              Want this on your store? <ArrowIcon size={14} className="text-lime" />
            </StartProjectButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function Picker({ label, options, value, onPick, square }: { label: string; options: string[]; value: number; onPick: (i: number) => void; square?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[12px] font-semibold text-muted">{label}</span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={label.replace(/^\d · /, '')}>
        {options.map((o, i) => (
          <button key={o} type="button" aria-pressed={value === i} onClick={() => onPick(i)} className={cn('h-10 cursor-pointer rounded-chip border text-[13px] font-semibold transition-colors', square ? 'w-12' : 'px-4', value === i ? 'border-ink bg-ink text-paper' : 'border-line bg-paper hover:border-ink')}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- 4. Complete the look ---------- */

const PIECES = [
  { k: 'kurta', name: 'Rust linen kurta', price: 3290, fx: '-40vw', fy: '-18svh', fr: '-14deg' },
  { k: 'palazzo', name: 'Ivory palazzo', price: 1890, fx: '38vw', fy: '-22svh', fr: '12deg' },
  { k: 'dupatta', name: 'Sheer dupatta', price: 1590, fx: '-36vw', fy: '24svh', fr: '10deg' },
  { k: 'juttis', name: 'Leather juttis', price: 1600, fx: '42vw', fy: '20svh', fr: '-12deg' },
];
const LOOK_POINTS = ['Shop the look on every product page', 'Sets with one price and one click', '“Complete the look” in the bag'];

function CompleteLook() {
  const s = useScene(PIECES.length + 1);
  const n = Math.min(PIECES.length, s.step + 1);
  const total = PIECES.slice(0, n).reduce((t, p) => t + p.price, 0);
  const done = s.step >= PIECES.length;
  return (
    <Scene scene={s} screens={3.2} label="Complete the look" className="overflow-hidden bg-paper text-ink">
      <div className="mx-auto grid h-full max-w-page content-start gap-5 px-4 pt-[84px] pb-6 sm:content-center lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-14">
        <div className="relative z-[2] flex flex-col gap-3 lg:gap-5">
          <Eyebrow>03 · COMPLETE THE LOOK</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(24px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Sell the outfit, <span className="text-sage">not just the kurta.</span>
          </h2>
          <ul className="m-0 hidden list-none flex-col gap-2.5 p-0 sm:flex">
            {LOOK_POINTS.map((x) => (
              <li key={x} className="flex items-start gap-3 text-[15px]">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-lime"><Check /></span>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="fx-board relative mx-auto">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {PIECES.map((p, i) => (
              <div key={p.k} className="fx-piece relative aspect-[4/5] overflow-hidden rounded-[20px] bg-surface shadow-[0_20px_50px_rgba(7,16,9,.14)]" style={{ '--s': 0.04 + i * 0.17, '--fx': p.fx, '--fy': p.fy, '--fr': p.fr } as V}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={IMG(p.k)} alt="" width={600} height={750} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute right-2 bottom-2 left-2 flex items-center justify-between gap-2 rounded-[12px] bg-surface/95 px-2.5 py-1.5 text-ink">
                  <b className="truncate text-[12px]">{p.name}</b>
                  <span className="text-[12px] font-semibold">₹{p.price.toLocaleString('en-IN')}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3 rounded-[18px] bg-ink p-2.5 pl-4 text-paper" aria-hidden="true">
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[11px] font-semibold text-subtle">{done ? 'The Courtyard set · bundle price' : `${n} of 4 pieces`}</span>
              <b className="text-[15px] tabular-nums">
                {done ? (
                  <>₹{Math.round(total * 0.9).toLocaleString('en-IN')} <span className="ml-1 text-[12px] font-semibold text-subtle line-through">₹{total.toLocaleString('en-IN')}</span></>
                ) : (
                  `₹${total.toLocaleString('en-IN')}`
                )}
              </b>
            </span>
            <span className={cn('rounded-chip px-4 py-2.5 text-[13px] font-bold transition-colors duration-500', done ? 'bg-lime text-ink' : 'bg-white/10 text-paper')}>{done ? 'Add the set · save 10%' : 'Building the look'}</span>
          </div>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 5. COD and exchanges, handled ---------- */

const ORDER = [
  { k: 'Placed', d: 'COD order, ₹2,890', who: '', act: '' },
  { k: 'Confirmed', d: 'Confirmed on WhatsApp before it ships', who: 'AI CXO', act: 'Auto' },
  { k: 'Delivered', d: 'Tracking updates sent along the way', who: 'AI COO', act: 'Auto' },
  { k: 'Exchange', d: 'Size M swapped for L, no refund', who: 'AI CXO', act: 'You approved' },
  { k: 'Kept', d: 'Store credit and a review request', who: 'AI CMO', act: 'Auto' },
];

function Returns() {
  const s = useScene(ORDER.length);
  return (
    <Scene scene={s} screens={3.4} label="COD and exchanges" className="bg-[#140C07] text-paper">
      <div className="fx-rail mx-auto flex h-full max-w-page flex-col justify-start gap-6 px-4 pt-[88px] pb-6 sm:justify-center lg:gap-12">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div className="flex flex-col gap-3">
            <Eyebrow light>04 · COD & EXCHANGES</Eyebrow>
            <h2 className="m-0 font-display text-[clamp(24px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
              Fewer returns. <span className="text-[#E0A27E]">More exchanges.</span>
            </h2>
          </div>
          <p className="m-0 hidden max-w-[380px] text-[15px] leading-relaxed text-subtle sm:block">Your AI team confirms COD orders, keeps buyers updated and turns size returns into exchanges. You approve anything that costs money.</p>
        </div>
        <div className="relative">
          <span className="absolute top-[22px] right-0 left-0 hidden h-[2px] bg-white/10 lg:block" aria-hidden="true"><span className="fx-rail-fill block h-full bg-lime" /></span>
          <span className="absolute top-0 bottom-0 left-[19px] w-[2px] bg-white/10 lg:hidden" aria-hidden="true"><span className="fx-rail-fill-y block w-full bg-lime" /></span>
          <ol className="relative m-0 grid list-none gap-3.5 p-0 lg:grid-cols-5 lg:gap-4">
            {ORDER.map((o, i) => {
              const on = i <= s.step;
              return (
                <li key={o.k} className={cn('flex gap-4 transition-opacity duration-500 lg:flex-col', on ? 'opacity-100' : 'opacity-35')}>
                  <span className={cn('relative z-[1] flex size-10 shrink-0 items-center justify-center rounded-full border-2 text-[12px] font-bold transition-colors duration-500 lg:size-11', on ? 'border-lime bg-lime text-ink' : 'border-white/20 bg-[#140C07] text-paper')}>
                    {i < s.step ? <Check /> : String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex flex-col gap-1.5">
                    <b className="font-display text-[17px] tracking-[-0.04em] lg:text-[20px]">{o.k}</b>
                    <span className="text-[13.5px] leading-snug text-paper/75">{o.d}</span>
                    {o.who ? (
                      <span className="flex items-center gap-2 pt-0.5">
                        <b className="text-[11.5px] text-lime">{o.who}</b>
                        <span className={cn('rounded-chip px-2 py-0.5 text-[10.5px] font-bold', o.act === 'Auto' ? 'bg-white/10 text-paper/70' : 'bg-lime text-ink')}>{o.act}</span>
                      </span>
                    ) : null}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="hidden items-center gap-4 self-start rounded-[20px] bg-white/5 p-2.5 pr-5 lg:flex">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG('parcel')} alt="" width={160} height={160} loading="lazy" className="size-14 rounded-[14px] object-cover" />
          <span className="text-[14px] text-paper/80">Exchange parcels go out with a printed size note, so the next one fits.</span>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 6. Packages, questions and audit (shared kit) ---------- */

const PACKAGES: Pkg[] = [
  { k: 'store', name: 'Store Design & Dev', line: 'A Shopify store built for collections, sizes and drops.', inc: ['Collection and lookbook pages', 'Size guides and a fit finder', 'Drops, waitlists and restock alerts', 'Shop the look and sets'], time: '6–8 weeks', cta: 'Plan my store', href: serviceHref('3d-shopify-stores'), icon: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 13h6' },
  { k: 'performance', name: 'Performance', line: 'Meta and Google ads that sell collections, not just clicks.', inc: ['Catalogue and collection ads', 'Creator and reel ad creatives', 'Launch and sale-season campaigns', 'ROAS and CAC reporting'], time: 'Live in 2 weeks', cta: 'Scale my ads', href: serviceHref('performance-marketing'), icon: 'M4 18l6-6 4 4 6-8M14 8h6v6' },
  { k: 'seo', name: 'SEO & AEO', line: 'Be found for what shoppers search, on Google and in AI answers.', inc: ['Category pages like “linen kurta sets”', 'Product data for Google Shopping', 'Product data for AI answers', 'Monthly visibility report'], time: 'Ongoing', cta: 'Check my visibility', href: serviceHref('shopify-seo'), icon: 'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-3.5-3.5' },
  { k: 'ai', name: 'AI automation', line: 'Agents for COD, sizes, exchanges and reporting, with your approval.', inc: ['COD confirmation on WhatsApp', 'Size and order-status support', 'Exchange and return requests', 'Daily owner summary'], time: '2–4 weeks', cta: 'See the agents', href: serviceHref('ai-agents'), icon: 'M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 110 8 4 4 0 010-8z' },
  { k: 'funnel', name: 'Growth funnel', line: 'Drop pages, waitlists and flows that bring shoppers back.', inc: ['Drop and festive landing pages', 'Waitlist and early-access flows', 'Abandoned cart and restock messages', 'Loyalty for repeat buyers'], time: 'Live in 3 weeks', cta: 'Map my funnel', href: serviceHref('conversion-optimisation'), icon: 'M3 4h18l-7 8v6l-4 2v-8z' },
  { k: 'care', name: 'Store care & CRO', line: 'A monthly team for new collections, sale days and fixes.', inc: ['Collection and banner updates', 'Marketplace and stock sync', 'Conversion tests every month', 'One project lead'], time: 'Monthly', cta: 'Talk about care', href: serviceHref('store-maintenance'), icon: 'M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z' },
];
const AUDIT = ['A 10-point review of your collection, product and size pages', 'Where shoppers drop off between reel, product and checkout', 'Your COD, return and exchange setup', 'The three fixes that will move revenue first'];
const CHALLENGES = ['Too many returns', 'COD orders not delivered', 'Low conversion', 'Slow on sale days'];

export function FashionExperience({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <>
      <Hero />
      <DropDay />
      <FitFinder />
      <CompleteLook />
      <Returns />
      <Packages industry="fashion" label="fashion" n="05" items={PACKAGES} note="Fixed scope and price for each, agreed before we start. Most fashion labels begin with one and add another before the next season." />
      <Questions industry="fashion" n="06" title={['What fashion founders', 'ask us first.']} items={faqs} />
      <Audit industry="fashion" label="fashion" n="07" bullets={AUDIT} challenges={CHALLENGES} tint="#F1E3D8" accent={RUST} />
    </>
  );
}
