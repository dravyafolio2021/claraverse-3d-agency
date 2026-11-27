'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { Eyebrow, Scene, useScene, type V } from '@/components/about/about-experience';
import { ArrowIcon } from '@/components/brand';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { coraBrowser } from '@/lib/cora-browser';
import { serviceHref } from '@/lib/site-data';
import { cn } from '@/lib/utils';
import '@/components/about/about-exp.css';
import './industry-exp.css';

const IMG = (n: string) => `/industries/beauty/${n}.webp`;

/** Illustrative skin-tone shades used across the page. */
const TONES = ['#F3D9C4', '#E8C2A0', '#D6A47C', '#BE8A62', '#9C6A45', '#6E4A31', '#4A3020'];
const DEPTH = ['Fair', 'Light', 'Light-medium', 'Medium', 'Tan', 'Deep', 'Rich'];

const Check = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

/* ---------- 1. Hero: the beauty counter opens ---------- */

const FLOATS = [
  { k: 'shade', x: '7%', y: '24%', d: 0, kind: 'swatch' as const },
  { k: 'routine', x: '84%', y: '18%', d: 1.2, kind: 'chip' as const, label: 'Routine', v: 'AM · 3 steps' },
  { k: 'refill', x: '4%', y: '62%', d: 2.1, kind: 'chip' as const, label: 'Refill due', v: 'Serum · 5 days' },
  { k: 'review', x: '79%', y: '58%', d: 0.6, kind: 'chip' as const, label: 'Review', v: '★★★★★ Combination skin' },
  { k: 'drop', x: '13%', y: '44%', d: 1.7, kind: 'drop' as const },
  { k: 'tone', x: '81%', y: '38%', d: 2.6, kind: 'tone' as const },
];

