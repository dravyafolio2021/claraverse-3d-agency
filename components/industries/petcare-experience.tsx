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

const NAVY = '#22304F';
const WARM = '#FBF1DC';

const Paw = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <ellipse cx="6" cy="9" rx="2.2" ry="2.8" />
    <ellipse cx="10" cy="5.5" rx="2.2" ry="2.8" />
    <ellipse cx="14.5" cy="5.5" rx="2.2" ry="2.8" />
    <ellipse cx="18.5" cy="9" rx="2.2" ry="2.8" />
    <path d="M12.2 11c-3.3 0-6.2 3.6-6.2 6.3 0 2.1 1.7 3 3.4 3 1.2 0 1.9-.6 2.8-.6s1.6.6 2.8.6c1.7 0 3.4-.9 3.4-3 0-2.7-2.9-6.3-6.2-6.3z" />
  </svg>
);

/** Food bag in the site's flat illustration style. `level` is 0–1. */
function Bag({ level, className }: { level: number; className?: string }) {
  const h = 150 * Math.max(0.04, level);
  return (
    <svg viewBox="0 0 160 220" className={className} aria-hidden="true">
      <defs>
        <clipPath id="pc-bag"><path d="M22 40h116l10 160a14 14 0 01-14 16H26a14 14 0 01-14-16z" /></clipPath>
      </defs>
      <path d="M22 40h116l10 160a14 14 0 01-14 16H26a14 14 0 01-14-16z" fill="#E9D3A8" />
      <g clipPath="url(#pc-bag)">
        <rect x="0" y={216 - h} width="160" height={h} fill="#B98546" opacity=".35" style={{ transition: 'y .5s, height .5s' }} />
      </g>
      <path d="M22 40h116l-6-24H28z" fill="#D8BC86" />
      <rect x="44" y="92" width="72" height="56" rx="10" fill={NAVY} />
      <g transform="translate(66 104) scale(1.2)" fill="#F6DD92">
        <ellipse cx="4" cy="6" rx="1.8" ry="2.2" /><ellipse cx="8" cy="3" rx="1.8" ry="2.2" /><ellipse cx="13" cy="3" rx="1.8" ry="2.2" /><ellipse cx="17" cy="6" rx="1.8" ry="2.2" />
        <path d="M10.5 8c-2.6 0-4.8 2.8-4.8 4.9 0 1.6 1.3 2.3 2.6 2.3.9 0 1.5-.5 2.2-.5s1.3.5 2.2.5c1.3 0 2.6-.7 2.6-2.3 0-2.1-2.2-4.9-4.8-4.9z" />
      </g>
    </svg>
  );
}

/* ---------- 1. Hero: the bag empties, the reorder is already on its way ---------- */

const GAUGE = [
  { days: 30, note: 'A fresh 6 kg bag, just opened', ship: 0 },
  { days: 21, note: 'Bruno eats about 320 g a day', ship: 0 },
  { days: 12, note: 'Under two weeks left', ship: 0 },
  { days: 5, note: 'Reorder sent to you on WhatsApp', ship: 1 },
  { days: 3, note: 'Approved. On its way', ship: 2 },
  { days: 30, note: 'Delivered before the last scoop', ship: 3 },
];
const SHIP = ['Reminder', 'Approved', 'On the way', 'Delivered'];

function Ring({ level }: { level: number }) {
  const r = 47;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" className="absolute -inset-[7%] h-[114%] w-[114%] -rotate-90" aria-hidden="true">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#EFE3C4" strokeWidth="2.4" />
      <circle cx="50" cy="50" r={r} fill="none" stroke={level < 0.25 ? '#C2552B' : '#C98F3E'} strokeWidth="2.4" strokeLinecap="round" strokeDasharray={`${c * level} ${c}`} style={{ transition: 'stroke-dasharray .7s cubic-bezier(.2,.7,.2,1), stroke .4s' }} />
      {Array.from({ length: 30 }, (_, i) => {
        const a = (i / 30) * 2 * Math.PI;
        return <circle key={i} cx={(50 + 51.5 * Math.cos(a)).toFixed(2)} cy={(50 + 51.5 * Math.sin(a)).toFixed(2)} r=".7" fill="#D9C79E" />;
      })}
    </svg>
  );
}

