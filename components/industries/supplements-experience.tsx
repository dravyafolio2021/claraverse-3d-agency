'use client';

import { useState } from 'react';
import { Eyebrow, Scene, useScene } from '@/components/about/about-experience';
import { ArrowIcon } from '@/components/brand';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { serviceHref } from '@/lib/site-data';
import { cn } from '@/lib/utils';
import { Audit, Check, Packages, Questions, type Pkg } from './industry-kit';
import '@/components/about/about-exp.css';
import './industry-exp.css';

const HERB = '#2F5A24';
const SOFT = '#EAF0E1';

function Capsule({ c = '#D7F57A', className }: { c?: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 18" className={className} aria-hidden="true">
      <rect x="1" y="1" width="38" height="16" rx="8" fill="#F3F1EA" stroke="#2C4A22" strokeWidth="1.2" />
      <path d="M20 1h11a8 8 0 010 16H20z" fill={c} stroke="#2C4A22" strokeWidth="1.2" />
    </svg>
  );
}

/* ---------- 1. Hero: a month of the habit fills in as you scroll ---------- */

function Hero() {
  const s = useScene(30);
  const day = s.step + 1;
  return (
    <Scene scene={s} screens={2.4} label="Supplements and wellness" className="bg-paper">
      <div className="xp-dots pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true" />
      <div className="relative mx-auto flex h-full max-w-page flex-col items-center gap-4 px-4 pt-[104px] pb-6 text-center lg:gap-5 lg:pt-[112px]">
        <Eyebrow>INDUSTRIES · SUPPLEMENTS & WELLNESS</Eyebrow>
        <h1 className="m-0 max-w-[900px] font-display text-[clamp(36px,6vw,84px)] leading-[0.98] font-semibold tracking-[-0.065em] text-balance">
          Built for the <span style={{ color: HERB }}>daily dose.</span>
        </h1>
        <p className="m-0 max-w-[580px] text-[clamp(15px,1.5vw,18px)] leading-relaxed text-muted">Shopify stores for supplement and wellness brands, built around the habit: clear labels, goal-based stacks and subscriptions that ship before the jar runs out.</p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <StartProjectButton source="industry-supplements-hero" className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[14px] font-semibold text-paper">
            Plan my supplement store <ArrowIcon className="text-lime" />
          </StartProjectButton>
          <a href="#supplements-audit" className="hidden min-h-12 items-center rounded-chip border border-ink/15 bg-surface px-5 text-[14px] font-semibold text-ink no-underline hover:border-ink sm:inline-flex">
            Free store audit
          </a>
        </div>
        <div className="relative mt-2 w-full max-w-[900px] min-h-0 flex-1">
          <div className="absolute inset-0 overflow-hidden rounded-panel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/work/photos/supplements.webp" alt="Supplement jars and a glass of water on a kitchen counter" width={1200} height={900} fetchPriority="high" className="sp-zoom absolute inset-0 h-full w-full object-cover object-[50%_60%]" />
          </div>
          <div className="absolute right-3 bottom-3 w-[min(300px,calc(100%-24px))] rounded-[22px] bg-surface p-4 text-left shadow-[0_30px_70px_rgba(7,16,9,.2)] sm:right-5 sm:bottom-5" aria-hidden="true">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex flex-col">
                <span className="text-[10.5px] font-bold tracking-[0.1em] text-forest uppercase">Daily magnesium</span>
                <b className="font-display text-[20px] tracking-[-0.04em] tabular-nums">Day {day} of 30</b>
              </span>
              <Capsule className="w-10" />
            </div>
            <div className="grid grid-cols-10 gap-1">
              {Array.from({ length: 30 }, (_, i) => (
                <span key={i} className={cn('aspect-square rounded-[5px] transition-colors duration-300', i < day ? 'bg-leaf' : 'bg-mint', i === day - 1 && 'ring-2 ring-ink')} />
              ))}
            </div>
            <div className={cn('mt-3 flex items-center gap-2.5 rounded-[14px] p-2.5 text-[12px] transition-[background-color] duration-500', day >= 24 ? 'bg-ink text-paper' : 'bg-paper text-muted')}>
              <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full', day >= 24 ? 'bg-lime text-ink' : 'bg-mint text-forest')}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h13v10H3zM16 10h3l2 3v4h-5" /><circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" /></svg>
              </span>
              <span className="leading-snug">{day >= 30 ? <><b>Month 2 is here.</b> Same habit, no reorder.</> : day >= 24 ? <><b>Refill ships tomorrow.</b> Skip or swap anytime.</> : <>Refill ships on day 25, before the jar runs out.</>}</span>
            </div>
          </div>
          <span className="absolute top-4 left-4 hidden items-center gap-2 rounded-chip bg-surface/95 px-3.5 py-2 text-[12.5px] font-semibold text-forest shadow-[0_14px_40px_rgba(7,16,9,.12)] sm:flex" aria-hidden="true">
            <span className="flex size-5 items-center justify-center rounded-full bg-ink text-lime"><Check /></span>
            Lab tested · report per batch
          </span>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 2. Find your stack ---------- */

const GOALS = [
  { k: 'Sleep', name: 'Magnesium glycinate', when: 'pm', c: '#B9C8F2', price: 649 },
  { k: 'Energy', name: 'Vitamin B complex', when: 'am', c: '#FFD36B', price: 549 },
  { k: 'Gut health', name: 'Probiotic, 10 strains', when: 'am', c: '#D7F57A', price: 899 },
  { k: 'Focus', name: 'Omega-3, algae based', when: 'am', c: '#9EDFD0', price: 849 },
  { k: 'Immunity', name: 'Vitamin C and zinc', when: 'am', c: '#FFB27A', price: 499 },
  { k: 'Skin & hair', name: 'Biotin and silica', when: 'pm', c: '#F2B9C8', price: 699 },
];

function Stack() {
  const [picked, setPicked] = useState<number[]>([0, 2]);
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : p.length >= 3 ? [...p.slice(1), i] : [...p, i]));
  const items = picked.map((i) => GOALS[i]);
  const total = items.reduce((t, g) => t + g.price, 0);
  return (
    <section aria-label="Find your stack" className="gutter mx-auto max-w-page py-[clamp(88px,11vw,144px)]">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
        <div className="flex flex-col gap-5">
          <Eyebrow>01 · SHOP BY GOAL</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Shop by goal, <span className="text-sage">not by ingredient.</span>
          </h2>
          <p className="m-0 max-w-[460px] text-[15px] leading-relaxed text-muted">A goal quiz turns “what should I take?” into a stack with a clear daily routine. Try it: pick up to three goals.</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Goals">
            {GOALS.map((g, i) => {
              const on = picked.includes(i);
              return (
                <button key={g.k} type="button" aria-pressed={on} onClick={() => toggle(i)} className={cn('flex h-11 cursor-pointer items-center gap-2 rounded-chip border px-4 text-[14px] font-semibold transition-colors', on ? 'border-ink bg-ink text-paper' : 'border-line bg-surface hover:border-ink')}>
                  <span className="size-3 rounded-full" style={{ background: g.c }} />
                  {g.k}
                </button>
              );
            })}
          </div>
          <StartProjectButton source="industry-supplements-quiz" className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-chip border-0 bg-ink px-5 text-[13.5px] font-semibold text-paper">
            Want a quiz like this? <ArrowIcon size={14} className="text-lime" />
          </StartProjectButton>
        </div>
        <div className="relative overflow-hidden rounded-panel p-[clamp(16px,2.6vw,28px)] pt-[clamp(120px,16vw,200px)]" style={{ background: SOFT }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/work/photos/indian-supplement-brand-1.webp" alt="" width={1200} height={900} loading="lazy" className="absolute inset-x-0 top-0 h-[62%] w-full object-cover" />
          <span className="absolute inset-x-0 top-0 h-[62%] bg-[linear-gradient(180deg,transparent_45%,#EAF0E1)]" aria-hidden="true" />
          <div className="relative">
          <div className="overflow-hidden rounded-[22px] bg-surface shadow-[0_24px_60px_rgba(7,16,9,.1)]" aria-live="polite">
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <b className="font-display text-[17px] tracking-[-0.04em]">Your daily stack</b>
              <span className="rounded-chip bg-mint px-2.5 py-1 text-[11px] font-bold text-forest">{items.length} {items.length === 1 ? 'product' : 'products'}</span>
            </div>
            {(['am', 'pm'] as const).map((w) => {
              const list = items.filter((g) => g.when === w);
              return (
                <div key={w} className="flex flex-col gap-2 border-b border-[#EEF1EA] px-5 py-3.5 last:border-0">
                  <span className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] text-sage uppercase">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{w === 'am' ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" /></> : <path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" />}</svg>
                    {w === 'am' ? 'Morning, with breakfast' : 'Evening, after dinner'}
                  </span>
                  {list.length ? (
                    list.map((g) => (
                      <span key={g.k} className="bx-chat flex items-center gap-3">
                        <Capsule c={g.c} className="w-9 shrink-0" />
                        <span className="flex min-w-0 flex-1 flex-col">
                          <b className="truncate text-[14px]">{g.name}</b>
                          <span className="text-[12px] text-muted">For {g.k.toLowerCase()} · 1 a day</span>
                        </span>
                        <span className="text-[13px] font-semibold">₹{g.price}</span>
                      </span>
                    ))
                  ) : (
                    <span className="text-[13px] text-sage">Nothing here yet</span>
                  )}
                </div>
              );
            })}
            <div className="flex items-center justify-between gap-3 bg-ink px-5 py-3.5 text-paper">
              <span className="flex flex-col">
                <span className="text-[11px] font-semibold text-subtle">Monthly, subscribe & save 15%</span>
                <b className="text-[17px] tabular-nums">
                  ₹{Math.round(total * 0.85).toLocaleString('en-IN')} <span className="text-[12px] font-semibold text-subtle line-through">₹{total.toLocaleString('en-IN')}</span>
                </b>
              </span>
              <span className="rounded-chip bg-lime px-4 py-2.5 text-[13px] font-bold text-ink">Start my stack</span>
            </div>
          </div>
          <p className="m-0 mt-3 px-1 text-[12px] text-muted">An example quiz. On your store it follows your own products, doses and approved claims.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Trust, read off the label ---------- */

const PROOF = [
  { t: 'The dose, in plain numbers', d: 'How much of each ingredient per serving, right under the name.' },
  { t: 'A lab report for every batch', d: 'An independent test certificate, one tap from the product page.' },
  { t: 'Licences on show', d: 'FSSAI licence and GMP certification where buyers look for them.' },
  { t: 'What is not inside', d: 'Allergens and everything left out, said plainly.' },
  { t: 'Reviews from day 30', d: 'Reviews that say how long the buyer has been taking it.' },
];

/** A detailed jar in the site's flat illustration style. */
function LabelJar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 340" className={className} aria-hidden="true">
      <ellipse cx="130" cy="326" rx="96" ry="10" fill="#2C4A22" opacity=".14" />
      <path d="M44 236c-30-48-16-124 36-150-10 52 2 108 36 150z" fill="#2C4A22" />
      <path d="M218 242c26-40 16-100-16-128 2 48-8 92-36 128z" fill="#4F7D35" />
      <rect x="74" y="44" width="112" height="48" rx="14" fill="#2C4A22" />
      {[86, 100, 114, 128, 142, 156, 170].map((x) => <rect key={x} x={x} y="52" width="4" height="32" rx="2" fill="#203A18" />)}
      <rect x="62" y="86" width="136" height="232" rx="30" fill="#F3F1EA" />
      <path d="M76 120c0-14 8-22 20-24v200c-12-2-20-10-20-24z" fill="#fff" opacity=".7" />
      <rect x="80" y="148" width="100" height="104" rx="12" fill="#D7F57A" />
      <path d="M96 168c10-10 22-10 26 0-8 10-18 10-26 0z" fill="#2C4A22" />
      <rect x="96" y="184" width="68" height="9" rx="4.5" fill="#2C4A22" />
      <rect x="96" y="200" width="50" height="6" rx="3" fill="#2C4A22" opacity=".55" />
      <rect x="96" y="212" width="58" height="6" rx="3" fill="#2C4A22" opacity=".55" />
      <rect x="96" y="232" width="30" height="10" rx="5" fill="#2C4A22" />
      <g transform="translate(190 300) rotate(-18)"><rect width="34" height="14" rx="7" fill="#F3F1EA" stroke="#2C4A22" strokeWidth="1.4" /><path d="M17 0h10a7 7 0 010 14H17z" fill="#D7F57A" stroke="#2C4A22" strokeWidth="1.4" /></g>
      <g transform="translate(26 304) rotate(12)"><rect width="34" height="14" rx="7" fill="#F3F1EA" stroke="#2C4A22" strokeWidth="1.4" /><path d="M17 0h10a7 7 0 010 14H17z" fill="#B9C8F2" stroke="#2C4A22" strokeWidth="1.4" /></g>
    </svg>
  );
}