function Decor() {
  return (
    <div className="xp-decor pointer-events-none absolute inset-0 z-0 hidden lg:block" aria-hidden="true">
      <div className="xp-dots absolute inset-0" />
      {FLOATS.map((f) => (
        <div key={f.k} className="xp-float absolute" style={{ left: f.x, top: f.y, animationDelay: `${-f.d}s` }}>
          {f.kind === 'swatch' && (
            <span className="flex gap-1 rounded-[16px] border border-line bg-surface p-2 shadow-[0_14px_40px_rgba(7,16,9,0.08)]">
              {TONES.slice(0, 5).map((t) => <span key={t} className="size-6 rounded-full" style={{ background: t }} />)}
            </span>
          )}
          {f.kind === 'chip' && (
            <span className="flex flex-col whitespace-nowrap rounded-[14px] border border-line bg-surface px-3.5 py-2 shadow-[0_14px_40px_rgba(7,16,9,0.08)]">
              <span className="text-[10px] font-semibold tracking-[0.1em] text-muted uppercase">{f.label}</span>
              <b className="text-[13px] text-forest">{f.v}</b>
            </span>
          )}
          {f.kind === 'drop' && (
            <span className="flex size-14 items-center justify-center rounded-[18px] border border-line bg-surface shadow-[0_14px_40px_rgba(7,16,9,0.08)]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#E3B25B" aria-hidden="true"><path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z" /></svg>
            </span>
          )}
          {f.kind === 'tone' && (
            <span className="flex items-center gap-2 whitespace-nowrap rounded-chip border border-line bg-surface py-1.5 pr-3.5 pl-1.5 shadow-[0_14px_40px_rgba(7,16,9,0.08)]">
              <span className="size-7 rounded-full" style={{ background: TONES[3] }} />
              <b className="text-[12px] text-ink">Your match · W3</b>
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

const STEPS = ['Cleanse', 'Treat', 'Moisturise', 'Protect'];

function Hero() {
  const s = useScene(2);
  return (
    <Scene scene={s} screens={2.8} label="Beauty and personal care" className="bg-paper">
      <Decor />
      <div className="xp-intro relative z-[2] mx-auto flex h-[max(47svh,390px)] max-w-page flex-col items-center justify-end gap-5 px-4 pb-8 text-center sm:h-[56svh]">
        <Eyebrow>INDUSTRIES · BEAUTY & PERSONAL CARE</Eyebrow>
        <h1 className="m-0 font-display text-[clamp(36px,6vw,80px)] leading-[0.98] font-semibold tracking-[-0.065em] text-balance">
          The beauty counter, <span className="text-leaf">now online.</span>
        </h1>
        <p className="m-0 max-w-[540px] text-[clamp(15px,1.5vw,18px)] leading-relaxed text-muted">Shopify stores for skincare, makeup and personal care brands, built around routines, shades and refills. Scroll to step up to the counter.</p>
      </div>
      <div className="xp-portal absolute inset-0 z-[1]" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG('vanity')} alt="" width={1600} height={900} fetchPriority="high" className="bx-zoom absolute inset-0 h-full w-full object-cover" />
        <span className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,transparent,rgba(7,16,9,.55)_70%,#071009)]" />
        <div className="bx-ringwrap absolute top-[52%] left-1/2 size-[min(62vmin,560px)] -translate-x-1/2 -translate-y-1/2">
          <div className="bx-ring absolute inset-0 rounded-full border border-lime/25">
            {TONES.map((t, i) => (
              <span key={t} className="bx-slot absolute top-1/2 left-1/2" style={{ '--a0': `${(360 / TONES.length) * i}deg` } as V}>
                <span className="bx-face block size-[clamp(28px,4.4vw,50px)] rounded-full border-2 border-paper/80 shadow-[0_10px_30px_rgba(0,0,0,.45)]" style={{ background: t }} />
              </span>
            ))}
          </div>
          {STEPS.map((r, i) => (
            <span key={r} className="absolute whitespace-nowrap rounded-chip border border-paper/20 bg-ink/70 px-3 py-1 text-[clamp(10px,1vw,12px)] font-semibold text-paper backdrop-blur" style={{ left: ['-6%', '84%', '88%', '-10%'][i], top: ['22%', '14%', '74%', '80%'][i] }}>
              <span className="mr-1.5 text-lime">{String(i + 1).padStart(2, '0')}</span>
              {r}
            </span>
          ))}
        </div>
        <div className="xp-arrive absolute inset-x-0 bottom-[5svh] flex flex-col items-center gap-4 px-6 text-center">
          <p className="m-0 font-display text-[clamp(24px,3.4vw,46px)] leading-[1.05] font-semibold tracking-[-0.055em] text-paper">
            Where every shopper <span className="text-lime">finds their match.</span>
          </p>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 2. The shopper's path, as a sideways track ---------- */

function ReelVisual() {
  return (
    <div data-fit style={{ '--r': 9 / 16 } as V} className="relative overflow-hidden rounded-[28px] border-[6px] border-ink bg-ink shadow-[0_30px_70px_rgba(7,16,9,.25)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMG('model')} alt="" width={900} height={900} className="absolute inset-0 h-full w-full object-cover object-[35%_50%]" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      <span className="absolute top-3 left-3 flex items-center gap-2 text-[12px] font-semibold text-white">
        <span className="size-7 rounded-full border-2 border-white" style={{ background: TONES[2] }} />@glowwithmeera
      </span>
      <span className="absolute right-3 bottom-24 flex flex-col items-center gap-3 text-white">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8 3.6 4 7.4 4c2 0 3.6 1.1 4.6 2.6C13 5.1 14.6 4 16.6 4 20.4 4 23 8 21.5 11.8 19.5 16.4 12 21 12 21z" /></svg>
        <span className="text-[11px]">12.4k</span>
      </span>
      <span className="absolute right-3 bottom-3 left-3 flex items-center gap-2.5 rounded-[14px] bg-white/95 p-2 text-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG('serum')} alt="" width={80} height={80} className="size-10 rounded-[10px] object-cover" />
        <span className="flex min-w-0 flex-1 flex-col">
          <b className="truncate text-[12px]">Glow serum</b>
          <span className="text-[11px] text-muted">₹899</span>
        </span>
        <span className="rounded-chip bg-ink px-2.5 py-1 text-[11px] font-bold text-lime">Shop</span>
      </span>
    </div>
  );
}

function QuizVisual() {
  return (
    <div className="mx-auto flex w-full max-w-[340px] flex-col gap-2.5 rounded-[22px] bg-surface p-4 shadow-[0_24px_60px_rgba(7,16,9,.14)]">
      <div className="flex items-center justify-between text-[12px] font-semibold">
        <span className="text-forest">Skin quiz</span>
        <span className="text-muted">3 of 4</span>
      </div>
      <span className="h-1 rounded-full bg-line"><span className="block h-full w-3/4 rounded-full bg-leaf" /></span>
      <b className="font-display text-[18px] leading-tight tracking-[-0.04em]">How does your skin feel by noon?</b>
      {['Tight and dry', 'Shiny on the T-zone', 'Oily all over', 'Comfortable'].map((o, i) => (
        <span key={o} className={cn('flex items-center justify-between rounded-[12px] border px-3.5 py-2 text-[13px] font-semibold', i === 1 ? 'border-ink bg-lime' : 'border-line')}>
          {o}
          {i === 1 ? <span className="flex size-5 items-center justify-center rounded-full bg-ink text-lime"><Check /></span> : null}
        </span>
      ))}
      <span className="flex items-center gap-2 text-[12px] text-muted">
        <span className="flex -space-x-1">{TONES.slice(1, 5).map((t) => <span key={t} className="size-4 rounded-full border border-white" style={{ background: t }} />)}</span>
        Next: find your shade
      </span>
    </div>
  );
}

function TrustVisual() {
  return (
    <div data-fit style={{ '--r': 1 } as V} className="relative overflow-hidden rounded-[28px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMG('cream')} alt="" width={900} height={900} className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute top-4 left-4 flex flex-col gap-1.5">
        {['Ceramides', 'Niacinamide 4%', 'Fragrance-free'].map((c) => (
          <span key={c} className="self-start rounded-chip bg-surface/95 px-3 py-1.5 text-[12px] font-semibold text-ink shadow-sm">{c}</span>
        ))}
      </span>
      <span className="absolute right-4 bottom-4 left-4 flex flex-col gap-1 rounded-[16px] bg-surface/95 p-3.5 text-ink shadow-[0_14px_40px_rgba(7,16,9,.15)]">
        <span className="text-[12px] text-[#C08A2E]">★★★★★ <span className="text-muted">· Oily, acne-prone skin</span></span>
        <b className="text-[13.5px] leading-snug">“Light, didn’t break me out, and my redness is calmer.”</b>
      </span>
    </div>
  );
}

function RepeatVisual() {
  return (
    <div data-fit style={{ '--r': 4 / 5 } as V} className="relative overflow-hidden rounded-[28px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={IMG('refill')} alt="" width={445} height={900} className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute top-4 right-4 left-4 flex items-center gap-3 rounded-[18px] bg-surface/95 p-3 text-ink shadow-[0_14px_40px_rgba(7,16,9,.2)]">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-[#25D366] text-white">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z" /></svg>
        </span>
        <span className="flex min-w-0 flex-col">
          <b className="text-[12.5px]">ritual · now</b>
          <span className="text-[12px] leading-snug text-muted">Your serum runs out in about 5 days. Refill in one tap?</span>
        </span>
      </span>
      <span className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-[16px] bg-ink px-4 py-3 text-paper">
        <span className="flex flex-col">
          <b className="text-[13px]">Refill pouch · ₹699</b>
          <span className="text-[11.5px] text-subtle">Subscribe & save 15%</span>
        </span>
        <span className="rounded-chip bg-lime px-3 py-1.5 text-[12px] font-bold text-ink">Refill</span>
      </span>
    </div>
  );
}

const PATH = [
  { n: '01', big: 'Discover', title: 'A reel, a creator, a friend’s glow.', body: 'Shoppers land from Instagram, YouTube and creators. We send them to the exact product they saw, with shoppable links and landing pages.', visual: <ReelVisual /> },
  { n: '02', big: 'Match', title: 'Which shade? Which skin type?', body: 'No counter to try at. Skin quizzes and shade finders help shoppers choose with confidence, and give you data on every customer.', visual: <QuizVisual /> },
  { n: '03', big: 'Trust', title: 'What’s in it, and does it work?', body: 'Ingredients, how to use, and reviews filtered by skin type, placed right next to the buy button.', visual: <TrustVisual /> },
  { n: '04', big: 'Repeat', title: 'The second order is where beauty grows.', body: 'Refills, subscriptions and reminders timed to when a bottle runs out, on WhatsApp and email.', visual: <RepeatVisual /> },
];

function Path() {
  const s = useScene(PATH.length);
  return (
    <Scene scene={s} screens={3.6} label="How beauty shoppers buy" className="bg-paper text-ink">
      <div className="bx-path flex h-full flex-col justify-center gap-5 pt-[84px] pb-6 lg:gap-8">
        <div className="mx-auto flex w-full max-w-page flex-wrap items-end justify-between gap-x-10 gap-y-3 px-4">
          <div className="flex flex-col gap-3">
            <Eyebrow>01 · HOW BEAUTY SHOPPERS BUY</Eyebrow>
            <h2 className="m-0 font-display text-[clamp(24px,3vw,40px)] leading-[1.04] font-semibold tracking-[-0.055em]">From a reel to a routine, <span className="text-sage">in four moments.</span></h2>
          </div>
          <div className="hidden flex-col gap-2 sm:flex" aria-hidden="true">
            <ol className="m-0 flex list-none gap-1.5 p-0">
              {PATH.map((p, i) => (
                <li key={p.n} className={cn('rounded-chip px-3 py-1.5 text-[12px] font-semibold transition-colors duration-500', i === s.step ? 'bg-ink text-lime' : i < s.step ? 'bg-mint text-forest' : 'bg-surface text-sage')}>
                  {p.n} {p.big}
                </li>
              ))}
            </ol>
            <span className="h-[3px] overflow-hidden rounded-full bg-line"><span className="bx-path-bar block h-full rounded-full bg-leaf" /></span>
          </div>
        </div>
        <div className="min-h-0 overflow-hidden">
          <div className="bx-track flex w-max items-stretch px-4 lg:px-[max(16px,calc((100vw-1200px)/2+16px))]">
            {PATH.map((p, i) => (
              <article key={p.n} className={cn('grid h-[min(66svh,560px)] w-[var(--cw)] grid-rows-[minmax(0,1fr)_auto] gap-4 rounded-panel border p-5 transition-[background-color,border-color,opacity] duration-700 sm:h-[min(60svh,520px)] lg:h-[min(54svh,440px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-1 lg:items-center lg:gap-10 lg:px-10 lg:py-8', i === s.step ? 'border-ink/15 bg-surface' : 'border-line bg-surface/60 opacity-45')}>
                <div className="order-2 flex flex-col gap-2 lg:order-1">
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-[clamp(30px,3.6vw,56px)] leading-[0.9] font-semibold tracking-[-0.07em] text-[#D7E3CB]">{p.n}</span>
                    <span className="text-[12px] font-semibold tracking-[0.14em] text-forest uppercase">{p.big}</span>
                  </span>
                  <h3 className="m-0 font-display text-[clamp(19px,2.1vw,28px)] leading-[1.08] font-semibold tracking-[-0.05em] text-balance">{p.title}</h3>
                  <p className="m-0 max-w-[400px] text-[14px] leading-relaxed text-muted lg:text-[15px]">{p.body}</p>
                </div>
                <div className="bx-fit order-1 min-h-0 lg:order-2">{p.visual}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 3. The routine builds itself ---------- */

const ROUTINE = [
  { step: 'Cleanse', name: 'Gel cleanser', price: 549, img: 'cleanser', feature: 'Shop by routine step', d: 'Products grouped by step and concern, so shoppers build a routine instead of guessing.' },
  { step: 'Tone', name: 'Hydrating toner', price: 499, img: 'toner', feature: 'Skin-type filters', d: 'Filters and badges for oily, dry and sensitive skin on every collection.' },
  { step: 'Treat', name: 'Vitamin C serum', price: 899, img: 'serum', feature: 'Ingredient stories', d: 'Key ingredients, how to use and what to pair, right where the choice is made.' },
  { step: 'Protect', name: 'Mineral SPF 50', price: 649, img: 'spf', feature: 'Subscribe & refill', d: 'Subscribe-and-save on the whole routine, with a reminder before anything runs out.' },
];

function Routine() {
  const s = useScene(ROUTINE.length + 1);
  const shown = Math.min(ROUTINE.length, s.step + 1);
  const total = ROUTINE.slice(0, shown).reduce((t, r) => t + r.price, 0);
  const done = s.step >= ROUTINE.length;
  const cur = Math.min(s.step, ROUTINE.length - 1);
  return (
    <Scene scene={s} screens={3.4} label="What we build for beauty brands" className="bg-ink text-paper">
      <div className="mx-auto grid h-full max-w-page content-start gap-4 px-4 pt-[84px] pb-6 sm:content-center sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-3 sm:gap-5 lg:gap-7">
          <div className="flex flex-col gap-3">
            <Eyebrow light>02 · WHAT WE BUILD</Eyebrow>
            <h2 className="m-0 font-display text-[clamp(24px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
              A store built <span className="text-sage">around the routine.</span>
            </h2>
          </div>
          <ol className="m-0 hidden list-none flex-col p-0 sm:flex">
            {ROUTINE.map((r, i) => {
              const on = i === cur;
              return (
                <li key={r.feature} className={cn('flex gap-3.5 border-t border-white/10 py-3 transition-opacity duration-500', on ? 'opacity-100' : i < cur ? 'opacity-55' : 'opacity-30')}>
                  <span className={cn('mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors duration-500', i <= cur ? 'bg-lime text-ink' : 'bg-white/10 text-paper')}>{i < cur || done ? <Check /> : i + 1}</span>
                  <span className="flex flex-col">
                    <b className="text-[15px]">{r.feature}</b>
                    <span className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                      <span className="overflow-hidden text-[14px] leading-relaxed text-subtle"><span className="block pt-1">{r.d}</span></span>
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
          <span className="flex items-center gap-2 text-[13px] font-semibold text-lime sm:hidden" aria-live="polite"><span className="flex size-5 items-center justify-center rounded-full bg-lime text-[10px] text-ink">{cur + 1}</span>{ROUTINE[cur].feature}</span>
          <Link href="/work/ritual" className="hidden items-center gap-2 self-start text-[13.5px] font-semibold text-lime no-underline hover:text-paper sm:inline-flex">
            See it working in ritual, our concept store <ArrowIcon size={14} />
          </Link>
        </div>
        <div className="flex justify-center">
          <div className="w-full max-w-[400px] overflow-hidden rounded-[24px] bg-surface text-ink shadow-[0_40px_90px_rgba(0,0,0,.45)]" aria-hidden="true">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <b className="font-display text-[16px] tracking-[-0.05em]">ritual</b>
              <span className="flex gap-1.5">
                <span className="rounded-chip bg-ink px-2.5 py-1 text-[11px] font-bold text-lime">AM</span>
                <span className="rounded-chip border border-line px-2.5 py-1 text-[11px] font-semibold text-muted">PM</span>
              </span>
            </div>
            <div className="flex flex-col gap-1.5 px-3.5 py-2.5 sm:gap-2 sm:px-4 sm:py-3">
              <span className="px-1 text-[11px] font-semibold tracking-[0.1em] text-sage uppercase">Your morning routine</span>
              {ROUTINE.map((r, i) => (
                <div key={r.name} className="relative h-[54px] rounded-[14px] border border-dashed border-line-strong sm:h-[64px]">
                  <span className="absolute inset-0 flex items-center gap-3 px-3 text-[12px] font-semibold text-sage">
                    <span className="flex size-9 items-center justify-center rounded-[10px] bg-paper text-[13px]">+</span>Step {i + 1} · {r.step}
                  </span>
                  <div className="bx-row absolute -inset-px flex items-center gap-3 rounded-[14px] border border-line bg-surface px-3" style={{ '--s': 0.06 + i * 0.19 } as V}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={IMG(r.img)} alt="" width={96} height={96} className="size-10 shrink-0 rounded-[10px] object-cover sm:size-11" />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-[10px] font-bold tracking-[0.08em] text-forest uppercase">Step {i + 1} · {r.step}</span>
                      <b className="truncate text-[13.5px]">{r.name}</b>
                    </span>
                    <span className="text-[13px] font-semibold">₹{r.price}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2.5 border-t border-line bg-paper px-5 py-3.5">
              <span className="flex items-center justify-between text-[13px]">
                <span className={cn('font-semibold transition-colors', done ? 'text-ink' : 'text-muted')}>Subscribe & save 15%</span>
                <span className={cn('relative h-5 w-9 rounded-full transition-colors duration-300', done ? 'bg-leaf' : 'bg-[#DCE3D5]')}>
                  <span className={cn('absolute top-0.5 size-4 rounded-full bg-white transition-[left] duration-300', done ? 'left-[18px]' : 'left-0.5')} />
                </span>
              </span>
              <span className="flex h-11 items-center justify-center rounded-[12px] bg-lime text-[14px] font-bold tabular-nums">
                {done ? `Routine added · ₹${Math.round(total * 0.85).toLocaleString('en-IN')}` : `Add ${shown} to routine · ₹${total.toLocaleString('en-IN')}`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 4. Shade finder you can try ---------- */

const UNDERTONES = [
  { k: 'C', n: 'Cool', shift: [-6, -4, 10] },
  { k: 'N', n: 'Neutral', shift: [0, 0, 0] },
  { k: 'W', n: 'Warm', shift: [10, 2, -10] },
];

function mix(hex: string, [r, g, b]: number[]) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number, d: number) => Math.max(0, Math.min(255, v + d)).toString(16).padStart(2, '0');
  return `#${c(n >> 16, r)}${c((n >> 8) & 255, g)}${c(n & 255, b)}`;
}

function ShadeFinder() {
  const [tone, setTone] = useState(3);
  const [under, setUnder] = useState(2);
  const u = UNDERTONES[under];
  const shade = mix(TONES[tone], u.shift);
  return (
    <section aria-label="Shade finder" className="gutter mx-auto max-w-page py-[clamp(88px,11vw,144px)]">
      <div className="grid overflow-hidden rounded-panel border border-line bg-surface lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-5 p-[clamp(22px,4vw,48px)]">
          <Eyebrow>03 · TRY IT</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(24px,3vw,40px)] leading-[1.04] font-semibold tracking-[-0.055em]">
            The counter test, <span className="text-sage">without the counter.</span>
          </h2>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-muted">1 · Your skin tone</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Skin tone">
              {TONES.map((t, i) => (
                <button key={t} type="button" aria-pressed={tone === i} aria-label={DEPTH[i]} onClick={() => setTone(i)} className={cn('size-10 cursor-pointer rounded-full transition-transform duration-200', tone === i ? 'scale-110 ring-2 ring-ink ring-offset-2 ring-offset-surface' : 'hover:scale-105')} style={{ background: t }} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-muted">2 · Your undertone</span>
            <div className="flex gap-2" role="group" aria-label="Undertone">
              {UNDERTONES.map((x, i) => (
                <button key={x.k} type="button" aria-pressed={under === i} onClick={() => setUnder(i)} className={cn('h-10 cursor-pointer rounded-chip border px-4 text-[13px] font-semibold transition-colors', under === i ? 'border-ink bg-ink text-paper' : 'border-line bg-paper hover:border-ink')}>
                  {x.n}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-1 flex flex-col gap-4 border-t border-line pt-5">
            <div className="flex items-center gap-4" aria-live="polite">
              <span className="size-14 shrink-0 rounded-full border-4 border-white shadow-[0_8px_20px_rgba(7,16,9,.15)] transition-colors duration-500" style={{ background: shade }} />
              <span className="flex min-w-0 flex-col">
                <span className="text-[11px] font-bold tracking-[0.1em] text-forest uppercase">Your match</span>
                <b className="font-display text-[20px] leading-tight tracking-[-0.04em]">{u.k}{tone + 1} · {DEPTH[tone]} {u.n.toLowerCase()}</b>
              </span>
            </div>
            <StartProjectButton source="industry-beauty-shade-finder" className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-chip border-0 bg-ink px-5 text-[13.5px] font-semibold text-paper">
              Want this on your store? <ArrowIcon size={14} className="text-lime" />
            </StartProjectButton>
          </div>
        </div>
        <div className="relative min-h-[280px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG('shades')} alt="Foundation shades swatched in a row" width={900} height={900} className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute bottom-4 left-4 rounded-chip bg-surface/90 px-3 py-1.5 text-[12px] font-semibold text-ink backdrop-blur">Two taps · fewer returns from the wrong shade</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. A day run by your AI team ---------- */

const DAY = [
  { time: '07:30', who: 'AI COO', id: 'coo', what: 'Toner stock is low before the weekend sale. Reorder 400?', kind: 'ask' as const },
  { time: '10:15', who: 'AI CXO', id: 'cxo', what: 'Answered 38 questions on skin type and usage, in under a minute each.', kind: 'auto' as const },
  { time: '13:00', who: 'AI CMO', id: 'cmo', what: 'The SPF is out of stock in Delhi. Pause its ad until Thursday?', kind: 'ask' as const },
  { time: '16:40', who: 'AI CXO', id: 'cxo', what: 'Sent refill reminders to serum buyers whose bottles run out this week.', kind: 'auto' as const },
  { time: '21:00', who: 'AI CFO', id: 'cfo', what: 'Daily summary: orders, refills, ad spend and what to approve tomorrow.', kind: 'auto' as const },
];

function Day() {
  const s = useScene(DAY.length);
  return (
    <Scene scene={s} screens={4} label="A day run by your AI team" className="bg-[#0C170D] text-paper">
      <div className="mx-auto grid h-full max-w-page content-start gap-5 px-4 pt-[88px] pb-6 sm:content-center sm:gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-4">
          <Eyebrow light>04 · RUN BY AN AI TEAM</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.4vw,46px)] leading-[1.03] font-semibold tracking-[-0.055em]">
            A day in your store, <span className="text-sage">handled.</span>
          </h2>
          <div className="relative h-[clamp(48px,9vw,120px)]" aria-hidden="true">
            {DAY.map((d, i) => (
              <span key={d.time} className="absolute inset-0 font-display text-[clamp(46px,8.6vw,120px)] leading-none font-semibold tracking-[-0.07em] tabular-nums transition-[opacity,transform] duration-500" style={{ opacity: i === s.step ? 1 : 0, transform: i === s.step ? 'none' : `translateY(${i < s.step ? -20 : 20}px)`, color: DAY[s.step].kind === 'ask' ? '#CBFF65' : '#F7F8F4' }}>
                {d.time}
              </span>
            ))}
          </div>
          <p className="m-0 hidden max-w-[420px] text-[15px] leading-relaxed text-subtle sm:block">Agents handle the routine work on their own and ask you before anything that spends money or changes stock.</p>
        </div>
        <ol className="m-0 flex list-none flex-col p-0">
          {DAY.map((d, i) => {
            const on = i <= s.step;
            return (
              <li key={d.time} className={cn('grid grid-cols-[46px_minmax(0,1fr)] gap-2.5 border-l-2 py-2 pl-3.5 sm:gap-3 sm:py-3 sm:pl-4 transition-[opacity,border-color] duration-500 sm:grid-cols-[64px_minmax(0,1fr)]', on ? 'border-lime opacity-100' : 'border-white/10 opacity-30')}>
                <span className="pt-0.5 text-[13px] font-semibold tabular-nums text-subtle">{d.time}</span>
                <span className="flex flex-col gap-2">
                  <span className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/agents/${d.id}.jpg?v=2`} alt="" width={40} height={40} className="size-6 rounded-full object-cover" />
                    <b className="text-[12.5px] text-lime">{d.who}</b>
                    <span className={cn('rounded-chip px-2 py-0.5 text-[10.5px] font-bold', d.kind === 'ask' ? 'bg-lime text-ink' : 'bg-white/10 text-paper/70')}>{d.kind === 'ask' ? 'Needs your OK' : 'Done'}</span>
                  </span>
                  <span className="text-[13.5px] leading-snug text-paper/90 sm:text-[14px]">{d.what}</span>
                  {d.kind === 'ask' && i < s.step ? (
                    <span className="flex items-center gap-1.5 text-[12px] font-semibold text-lime"><Check /> Approved by you</span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </Scene>
  );
}

/* ---------- 6. Packages for beauty brands ---------- */

const PACKAGES = [
  { k: 'store', name: 'Beauty store build', line: 'A Shopify store designed around routines, shades and refills.', inc: ['Routine-first store design', 'Shade finder or skin quiz', 'Subscriptions and bundles', '3D product views'], time: '6–8 weeks', cta: 'Plan my store', href: serviceHref('3d-shopify-stores'), icon: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 13h6' },
  { k: 'funnel', name: 'Growth funnel', line: 'Paid social and search that lead to pages built to convert.', inc: ['Meta and Google ads', 'Creator and reel landing pages', 'Quiz funnels that capture leads', 'Weekly creative testing'], time: 'Live in 3 weeks', cta: 'Map my funnel', href: serviceHref('performance-marketing'), icon: 'M3 4h18l-7 8v6l-4 2v-8z' },
  { k: 'seo', name: 'SEO & AEO', line: 'Be found on Google and recommended by ChatGPT and other AI assistants.', inc: ['Ingredient and concern pages', 'Product data for AI answers', 'Technical and speed fixes', 'Monthly visibility report'], time: 'Ongoing', cta: 'Check my visibility', href: serviceHref('shopify-seo'), icon: 'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-3.5-3.5' },
  { k: 'ai', name: 'AI automation', line: 'Agents for support, stock, refills and reporting, with your approval.', inc: ['Skin-question support agent', 'Stock and reorder alerts', 'Refill and review requests', 'Daily owner summary'], time: '2–4 weeks', cta: 'See the agents', href: serviceHref('ai-agents'), icon: 'M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 110 8 4 4 0 010-8z' },
  { k: 'retention', name: 'Retention & refills', line: 'Turn first orders into routines that keep coming back.', inc: ['Email and WhatsApp flows', 'Refill reminders by usage', 'Loyalty and referral', 'Post-purchase how-to content'], time: 'Live in 2 weeks', cta: 'Grow repeat orders', href: serviceHref('crm-integration'), icon: 'M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4' },
  { k: 'care', name: 'Store care & CRO', line: 'A monthly team that keeps the store fast, fixed and improving.', inc: ['Speed and bug fixes', 'Conversion tests every month', 'Seasonal and sale-day launches', 'One project lead'], time: 'Monthly', cta: 'Talk about care', href: serviceHref('conversion-optimisation'), icon: 'M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z' },
];

function Packages() {
  return (
    <section aria-label="Packages for beauty brands" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-col gap-4">
          <Eyebrow>05 · PACKAGES FOR BEAUTY BRANDS</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.4vw,46px)] leading-[1.03] font-semibold tracking-[-0.055em]">
            Start with what you need. <span className="text-sage">Add the rest later.</span>
          </h2>
        </div>
        <p className="m-0 max-w-[360px] text-[15px] leading-relaxed text-muted">Fixed scope and price for each, agreed before we start. Most beauty brands begin with one and add another within a few months.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PACKAGES.map((p, i) => {
          const dark = i === 0;
          return (
            <article key={p.k} className={cn('flex flex-col gap-5 rounded-card p-6', dark ? 'bg-ink text-paper' : 'border border-line bg-surface')}>
              <div className="flex items-start justify-between gap-3">
                <span className={cn('flex size-11 items-center justify-center rounded-[13px]', dark ? 'bg-lime text-ink' : 'bg-mint text-forest')}>
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p.icon} /></svg>
                </span>
                <span className={cn('rounded-chip px-2.5 py-1 text-[11px] font-bold', dark ? 'bg-white/10 text-paper/80' : 'bg-paper text-muted')}>{p.time}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="m-0 font-display text-[21px] leading-tight font-semibold tracking-[-0.045em]">{p.name}</h3>
                <p className={cn('m-0 text-[14px] leading-relaxed', dark ? 'text-subtle' : 'text-muted')}>{p.line}</p>
              </div>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {p.inc.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-[13.5px]">
                    <span className={cn('mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full', dark ? 'bg-lime text-ink' : 'bg-mint text-forest')}><Check /></span>
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                <StartProjectButton source={`industry-beauty-${p.k}`} className={cn('inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-chip border-0 px-5 text-[13.5px] font-semibold', dark ? 'bg-lime text-ink' : 'bg-ink text-paper')}>
                  {p.cta} <ArrowIcon size={14} className={dark ? '' : 'text-lime'} />
                </StartProjectButton>
                <Link href={p.href} className={cn('text-[13px] font-semibold no-underline', dark ? 'text-paper/70 hover:text-lime' : 'text-forest hover:text-ink')}>
                  Details
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- 7. Questions, answered at the counter ---------- */

function Questions({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const cur = items[open];
  return (
    <section aria-label="Questions" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <Eyebrow>06 · QUESTIONS</Eyebrow>
            <h2 className="m-0 font-display text-[clamp(26px,3.2vw,42px)] leading-[1.04] font-semibold tracking-[-0.055em]">What beauty founders <span className="text-sage">ask us first.</span></h2>
          </div>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {items.map((f, i) => {
              const on = open === i;
              return (
                <li key={f.q} className={cn('rounded-[18px] border transition-colors duration-300', on ? 'border-ink bg-surface' : 'border-line bg-surface/60 hover:border-ink/40')}>
                  <button type="button" aria-expanded={on} onClick={() => setOpen(i)} className="flex w-full cursor-pointer items-center gap-3.5 border-0 bg-transparent px-4 py-3.5 text-left text-ink">
                    <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors', on ? 'bg-lime text-ink' : 'bg-mint text-forest')}>{String(i + 1).padStart(2, '0')}</span>
                    <b className="flex-1 text-[15px] leading-snug">{f.q}</b>
                    <span className={cn('shrink-0 transition-transform duration-300 lg:hidden', on ? 'rotate-90' : '')}><ArrowIcon size={14} /></span>
                  </button>
                  <div className="grid transition-[grid-template-rows] duration-300 lg:hidden" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                    <p className="m-0 overflow-hidden px-4 text-[14.5px] leading-relaxed text-muted"><span className="block pb-4 pl-[42px]">{f.a}</span></p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="sticky top-28 hidden flex-col gap-4 rounded-panel bg-ink p-7 text-paper lg:flex" aria-live="polite">
          <span className="flex items-center gap-2 text-[12px] font-semibold text-subtle">
            <span className="size-2 rounded-full bg-lime" /> Ask the counter
          </span>
          <div key={open} className="bx-chat flex flex-col gap-3">
            <span className="max-w-[85%] self-end rounded-[18px] rounded-br-[6px] bg-white/10 px-4 py-3 text-[15px] font-semibold">{cur.q}</span>
            <span className="flex max-w-[92%] items-end gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lime font-display text-[14px] font-bold text-ink">c</span>
              <span className="rounded-[18px] rounded-bl-[6px] bg-surface px-4 py-3 text-[15px] leading-relaxed text-ink">{cur.a}</span>
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
            <span className="text-[14px] text-subtle">Something else on your mind?</span>
            <StartProjectButton source="industry-beauty-faq" className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-chip border-0 bg-lime px-5 text-[13.5px] font-semibold text-ink">
              Ask us <ArrowIcon size={14} />
            </StartProjectButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Free beauty store audit (lead capture) ---------- */

const CHALLENGES = ['Low conversion', 'Few repeat orders', 'Not enough traffic', 'Too much manual work'];
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function Audit() {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [pick, setPick] = useState<number | null>(null);
  const [state, setState] = useState<'idle' | 'bad' | 'sending' | 'done' | 'failed'>('idle');
  const id = useId();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email.trim()) || !url.trim()) return setState('bad');
    setState('sending');
    try {
      await coraBrowser().leads.create(
        { name: email.trim().split('@')[0], email: email.trim(), source: 'industry-beauty-audit', need: 'Free beauty store audit', store_url: url.trim(), message: `Free beauty store audit\nStore: ${url.trim()}\nBiggest challenge: ${pick !== null ? CHALLENGES[pick] : 'Not given'}` },
        { page: window.location.pathname },
      );
      setState('done');
    } catch {
      setState('failed');
    }
  }

  return (
    <section id="beauty-audit" aria-label="Free beauty store audit" className="gutter mx-auto max-w-page scroll-mt-28 pt-[clamp(88px,11vw,144px)]">
      <div className="grid gap-8 overflow-hidden rounded-panel bg-[#EFE6DA] p-[clamp(22px,4vw,52px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
        <div className="flex flex-col gap-5">
          <Eyebrow>07 · FREE BEAUTY STORE AUDIT</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.4vw,44px)] leading-[1.03] font-semibold tracking-[-0.055em]">Get a plan <span className="text-[#8A6E50]">in two days.</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {['A 10-point review of your product pages, routine and shade experience', 'Where shoppers drop off between reel, product and checkout', 'Your repeat-order setup: refills, subscriptions and reminders', 'The three fixes that will move revenue first'].map((x) => (
              <li key={x} className="flex items-start gap-3 text-[14.5px] leading-snug">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-lime"><Check /></span>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[24px] bg-surface p-5 sm:p-6">
          {state === 'done' ? (
            <div className="flex h-full flex-col justify-center gap-3" role="status">
              <span className="self-start rounded-chip bg-lime px-2.5 py-1 text-[11px] font-bold tracking-[0.08em]">RECEIVED</span>
              <p className="m-0 font-display text-[24px] leading-tight font-semibold tracking-[-0.045em]">Your audit is on its way.</p>
              <p className="m-0 text-[14.5px] text-muted">A Claraverse lead will send it to {email.trim()} within two working days.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-4">
              <label htmlFor={`${id}-u`} className="flex flex-col gap-1.5 text-[13px] font-semibold">
                Your store
                <input id={`${id}-u`} value={url} onChange={(e) => (setUrl(e.target.value), state === 'bad' && setState('idle'))} placeholder="yourbrand.com" autoComplete="url" className="h-12 rounded-[14px] border-[1.5px] border-line-strong bg-paper px-4 text-[15px] font-normal outline-none focus:border-leaf" />
              </label>
              <label htmlFor={`${id}-e`} className="flex flex-col gap-1.5 text-[13px] font-semibold">
                Work email
                <input id={`${id}-e`} type="email" value={email} onChange={(e) => (setEmail(e.target.value), state === 'bad' && setState('idle'))} placeholder="you@brand.com" autoComplete="email" className="h-12 rounded-[14px] border-[1.5px] border-line-strong bg-paper px-4 text-[15px] font-normal outline-none focus:border-leaf" />
              </label>
              <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
                <legend className="mb-2 p-0 text-[13px] font-semibold">Biggest challenge right now</legend>
                <div className="flex flex-wrap gap-2">
                  {CHALLENGES.map((c, i) => (
                    <button key={c} type="button" aria-pressed={pick === i} onClick={() => setPick(i)} className={cn('h-9 cursor-pointer rounded-chip border px-3.5 text-[13px] font-semibold transition-colors', pick === i ? 'border-ink bg-lime' : 'border-line bg-paper hover:border-ink')}>
                      {c}
                    </button>
                  ))}
                </div>
              </fieldset>
              <button type="submit" disabled={state === 'sending'} className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[15px] font-semibold text-paper disabled:opacity-60">
                {state === 'sending' ? 'Sending…' : 'Get my free audit'} <ArrowIcon className="text-lime" />
              </button>
              <span className={cn('text-[12.5px]', state === 'bad' || state === 'failed' ? 'text-error' : 'text-sage')} aria-live="polite">
                {state === 'bad' ? 'Add your store and a valid email.' : state === 'failed' ? 'That didn’t send. Email hello@claraverse.in instead.' : 'Free, no obligation. One reply from a real person.'}
              </span>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function BeautyExperience({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <>
      <Hero />
      <Path />
      <Routine />
      <ShadeFinder />
      <Day />
      <Packages />
      <Questions items={faqs} />
      <Audit />
    </>
  );
}