function Hero() {
  const s = useScene(GAUGE.length);
  const g = GAUGE[s.step];
  const low = g.days <= 5 && g.ship < 3;
  return (
    <Scene scene={s} screens={2.8} label="Petcare" className="bg-paper">
      <div className="xp-dots pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[-20%] left-1/2 size-[min(120vw,1100px)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#F6DD9266,transparent_62%)]" aria-hidden="true" />
      <div className="relative mx-auto flex h-full max-w-page flex-col items-center gap-4 px-4 pt-[100px] pb-5 text-center lg:gap-5 lg:pt-[108px]">
        <Eyebrow>INDUSTRIES · PETCARE</Eyebrow>
        <h1 className="m-0 max-w-[1100px] font-display text-[clamp(36px,6vw,84px)] leading-[0.98] font-semibold tracking-[-0.065em] text-balance">
          Keep every bowl <span style={{ color: '#B5771F' }}>full.</span>
        </h1>
        <p className="m-0 max-w-[560px] text-[clamp(15px,1.5vw,18px)] leading-relaxed text-muted">Shopify stores for pet food, treats and care brands. Built around each pet, with reorders that arrive before the bag runs out.</p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <StartProjectButton source="industry-petcare-hero" className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[14px] font-semibold text-paper">
            Plan my pet store <ArrowIcon className="text-lime" />
          </StartProjectButton>
          <a href="#petcare-audit" className="hidden min-h-12 items-center rounded-chip border border-ink/15 bg-surface px-5 text-[14px] font-semibold text-ink no-underline hover:border-ink sm:inline-flex">
            Free store audit
          </a>
        </div>

        <div className="relative mt-8 grid min-h-0 w-full flex-1 grid-cols-1 items-start lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-10">
          {/* Pet passport */}
          <div className="hidden justify-end lg:flex" aria-hidden="true">
            <div className="w-[260px] overflow-hidden rounded-[22px] bg-surface text-left shadow-[0_24px_60px_rgba(120,80,20,.14)]">
              <div className="flex items-center gap-2 px-4 py-3 text-paper" style={{ background: NAVY }}>
                <Paw className="size-4 text-[#F6DD92]" />
                <b className="text-[12px] tracking-[0.12em]">PET PROFILE</b>
                <span className="ml-auto rounded-chip bg-white/10 px-2 py-0.5 text-[10.5px] font-semibold">Verified</span>
              </div>
              <div className="flex flex-col gap-2.5 p-4">
                <span className="flex items-baseline justify-between">
                  <b className="font-display text-[24px] tracking-[-0.05em]">Bruno</b>
                  <span className="text-[12px] text-muted">4 yrs · 28 kg</span>
                </span>
                {[['Breed', 'Golden retriever'], ['Food', 'Adult kibble, 6 kg'], ['Avoids', 'Chicken'], ['Birthday', '14 March']].map(([k, v]) => (
                  <span key={k} className="flex justify-between border-t border-line pt-2 text-[12.5px]">
                    <span className="text-muted">{k}</span>
                    <b>{v}</b>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* The tag and its food ring */}
          <div className="relative mx-auto aspect-square h-[min(34svh,300px)] sm:h-[min(40svh,380px)] lg:h-[min(calc(100svh-500px),400px)]">
            <span className="absolute top-[-13%] left-1/2 size-[13%] -translate-x-1/2 rounded-full border-[5px] border-[#C9A25A]" aria-hidden="true" />
            <Ring level={g.days / 30} />
            <div className="pc-swing absolute inset-[3%] overflow-hidden rounded-full border-[8px] border-[#F6DD92] shadow-[0_30px_70px_rgba(120,80,20,.25)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/photos/fetch.webp" alt="A golden retriever next to a full food bowl" width={1200} height={1200} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <span className={cn('absolute -bottom-[6%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-chip py-1.5 pr-4 pl-1.5 whitespace-nowrap shadow-[0_14px_34px_rgba(7,16,9,.18)] transition-colors duration-500', low ? 'bg-[#C2552B] text-paper' : 'bg-ink text-paper')} aria-live="polite">
              <Bag level={g.days / 30} className="h-7 w-auto" />
              <b className="text-[13px] tabular-nums">{g.days} days of food left</b>
            </span>
          </div>

          {/* Autoship */}
          <div className="hidden lg:flex" aria-hidden="true">
            <div className="w-[270px] rounded-[22px] bg-surface p-4 text-left shadow-[0_24px_60px_rgba(120,80,20,.14)]">
              <span className="flex items-center justify-between">
                <b className="text-[12px] tracking-[0.12em] text-muted">AUTOSHIP</b>
                <span className={cn('rounded-chip px-2 py-0.5 text-[10.5px] font-bold transition-colors duration-500', g.ship === 3 ? 'bg-lime text-ink' : g.ship ? 'bg-[#FBF1DC] text-[#B5771F]' : 'bg-mint text-forest')}>{g.ship === 3 ? 'Delivered' : g.ship ? 'In progress' : 'Every 25 days'}</span>
              </span>
              <b className="mt-2 block text-[15px] leading-snug">{g.note}</b>
              <div className="relative mt-4 mb-1 h-8">
                <span className="absolute top-1/2 right-2 left-2 h-[3px] -translate-y-1/2 rounded-full bg-line" />
                <span className="absolute top-1/2 left-2 h-[3px] -translate-y-1/2 rounded-full transition-[width] duration-700" style={{ width: `calc(${(g.ship / 3) * 100}% - 16px)`, background: '#C98F3E' }} />
                {SHIP.map((x, i) => (
                  <span key={x} className={cn('absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors duration-500', i <= g.ship && s.step >= 3 ? 'border-[#C98F3E] bg-[#C98F3E]' : 'border-line-strong bg-surface')} style={{ left: `calc(8px + ${(i / 3) * 100}% - ${(i / 3) * 16}px)` }} />
                ))}
                <span className="absolute -top-3 -translate-x-1/2 transition-[left] duration-700" style={{ left: `calc(8px + ${(g.ship / 3) * 100}% - ${(g.ship / 3) * 16}px)`, opacity: s.step >= 3 ? 1 : 0.25 }}>
                  <svg width="26" height="18" viewBox="0 0 26 18" aria-hidden="true"><path d="M1 3h14v10H1zM15 6h5l4 4v3h-9z" fill={NAVY} /><circle cx="6" cy="14" r="2.6" fill="#F6DD92" stroke={NAVY} strokeWidth="1.4" /><circle cx="19" cy="14" r="2.6" fill="#F6DD92" stroke={NAVY} strokeWidth="1.4" /></svg>
                </span>
              </div>
              <span className="mt-1 flex justify-between text-[10.5px] font-semibold text-muted">
                {SHIP.map((x, i) => <span key={x} className={cn(i <= g.ship && s.step >= 3 && 'text-ink')}>{x}</span>)}
              </span>
              <span className={cn('mt-3 flex items-center gap-2 rounded-[12px] bg-paper p-2 text-[12px] transition-opacity duration-500', s.step >= 4 ? 'opacity-100' : 'opacity-0')}>
                <span className="flex size-6 items-center justify-center rounded-full bg-ink text-lime"><Check /></span>
                Dental chews added · ₹349
              </span>
            </div>
          </div>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 2. Pet profile builder ---------- */

const PETS = {
  dog: { weights: [5, 10, 20, 30, 40], ages: ['Puppy', 'Adult', 'Senior'], factor: [2.5, 1.6, 1.4], bag: 6, food: ['Puppy kibble', 'Adult kibble', 'Senior kibble'] },
  cat: { weights: [3, 4, 5, 6, 7], ages: ['Kitten', 'Adult', 'Senior'], factor: [2.0, 1.2, 1.1], bag: 3, food: ['Kitten dry food', 'Adult dry food', 'Senior dry food'] },
};

function Profile() {
  const [kind, setKind] = useState<'dog' | 'cat'>('dog');
  const [w, setW] = useState(3);
  const [age, setAge] = useState(1);
  const P = PETS[kind];
  const kg = P.weights[w];
  const grams = Math.round((70 * Math.pow(kg, 0.75) * P.factor[age]) / 3.6);
  const days = Math.floor((P.bag * 1000) / grams);
  const name = kind === 'dog' ? 'Bruno' : 'Miso';
  return (
    <section aria-label="Pet profile" className="gutter mx-auto max-w-page py-[clamp(88px,11vw,144px)]">
      <div className="grid overflow-hidden rounded-panel lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]" style={{ background: WARM }}>
        <div className="flex flex-col gap-5 p-[clamp(22px,4vw,48px)]">
          <Eyebrow>01 · PET PROFILES</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,42px)] leading-[1.04] font-semibold tracking-[-0.055em]">
            Shop for the pet, <span className="text-sage">not the catalogue.</span>
          </h2>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-muted">1 · Who are we shopping for?</span>
            <div className="flex gap-2" role="group" aria-label="Pet">
              {(['dog', 'cat'] as const).map((k) => (
                <button key={k} type="button" aria-pressed={kind === k} onClick={() => (setKind(k), setW(k === 'dog' ? 3 : 1))} className={cn('flex h-11 cursor-pointer items-center gap-2 rounded-chip border px-5 text-[14px] font-semibold capitalize transition-colors', kind === k ? 'border-ink bg-ink text-paper' : 'border-[#E5D3AE] bg-surface hover:border-ink')}>
                  <Paw className="size-4" /> A {k}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-muted">2 · Weight</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Weight">
              {P.weights.map((x, i) => (
                <button key={x} type="button" aria-pressed={w === i} onClick={() => setW(i)} className={cn('h-10 w-16 cursor-pointer rounded-chip border text-[13px] font-semibold transition-colors', w === i ? 'border-ink bg-ink text-paper' : 'border-[#E5D3AE] bg-surface hover:border-ink')}>
                  {x} kg
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-muted">3 · Life stage</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Life stage">
              {P.ages.map((x, i) => (
                <button key={x} type="button" aria-pressed={age === i} onClick={() => setAge(i)} className={cn('h-10 cursor-pointer rounded-chip border px-4 text-[13px] font-semibold transition-colors', age === i ? 'border-ink bg-ink text-paper' : 'border-[#E5D3AE] bg-surface hover:border-ink')}>
                  {x}
                </button>
              ))}
            </div>
          </div>
          <StartProjectButton source="industry-petcare-profiles" className="mt-1 inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-chip border-0 bg-ink px-5 text-[13.5px] font-semibold text-paper">
            Want pet profiles on your store? <ArrowIcon size={14} className="text-lime" />
          </StartProjectButton>
        </div>
        <div className="flex items-center justify-center p-[clamp(16px,3vw,40px)] lg:pl-0">
          <div className="w-full max-w-[420px] overflow-hidden rounded-[24px] bg-surface shadow-[0_30px_70px_rgba(120,80,20,.18)]" aria-live="polite">
            <div className="flex items-center gap-3 px-5 py-4 text-paper" style={{ background: NAVY }}>
              <span className="flex size-11 items-center justify-center rounded-full bg-[#F6DD92] text-[#22304F]"><Paw className="size-6" /></span>
              <span className="flex flex-col">
                <span className="text-[11px] font-semibold text-paper/70">Shopping for</span>
                <b className="font-display text-[19px] tracking-[-0.04em]">{name} · {P.ages[age].toLowerCase()} · {kg} kg</b>
              </span>
            </div>
            <div className="flex flex-col gap-3 p-5">
              <div className="flex items-center gap-4 rounded-[16px] bg-paper p-3">
                <Bag level={1} className="h-16 w-auto shrink-0" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[11px] font-bold tracking-[0.08em] uppercase" style={{ color: '#B5771F' }}>Picked for {name}</span>
                  <b className="text-[15px]">{P.food[age]}, {P.bag} kg</b>
                  <span className="text-[12.5px] text-muted">About {grams} g a day</span>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span className="flex flex-col rounded-[14px] border border-line p-3">
                  <span className="text-[11px] font-semibold text-muted">A bag lasts</span>
                  <b className="font-display text-[22px] tracking-[-0.04em] tabular-nums">{days} days</b>
                </span>
                <span className="flex flex-col rounded-[14px] border border-line p-3">
                  <span className="text-[11px] font-semibold text-muted">Autoship every</span>
                  <b className="font-display text-[22px] tracking-[-0.04em] tabular-nums">{Math.max(7, days - 4)} days</b>
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(kind === 'dog' ? ['Dental chews', 'Joint care', 'Large-breed toys'] : ['Hairball treats', 'Clumping litter', 'Scratch toys']).map((t) => (
                  <span key={t} className="rounded-chip bg-mint px-2.5 py-1 text-[12px] font-semibold text-forest">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="m-0 mt-3 px-1 text-[12px] text-muted">An example plan. On your store, portions come from your own feeding guides.</p>
    </section>
  );
}

/* ---------- 3. Reorders on WhatsApp ---------- */

const CHAT: { me: boolean; t: string; img?: boolean }[] = [
  { me: false, t: 'Bruno’s food runs out in about 5 days. Send the usual 6 kg adult kibble?' },
  { me: true, t: 'Yes please' },
  { me: false, t: 'Done, it arrives Thursday. Add his dental chews too? ₹349' },
  { me: true, t: 'Add them' },
  { me: false, t: 'Added. ₹2,648 in total. Pay by UPI or cash on delivery?' },
  { me: true, t: 'UPI' },
  { me: false, t: 'Paid. Bruno’s bowl is covered for another month.' },
  { me: true, t: 'It’s here! He found it before I did', img: true },
];
const CHAT_POINTS = ['Reminders timed to each pet’s portion', 'Reorder, add-ons and payment in one chat', 'Delay, skip or change size anytime'];

function Reorder() {
  const s = useScene(CHAT.length);
  return (
    <Scene scene={s} screens={3.4} label="Reorders on WhatsApp" className="text-ink">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,#f6dd92,#efbd62 60%,#e4a64a)' }} aria-hidden="true" />
      <div className="relative mx-auto grid h-full max-w-page content-start gap-5 px-4 pt-[84px] pb-6 sm:content-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-3 lg:gap-5">
          <Eyebrow>02 · REORDERS</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(24px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            The reorder happens <span style={{ color: NAVY }}>in one chat.</span>
          </h2>
          <ul className="m-0 hidden list-none flex-col gap-2.5 p-0 sm:flex">
            {CHAT_POINTS.map((x) => (
              <li key={x} className="flex items-start gap-3 text-[15px]">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-lime"><Check /></span>
                {x}
              </li>
            ))}
          </ul>
          <span className="hidden items-center gap-2 text-[13px] font-semibold sm:flex">
            <span className="rounded-chip bg-ink px-2.5 py-1 text-[11px] font-bold text-lime">AI CXO</span> sends and handles every message, you see the summary.
          </span>
        </div>
        <div className="mx-auto flex h-[min(64svh,560px)] w-[min(100%,340px)] flex-col overflow-hidden rounded-[34px] border-[7px] border-ink bg-[#EFE7DA] shadow-[0_40px_90px_rgba(80,50,10,.3)]" aria-hidden="true">
          <div className="flex items-center gap-2.5 px-4 py-3 text-paper" style={{ background: '#1F5C4A' }}>
            <span className="flex size-8 items-center justify-center rounded-full bg-[#F6DD92] text-[#22304F]"><Paw className="size-4" /></span>
            <span className="flex flex-col">
              <b className="text-[13px]">Your store</b>
              <span className="text-[10.5px] text-paper/70">Business account</span>
            </span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden p-3">
            {CHAT.map((m, i) => (
              <span key={i} className={cn('max-w-[82%] rounded-[14px] px-3 py-2 text-[12.5px] leading-snug shadow-sm transition-[opacity,translate] duration-500', m.me ? 'self-end rounded-br-[4px] bg-[#D8F5C6]' : 'self-start rounded-bl-[4px] bg-surface', m.img && 'flex w-[72%] flex-col gap-1.5 p-1.5 pb-2', i <= s.step ? 'translate-y-0 opacity-100' : 'hidden translate-y-2 opacity-0')}>
                {m.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src="/work/photos/fetch-1.webp" alt="" width={600} height={600} loading="lazy" className="aspect-[4/3] w-full rounded-[10px] object-cover" />
                ) : null}
                <span className={m.img ? 'px-1.5' : ''}>{m.t}</span>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 bg-surface px-3 py-2.5">
            <span className="h-8 flex-1 rounded-chip bg-paper" />
            <span className="flex size-8 items-center justify-center rounded-full text-paper" style={{ background: '#1F5C4A' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20l18-8L3 4v6l12 2-12 2z" /></svg>
            </span>
          </div>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 4. The pet parent club ---------- */

const CLUB = [
  { t: 'Birthday boxes', d: 'Each pet’s birthday on file, with a treat box offer a week before.', art: 'gift' },
  { t: 'Paw points', d: 'Points on every reorder, redeemed on treats and toys.', art: 'points' },
  { t: 'Reviews with photos', d: 'Pet parents post their pet with the product. Shoppers trust that most.', art: 'photo' },
];

function ClubArt({ art }: { art: string }) {
  if (art === 'gift')
    return (
      <svg viewBox="0 0 200 140" className="h-full w-auto" aria-hidden="true">
        <rect x="56" y="58" width="88" height="64" rx="8" fill={NAVY} />
        <rect x="50" y="44" width="100" height="22" rx="6" fill="#33446B" />
        <rect x="94" y="44" width="12" height="78" fill="#F6DD92" />
        <path d="M100 44c-8-18-30-18-28-4 2 10 20 6 28 4zM100 44c8-18 30-18 28-4-2 10-20 6-28 4z" fill="#F6DD92" />
        <g transform="translate(140 18)" fill="#B5771F" opacity=".8"><circle cx="0" cy="0" r="4" /><circle cx="14" cy="10" r="3" /></g>
      </svg>
    );
  if (art === 'points')
    return (
      <svg viewBox="0 0 200 140" className="h-full w-auto" aria-hidden="true">
        <circle cx="100" cy="72" r="46" fill="#F6DD92" stroke="#B5771F" strokeWidth="6" />
        <g transform="translate(78 48) scale(1.9)" fill="#B5771F">
          <ellipse cx="4" cy="6" rx="1.8" ry="2.2" /><ellipse cx="8" cy="3" rx="1.8" ry="2.2" /><ellipse cx="13" cy="3" rx="1.8" ry="2.2" /><ellipse cx="17" cy="6" rx="1.8" ry="2.2" />
          <path d="M10.5 8c-2.6 0-4.8 2.8-4.8 4.9 0 1.6 1.3 2.3 2.6 2.3.9 0 1.5-.5 2.2-.5s1.3.5 2.2.5c1.3 0 2.6-.7 2.6-2.3 0-2.1-2.2-4.9-4.8-4.9z" />
        </g>
        <rect x="132" y="22" width="52" height="24" rx="12" fill={NAVY} /><text x="158" y="39" textAnchor="middle" fontSize="12" fontWeight="700" fill="#CBFF65" fontFamily="inherit">+120</text>
      </svg>
    );
  return (
    <svg viewBox="0 0 200 140" className="h-full w-auto" aria-hidden="true">
      <rect x="44" y="20" width="112" height="104" rx="10" fill="#fff" stroke="#E5D3AE" strokeWidth="3" />
      <rect x="54" y="30" width="92" height="64" rx="6" fill="#F6DD92" />
      <circle cx="100" cy="62" r="18" fill="#C98F3E" />
      <path d="M86 50l-6-12 14 8M114 50l6-12-14 8" fill="#C98F3E" />
      <circle cx="94" cy="60" r="2" fill="#22304F" /><circle cx="106" cy="60" r="2" fill="#22304F" /><ellipse cx="100" cy="67" rx="3" ry="2" fill="#22304F" />
      <text x="100" y="114" textAnchor="middle" fontSize="11" fill="#B5771F" fontFamily="inherit">★★★★★</text>
    </svg>
  );
}

function Club() {
  return (
    <section aria-label="Pet parent club" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="mb-[clamp(24px,3.4vw,40px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-col gap-4">
          <Eyebrow>03 · LOYALTY</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Pet parents love a club. <span className="text-sage">Give them one.</span>
          </h2>
        </div>
        <p className="m-0 max-w-[380px] text-[15px] leading-relaxed text-muted">Pet owners buy for the same pet for years. Birthdays, points and photo reviews keep them buying from you, not a marketplace.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {CLUB.map((c, i) => (
          <article key={c.t} className="group flex flex-col overflow-hidden rounded-card border border-line bg-surface">
            <div className="relative flex h-[170px] items-center justify-center overflow-hidden" style={{ background: i === 1 ? NAVY : WARM }}>
              {c.art === 'gift' ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/work/photos/fetch-2.webp" alt="" width={800} height={600} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              ) : (
                <span className="flex h-full items-center transition-transform duration-500 group-hover:scale-[1.04]"><ClubArt art={c.art} /></span>
              )}
            </div>
            <div className="flex flex-col gap-1.5 p-5">
              <b className="font-display text-[20px] tracking-[-0.045em]">{c.t}</b>
              <span className="text-[14px] leading-relaxed text-muted">{c.d}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 5. Packages, questions and audit (shared kit) ---------- */

const PACKAGES: Pkg[] = [
  { k: 'store', name: 'Store Design & Dev', line: 'A Shopify store built around each pet and every reorder.', inc: ['Pet profiles and shop by pet', 'Autoship and bundles', 'Feeding and size guides', 'Fast, simple reorder pages'], time: '6–8 weeks', cta: 'Plan my store', href: serviceHref('3d-shopify-stores'), icon: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 13h6' },
  { k: 'performance', name: 'Performance', line: 'Meta and Google ads that find pet parents and bring them back.', inc: ['Meta and Google ad campaigns', 'Pet creator and UGC creatives', 'Catalogue and reorder ads', 'ROAS and CAC reporting'], time: 'Live in 2 weeks', cta: 'Scale my ads', href: serviceHref('performance-marketing'), icon: 'M4 18l6-6 4 4 6-8M14 8h6v6' },
  { k: 'seo', name: 'SEO & AEO', line: 'Be found for breed and care questions, on Google and in AI answers.', inc: ['Breed and care guides', 'Product data for Google Shopping', 'Product data for AI answers', 'Monthly visibility report'], time: 'Ongoing', cta: 'Check my visibility', href: serviceHref('shopify-seo'), icon: 'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-3.5-3.5' },
  { k: 'ai', name: 'AI automation', line: 'Agents for reorders, questions and stock, with your approval.', inc: ['WhatsApp reorder reminders', 'Order and delivery questions', 'Stock alerts for fast movers', 'Daily owner summary'], time: '2–4 weeks', cta: 'See the agents', href: serviceHref('ai-agents'), icon: 'M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 110 8 4 4 0 010-8z' },
  { k: 'funnel', name: 'Growth funnel', line: 'Offers and flows that turn a first bag into autoship.', inc: ['First-order and trial packs', 'Autoship offer at checkout', 'Birthday and win-back flows', 'Paw points and referrals'], time: 'Live in 3 weeks', cta: 'Map my funnel', href: serviceHref('conversion-optimisation'), icon: 'M3 4h18l-7 8v6l-4 2v-8z' },
  { k: 'care', name: 'Store care & CRO', line: 'A monthly team that keeps the store fast and stocked.', inc: ['Speed and bug fixes', 'Marketplace and stock sync', 'Conversion tests every month', 'One project lead'], time: 'Monthly', cta: 'Talk about care', href: serviceHref('store-maintenance'), icon: 'M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6z' },
];
const AUDIT = ['A 10-point review of your shop-by-pet and product pages', 'Where shoppers drop off between ad, product and checkout', 'Your autoship, reorder and COD setup', 'The three fixes that will move revenue first'];
const CHALLENGES = ['Few repeat orders', 'Customers buy on marketplaces', 'Low conversion', 'Shipping heavy bags'];

export function PetcareExperience({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <>
      <Hero />
      <Profile />
      <Reorder />
      <Club />
      <Packages industry="petcare" label="petcare" n="04" items={PACKAGES} note="Fixed scope and price for each, agreed before we start. Most pet brands begin with one and add another within a few months." />
      <Questions industry="petcare" n="05" title={['What pet brand founders', 'ask us first.']} items={faqs} />
      <Audit industry="petcare" label="petcare" n="06" bullets={AUDIT} challenges={CHALLENGES} tint={WARM} accent="#B5771F" />
    </>
  );
}