function Row({ on, done, children, className }: { on: boolean; done: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('relative rounded-[10px] px-3 py-2 transition-[background-color,box-shadow] duration-500', on ? 'bg-[#D7F57A] shadow-[inset_3px_0_0_#2C4A22]' : done ? 'bg-[#F4F7EE]' : 'bg-transparent', className)}>
      {children}
    </div>
  );
}

function Trust() {
  const s = useScene(PROOF.length);
  const st = s.step;
  return (
    <Scene scene={s} screens={3.4} label="Trust on the label" className="text-ink">
      <div className="absolute inset-0" style={{ background: SOFT }} aria-hidden="true" />
      <div className="relative mx-auto grid h-full max-w-page content-start gap-5 px-4 pt-[84px] pb-6 sm:content-center lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12">
        <div className="flex flex-col gap-4 lg:gap-6">
          <Eyebrow>02 · TRUST</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(24px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Designed for <span style={{ color: HERB }}>label readers.</span>
          </h2>
          <p className="m-0 hidden max-w-[420px] text-[15px] leading-relaxed text-muted sm:block">Supplements are bought on trust. Each product page answers the five questions a careful buyer asks before the first order.</p>
          <ol className="m-0 flex list-none flex-col gap-1 p-0" aria-live="polite">
            {PROOF.map((p, i) => {
              const on = i === st;
              return (
                <li key={p.t} className={cn('flex gap-3 rounded-[16px] px-3 py-2.5 transition-[background-color,opacity] duration-500', on ? 'bg-surface shadow-[0_14px_34px_rgba(36,74,26,.1)]' : '', i > st ? 'opacity-40' : 'opacity-100')}>
                  <span className={cn('mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors duration-500', i < st ? 'bg-ink text-lime' : on ? 'bg-lime text-ink' : 'bg-white text-sage')}>{i < st ? <Check /> : i + 1}</span>
                  <span className="flex flex-col">
                    <b className="text-[15px]">{p.t}</b>
                    <span className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                      <span className="overflow-hidden text-[13.5px] leading-relaxed text-muted"><span className="block pt-0.5">{p.d}</span></span>
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="relative hidden h-[min(66svh,560px)] items-center justify-center sm:flex">
          <LabelJar className="absolute left-0 h-[78%] w-auto lg:left-[2%]" />
          <div className="relative ml-auto w-[min(360px,64%)] rounded-[22px] bg-surface p-4 shadow-[0_30px_70px_rgba(36,74,26,.16)] lg:mr-[2%]" aria-hidden="true">
            <div className="flex items-end justify-between border-b-[6px] border-ink pb-2">
              <span className="flex flex-col">
                <b className="font-display text-[20px] leading-none tracking-[-0.04em]">Supplement facts</b>
                <span className="mt-1 text-[11px] text-muted">Serving size 1 capsule · 30 servings</span>
              </span>
              <span className="text-[10px] font-semibold text-muted">Calm night</span>
            </div>
            <div className="flex justify-between px-3 pt-2 pb-1 text-[10px] font-bold tracking-[0.06em] text-muted uppercase">
              <span>Per capsule</span><span>% RDA</span>
            </div>
            <Row on={st === 0} done={st > 0}>
              <span className="flex items-baseline justify-between gap-2 text-[13px]">
                <span><b>Magnesium</b> <span className="text-muted">(as glycinate)</span></span>
                <span className="flex gap-4 tabular-nums"><b>400 mg</b><span className="w-8 text-right">95%</span></span>
              </span>
            </Row>
            <Row on={st === 0} done={st > 0}>
              <span className="flex items-baseline justify-between gap-2 text-[13px]">
                <b>L-theanine</b>
                <span className="flex gap-4 tabular-nums"><b>100 mg</b><span className="w-8 text-right">–</span></span>
              </span>
            </Row>
            <Row on={st === 3} done={st > 3} className="mt-1">
              <span className="flex flex-col gap-1.5">
                <span className="text-[11.5px] text-muted">Other ingredients: plant cellulose (capsule).</span>
                <span className="flex flex-wrap gap-1">
                  {['No added sugar', 'Gluten free', 'No artificial colours'].map((x) => (
                    <span key={x} className="flex items-center gap-1 rounded-chip border border-line bg-surface px-2 py-0.5 text-[10.5px] font-semibold">
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                      {x.replace(/^No /, '')}
                    </span>
                  ))}
                </span>
              </span>
            </Row>
            <div className="mt-2 grid grid-cols-2 gap-1.5 border-t border-line pt-2">
              <Row on={st === 1} done={st > 1} className="!px-2.5">
                <span className="flex items-center gap-2">
                  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="4" fill="#071009" />{[[3, 3], [15, 3], [3, 15]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width="8" height="8" rx="1" fill="#fff" /><rect x={x + 2} y={y + 2} width="4" height="4" fill="#071009" /></g>)}<rect x="16" y="16" width="3" height="3" fill="#fff" /><rect x="20" y="20" width="3" height="3" fill="#fff" /><rect x="16" y="21" width="2" height="2" fill="#fff" /></svg>
                  <span className="flex flex-col leading-tight">
                    <b className="text-[11.5px]">Lab report</b>
                    <span className="text-[10.5px] text-muted">Batch MG-2611</span>
                  </span>
                </span>
              </Row>
              <Row on={st === 2} done={st > 2} className="!px-2.5">
                <span className="flex items-center gap-2">
                  <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full border-2 border-[#2C4A22] text-[7.5px] font-black text-[#2C4A22]">GMP</span>
                  <span className="flex flex-col leading-tight">
                    <b className="text-[11.5px]">FSSAI licensed</b>
                    <span className="text-[10.5px] text-muted">Lic. no. on pack</span>
                  </span>
                </span>
              </Row>
            </div>
          </div>
          <div className={cn('absolute right-[6%] bottom-[2%] flex w-[260px] flex-col gap-1.5 rounded-[18px] bg-ink p-4 text-paper shadow-[0_24px_60px_rgba(7,16,9,.3)] transition-[opacity,translate] duration-500 lg:right-[10%]', st >= 4 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0')} aria-hidden="true">
            <span className="flex items-center justify-between text-[11px]">
              <span className="text-[#E3B25B]">★★★★★</span>
              <span className="rounded-chip bg-lime px-2 py-0.5 font-bold text-ink">Taking it 34 days</span>
            </span>
            <b className="text-[13.5px] leading-snug">“Easy to take, no aftertaste, and the refill always lands on time.”</b>
            <span className="text-[11px] text-subtle">Verified buyer · Pune</span>
          </div>
          <span className={cn('absolute top-[6%] left-[30%] flex items-center gap-2 rounded-chip bg-surface px-3 py-1.5 text-[12px] font-semibold shadow-[0_14px_34px_rgba(36,74,26,.14)] transition-[opacity,translate] duration-500', st >= 1 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0')} aria-hidden="true">
            <span className="flex size-5 items-center justify-center rounded-full bg-ink text-lime"><Check /></span>
            Independently lab tested
          </span>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 4. The subscription loop ---------- */

const LOOP = [
  { day: 'Day 1', t: 'How to take it', d: 'A short WhatsApp note on when and how to take each product.', who: 'AI CXO' },
  { day: 'Day 7', t: 'A quick check-in', d: 'One question on how it is going, with answers sent to you.', who: 'AI CXO' },
  { day: 'Day 24', t: 'Refill reminder', d: 'Skip, swap or ship now, in one tap.', who: 'AI CXO' },
  { day: 'Day 25', t: 'Ships before it runs out', d: 'Stock checked first. Low stock comes to you for approval.', who: 'AI COO' },
  { day: 'Day 30', t: 'Next month, same habit', d: 'A fresh jar arrives, the loop starts again.', who: '' },
];

function Loop() {
  const s = useScene(LOOP.length);
  return (
    <Scene scene={s} screens={3.2} label="The subscription loop" className="bg-[#0B1A0B] text-paper">
      <div className="mx-auto grid h-full max-w-page content-start gap-6 px-4 pt-[88px] pb-6 sm:content-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-4">
          <Eyebrow light>03 · SUBSCRIPTIONS</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(24px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            One order becomes <span className="text-lime">a monthly habit.</span>
          </h2>
          <div className="flex min-h-[96px] flex-col gap-1.5" aria-live="polite">
            <span className="self-start rounded-chip bg-lime px-2.5 py-1 text-[11px] font-bold text-ink">{LOOP[s.step].day}</span>
            <b className="text-[18px]">{LOOP[s.step].t}</b>
            <span className="max-w-[420px] text-[14.5px] leading-relaxed text-subtle">{LOOP[s.step].d}</span>
            {LOOP[s.step].who ? <span className="text-[12px] font-semibold text-lime">{LOOP[s.step].who} · runs it for you</span> : null}
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-[min(100%,calc(100svh-360px),460px)] lg:w-[min(100%,calc(100svh-200px),480px)]" aria-hidden="true">
          <span className="absolute inset-[8%] rounded-full border-2 border-dashed border-white/15" />
          <span className="sp-orbit absolute inset-[8%]"><span className="absolute top-0 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_24px_rgba(203,255,101,.8)]" /></span>
          {LOOP.map((l, i) => {
            const a = (i / LOOP.length) * 2 * Math.PI - Math.PI / 2;
            const on = i <= s.step;
            return (
              <span key={l.day} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1" style={{ left: `${50 + 42 * Math.cos(a)}%`, top: `${50 + 42 * Math.sin(a)}%` }}>
                <span className={cn('flex size-11 items-center justify-center rounded-full border-2 text-[10.5px] font-bold transition-colors duration-500', on ? 'border-lime bg-lime text-ink' : 'border-white/20 bg-[#0B1A0B] text-paper')}>{l.day.replace('Day ', 'D')}</span>
              </span>
            );
          })}
          <div className="absolute inset-[22%] overflow-hidden rounded-full border-4 border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/work/photos/tend-2.webp" alt="" width={600} height={600} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(7,16,9,.85))] px-3 pt-6 pb-[14%] text-center text-[12.5px] font-bold">Ships every 30 days</span>
          </div>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 5. Found in search and in AI answers ---------- */

function Answers() {
  const [tab, setTab] = useState<'google' | 'ai'>('ai');
  return (
    <section aria-label="Search and AI answers" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
        <div className="flex flex-col gap-5">
          <Eyebrow>04 · SEARCH & AI ANSWERS</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            When they ask, <span className="text-sage">you’re the answer.</span>
          </h2>
          <p className="m-0 max-w-[440px] text-[15px] leading-relaxed text-muted">Supplement buyers research first, on Google and now in ChatGPT and other assistants. We write ingredient and goal pages, and structure your product data, so both can find and quote you.</p>
          <div className="relative hidden h-[180px] overflow-hidden rounded-[22px] lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/work/photos/indian-supplement-brand-2.webp" alt="A shopper reading on her phone next to a weekly pill organiser" width={1200} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex gap-2" role="tablist" aria-label="Where the answer shows">
            {([['ai', 'AI assistant'], ['google', 'Google']] as const).map(([k, l]) => (
              <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn('h-10 cursor-pointer rounded-chip border px-4 text-[13.5px] font-semibold transition-colors', tab === k ? 'border-ink bg-ink text-paper' : 'border-line bg-surface hover:border-ink')}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-panel border border-line bg-surface p-[clamp(16px,2.6vw,28px)]" role="tabpanel">
          <div className="mb-4 flex items-center gap-3 rounded-chip border border-line bg-paper px-4 py-3 text-[14px]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            When should I take magnesium glycinate?
          </div>
          {tab === 'ai' ? (
            <div key="ai" className="bx-chat flex flex-col gap-3">
              <span className="flex items-start gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-lime">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /></svg>
                </span>
                <span className="text-[14.5px] leading-relaxed text-ink">Many people take it in the evening, often with food. Brands usually give a daily amount on the label, so follow the pack and ask a doctor if you take other medicines.</span>
              </span>
              <span className="ml-11 flex flex-wrap gap-2">
                <span className="flex items-center gap-2 rounded-chip border-[1.5px] border-ink bg-lime px-3 py-1.5 text-[12px] font-bold">
                  <span className="size-2 rounded-full bg-ink" /> yourbrand.com · Magnesium guide
                </span>
                <span className="rounded-chip border border-line px-3 py-1.5 text-[12px] font-semibold text-muted">2 more sources</span>
              </span>
            </div>
          ) : (
            <div key="g" className="bx-chat flex flex-col gap-2">
              <span className="text-[12px] text-muted">yourbrand.com › guides › magnesium</span>
              <b className="text-[17px] text-[#1A3EA8]">Magnesium glycinate: when and how to take it</b>
              <span className="text-[12.5px] text-[#C08A2E]">★★★★★ <span className="text-muted">Rated 4.8 · 1,240 reviews</span></span>
              <span className="text-[14px] leading-relaxed text-muted">A simple guide to timing, dose on the label and what to pair it with. Updated by our nutrition team.</span>
              <span className="mt-1 flex flex-col divide-y divide-line rounded-[14px] border border-line">
                {['Can I take it with my other supplements?', 'How long before I notice a difference?'].map((q) => (
                  <span key={q} className="flex items-center justify-between px-3.5 py-2.5 text-[13.5px]">{q}<span className="text-sage">+</span></span>
                ))}
              </span>
            </div>
          )}
          <p className="m-0 mt-4 text-[12px] text-muted">An illustration of the result we optimise for. No placement in search or AI answers is guaranteed.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Packages, questions and audit (shared kit) ---------- */

const PACKAGES: Pkg[] = [
  { k: 'store', name: 'Store Design & Dev', line: 'A Shopify store built around the daily habit and the label.', inc: ['Subscribe & save and bundles', 'Goal quiz and stack builder', 'Ingredient and lab-report pages', 'Fast, clear product pages'], time: '6–8 weeks', cta: 'Plan my store', href: serviceHref('3d-shopify-stores'), icon: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 13h6' },
  { k: 'performance', name: 'Performance', line: 'Meta and Google ads, written to stay within the rules.', inc: ['Meta and Google ad campaigns', 'Creator and expert-led creatives', 'Claim-checked ad copy', 'ROAS, CAC and payback reporting'], time: 'Live in 2 weeks', cta: 'Scale my ads', href: serviceHref('performance-marketing'), icon: 'M4 18l6-6 4 4 6-8M14 8h6v6' },
  { k: 'seo', name: 'SEO & AEO', line: 'Be the page Google and AI assistants quote for your ingredients.', inc: ['Ingredient and goal guides', 'FAQ and product structured data', 'Product data for AI answers', 'Monthly visibility report'], time: 'Ongoing', cta: 'Check my visibility', href: serviceHref('shopify-seo'), icon: 'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-3.5-3.5' },
  { k: 'ai', name: 'AI automation', line: 'Agents for refills, questions and stock, with your approval.', inc: ['How-to-take and check-in messages', 'Refill, skip and swap requests', 'Answers from your approved FAQs', 'Daily owner summary'], time: '2–4 weeks', cta: 'See the agents', href: serviceHref('ai-agents'), icon: 'M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 110 8 4 4 0 010-8z' },
  { k: 'funnel', name: 'Growth funnel', line: 'Quizzes and flows that turn a first order into a subscription.', inc: ['Quiz funnels that capture leads', 'Subscription offer at checkout', 'Refill and win-back flows', 'Loyalty and referral'], time: 'Live in 3 weeks', cta: 'Map my funnel', href: serviceHref('conversion-optimisation'), icon: 'M3 4h18l-7 8v6l-4 2v-8z' },
  { k: 'care', name: 'Store care & CRO', line: 'A monthly team that keeps the store fast, current and compliant.', inc: ['Speed and bug fixes', 'Marketplace and stock sync', 'Conversion tests every month', 'One project lead'], time: 'Monthly', cta: 'Talk about care', href: serviceHref('store-maintenance'), icon: 'M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z' },
];
const AUDIT = ['A 10-point review of your product, label and trust pages', 'Where shoppers drop off between ad, quiz and checkout', 'Your subscription and refill setup', 'The three fixes that will move revenue first'];
const CHALLENGES = ['Few repeat orders', 'Low conversion', 'Ad costs rising', 'Marketplace outsells our site'];

export function SupplementsExperience({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <>
      <Hero />
      <Stack />
      <Trust />
      <Loop />
      <Answers />
      <Packages industry="supplements" label="supplement" n="05" items={PACKAGES} note="Fixed scope and price for each, agreed before we start. Most supplement brands begin with one and add another within a few months." />
      <Questions industry="supplements" n="06" title={['What supplement founders', 'ask us first.']} items={faqs} />
      <Audit industry="supplements" label="supplement" n="07" bullets={AUDIT} challenges={CHALLENGES} tint="#E3EDD5" accent={HERB} />
    </>
  );
}
