'use client';

import { useEffect, useRef, useState } from 'react';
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

function DogFace({ stage }: { stage: number }) {
  const senior = stage === 2;
  const pup = stage === 0;
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <ellipse cx="46" cy="92" rx="26" ry="50" fill="#A86F33" transform="rotate(18 46 92)" />
      <ellipse cx="154" cy="92" rx="26" ry="50" fill="#A86F33" transform="rotate(-18 154 92)" />
      <circle cx="100" cy="96" r="62" fill="#D9A45B" />
      <ellipse cx="100" cy="128" rx="38" ry="30" fill={senior ? '#EDE6DA' : '#F3D9A8'} />
      {senior ? <><path d="M68 74q12-8 24 0" stroke="#EDE6DA" strokeWidth="6" strokeLinecap="round" fill="none" /><path d="M108 74q12-8 24 0" stroke="#EDE6DA" strokeWidth="6" strokeLinecap="round" fill="none" /></> : null}
      <circle cx="78" cy="92" r={pup ? 10 : 8} fill="#22304F" /><circle cx="122" cy="92" r={pup ? 10 : 8} fill="#22304F" />
      <circle cx="81" cy="89" r={pup ? 3.5 : 2.6} fill="#fff" /><circle cx="125" cy="89" r={pup ? 3.5 : 2.6} fill="#fff" />
      <ellipse cx="100" cy="116" rx="13" ry="9" fill="#22304F" />
      <path d="M100 125v8M88 134q12 10 24 0" stroke="#22304F" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M93 138q7 16 14 0z" fill="#E77F8B" />
      <path d="M52 156q48 22 96 0l-4 12q-44 18-88 0z" fill={NAVY} />
      <circle cx="100" cy="176" r="10" fill="#F6DD92" stroke="#C9A25A" strokeWidth="2" />
    </svg>
  );
}

function CatFace({ stage }: { stage: number }) {
  const senior = stage === 2;
  const kit = stage === 0;
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <path d="M44 40l18 56 40-30z" fill="#D98B3F" /><path d="M156 40l-18 56-40-30z" fill="#D98B3F" />
      <path d="M52 56l12 32 22-16z" fill="#F2B9A0" /><path d="M148 56l-12 32-22-16z" fill="#F2B9A0" />
      <circle cx="100" cy="104" r="60" fill="#E6A15A" />
      <path d="M86 52l4 18M100 48v20M114 52l-4 18" stroke="#C9783A" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="100" cy="132" rx="30" ry="22" fill={senior ? '#EDE6DA' : '#F7E2C4'} />
      <ellipse cx="78" cy="100" rx={kit ? 11 : 9} ry={kit ? 12 : 10} fill="#7BAE4B" /><ellipse cx="122" cy="100" rx={kit ? 11 : 9} ry={kit ? 12 : 10} fill="#7BAE4B" />
      <ellipse cx="78" cy="100" rx="2.6" ry="8" fill="#22304F" /><ellipse cx="122" cy="100" rx="2.6" ry="8" fill="#22304F" />
      <path d="M94 120h12l-6 7z" fill="#E77F8B" />
      <path d="M100 127v6M90 136q10 6 20 0" stroke="#22304F" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M40 120l34 6M40 134l34 2M160 120l-34 6M160 134l-34 2" stroke="#8A6A4A" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M58 160q42 18 84 0l-3 10q-39 14-78 0z" fill={NAVY} />
      <circle cx="100" cy="176" r="9" fill="#F6DD92" stroke="#C9A25A" strokeWidth="2" />
    </svg>
  );
}

const PETS = {
  dog: { weights: [5, 10, 20, 30, 40], ages: ['Puppy', 'Adult', 'Senior'], factor: [2.5, 1.6, 1.4], food: ['Puppy kibble', 'Adult kibble', 'Senior kibble'], extras: [['Dental chews', 349], ['Joint care', 599]] as [string, number][], name: 'Bruno' },
  cat: { weights: [3, 4, 5, 6, 7], ages: ['Kitten', 'Adult', 'Senior'], factor: [2.0, 1.2, 1.1], food: ['Kitten dry food', 'Adult dry food', 'Senior dry food'], extras: [['Hairball treats', 249], ['Clumping litter', 449]] as [string, number][], name: 'Miso' },
};

function Profile() {
  const [kind, setKind] = useState<'dog' | 'cat'>('dog');
  const [w, setW] = useState(3);
  const [age, setAge] = useState(1);
  const [name, setName] = useState('Bruno');
  const P = PETS[kind];
  const kg = P.weights[w];
  const grams = Math.round((70 * Math.pow(kg, 0.75) * P.factor[age]) / 3.6);
  const bag = kind === 'cat' ? 3 : kg >= 20 ? 12 : kg >= 10 ? 6 : 3;
  const days = Math.floor((bag * 1000) / grams);
  const price = kind === 'cat' ? 1290 : bag === 12 ? 3299 : bag === 6 ? 1799 : 999;
  const who = name.trim() || P.name;
  const size = kind === 'cat' ? 'Cat' : kg >= 30 ? 'Large breed' : kg >= 15 ? 'Medium breed' : 'Small breed';
  const scale = 0.62 + (w / (P.weights.length - 1)) * 0.38;
  const pick = (k: 'dog' | 'cat') => (setKind(k), setW(k === 'dog' ? 3 : 1), setName(PETS[k].name));

  return (
    <section aria-label="Pet profile" className="gutter mx-auto max-w-page py-[clamp(88px,11vw,144px)]">
      <div className="mb-[clamp(24px,3.4vw,40px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-col gap-4">
          <Eyebrow>01 · PET PROFILES</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Shop for the pet, <span className="text-sage">not the catalogue.</span>
          </h2>
        </div>
        <p className="m-0 max-w-[380px] text-[15px] leading-relaxed text-muted">Every pet gets a profile. The store then shows the right food, the right portion and the right add-ons. Build one.</p>
      </div>

      <div className="grid overflow-hidden rounded-panel border border-[#EADBB8] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" style={{ background: WARM }}>
        <div className="flex flex-col gap-5 p-[clamp(20px,3.4vw,40px)]">
          <div className="grid grid-cols-2 gap-2.5" role="group" aria-label="Pet">
            {(['dog', 'cat'] as const).map((k) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => pick(k)} className={cn('flex cursor-pointer items-center gap-3 rounded-[18px] border-2 bg-surface p-2.5 text-left transition-colors', kind === k ? 'border-ink' : 'border-transparent hover:border-[#E5D3AE]')}>
                <span className="size-12 shrink-0">{k === 'dog' ? <DogFace stage={1} /> : <CatFace stage={1} />}</span>
                <b className="text-[15px] capitalize">A {k}</b>
              </button>
            ))}
          </div>
          <label className="flex flex-col gap-1.5 text-[12px] font-semibold text-muted">
            Their name
            <input value={name} maxLength={12} onChange={(e) => setName(e.target.value)} className="h-12 rounded-[14px] border-[1.5px] border-[#E5D3AE] bg-surface px-4 font-display text-[18px] font-semibold tracking-[-0.03em] text-ink outline-none focus:border-ink" />
          </label>
          <div className="flex flex-col gap-2">
            <span className="flex justify-between text-[12px] font-semibold text-muted"><span>Weight</span><b className="text-ink tabular-nums">{kg} kg</b></span>
            <input type="range" min={0} max={P.weights.length - 1} step={1} value={w} onChange={(e) => setW(+e.target.value)} aria-label="Weight" className="pc-range w-full" />
            <span className="flex justify-between text-[11px] text-muted">{P.weights.map((x) => <span key={x}>{x}</span>)}</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-muted">Life stage</span>
            <div className="grid grid-cols-3 gap-1 rounded-chip bg-surface p-1" role="group" aria-label="Life stage">
              {P.ages.map((x, i) => (
                <button key={x} type="button" aria-pressed={age === i} onClick={() => setAge(i)} className={cn('h-9 cursor-pointer rounded-chip border-0 text-[13px] font-semibold transition-colors', age === i ? 'bg-ink text-paper' : 'bg-transparent text-muted hover:text-ink')}>{x}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex flex-col gap-4 bg-surface/60 p-[clamp(20px,3.4vw,40px)]" aria-live="polite">
          <div className="flex items-center gap-5">
            <div className="relative flex size-[clamp(120px,14vw,170px)] shrink-0 items-end justify-center rounded-full bg-[radial-gradient(circle_at_50%_60%,#F6DD92,#FBF1DC_70%)]">
              <span className="block size-full transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)]" style={{ transform: `scale(${scale})`, transformOrigin: '50% 90%' }}>
                {kind === 'dog' ? <DogFace stage={age} /> : <CatFace stage={age} />}
              </span>
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <span className="self-start rounded-chip px-2.5 py-1 text-[11px] font-bold text-paper" style={{ background: NAVY }}>{size} · {P.ages[age]}</span>
              <b className="truncate font-display text-[clamp(26px,3vw,38px)] leading-none tracking-[-0.055em]">{who}</b>
              <span className="text-[14px] text-muted">{P.food[age]} · about <b className="text-ink tabular-nums">{grams} g</b> a day</span>
            </div>
          </div>

          <div className="rounded-[20px] bg-surface p-4 shadow-[0_20px_50px_rgba(120,80,20,.12)]">
            <span className="mb-3 flex items-center justify-between">
              <b className="text-[13px]">Picked for {who}</b>
              <span className="rounded-chip bg-mint px-2.5 py-1 text-[11px] font-bold text-forest">Autoship every {Math.max(7, days - 3)} days</span>
            </span>
            <div className="grid grid-cols-3 gap-2">
              <span className="flex flex-col gap-1.5 rounded-[14px] bg-paper p-2.5">
                <span className="flex h-16 items-center justify-center"><Bag level={1} className="h-full w-auto" /></span>
                <b className="text-[12px] leading-tight">{P.food[age]}, {bag} kg</b>
                <span className="text-[11.5px] text-muted">₹{price.toLocaleString('en-IN')} · lasts {days} days</span>
              </span>
              {P.extras.map(([t, p]) => (
                <span key={t} className="flex flex-col gap-1.5 rounded-[14px] bg-paper p-2.5">
                  <span className="flex h-16 items-center justify-center text-[#B5771F]"><Paw className="size-9" /></span>
                  <b className="text-[12px] leading-tight">{t}</b>
                  <span className="text-[11.5px] text-muted">₹{p}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[12px] text-muted">An example plan. Portions come from your own feeding guides.</span>
            <StartProjectButton source="industry-petcare-profiles" className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-chip border-0 bg-ink px-5 text-[13.5px] font-semibold text-paper">
              Pet profiles for my store <ArrowIcon size={14} className="text-lime" />
            </StartProjectButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Reorders on WhatsApp: tap through it ---------- */

type Msg = { me?: boolean; t: string };
type Node = { bot: string; replies: { t: string; to: string; log?: string }[] };
const FLOW: Record<string, Node> = {
  start: { bot: 'Bruno’s food runs out in about 5 days. Send the usual 12 kg adult kibble? ₹3,299', replies: [{ t: 'Ship now', to: 'addon', log: 'Order #4821 created' }, { t: 'Delay a week', to: 'delayed', log: 'Reminder moved by 7 days' }, { t: 'Change size', to: 'size' }] },
  delayed: { bot: 'Done. I’ll check in again next Friday. Want it sooner?', replies: [{ t: 'Ship now instead', to: 'addon', log: 'Order #4821 created' }] },
  size: { bot: 'Which bag size from now on?', replies: [{ t: '6 kg', to: 'addon', log: 'Size changed to 6 kg · order #4821' }, { t: '20 kg', to: 'addon', log: 'Size changed to 20 kg · order #4821' }] },
  addon: { bot: 'On its way, arriving Thursday. Add his dental chews too? ₹349', replies: [{ t: 'Add chews', to: 'pay', log: 'Dental chews added' }, { t: 'No thanks', to: 'pay' }] },
  pay: { bot: 'Pay by UPI now, or cash on delivery?', replies: [{ t: 'UPI', to: 'done', log: 'Paid by UPI' }, { t: 'Cash on delivery', to: 'done', log: 'COD confirmed on WhatsApp' }] },
  done: { bot: 'All set. Bruno’s bowl is covered for another month.', replies: [] },
};

function Reorder() {
  const [node, setNode] = useState('start');
  const [msgs, setMsgs] = useState<Msg[]>([{ t: FLOW.start.bot }]);
  const [log, setLog] = useState<string[]>(['Bag running low · reminder sent']);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' });
  }, [msgs]);
  const reply = (r: Node['replies'][number]) => {
    const n = FLOW[r.to];
    setMsgs((m) => [...m, { me: true, t: r.t }, { t: n.bot }]);
    if (r.log) setLog((l) => [...l, r.log as string]);
    if (r.to === 'done') setLog((l) => [...l, 'Next reminder set for day 25']);
    setNode(r.to);
  };
  const reset = () => (setNode('start'), setMsgs([{ t: FLOW.start.bot }]), setLog(['Bag running low · reminder sent']));
  const cur = FLOW[node];

  return (
    <section aria-label="Reorders on WhatsApp" className="relative overflow-hidden py-[clamp(88px,11vw,144px)]" style={{ background: 'linear-gradient(160deg,#f6dd92,#efbd62 60%,#e4a64a)' }}>
      <div className="gutter mx-auto grid max-w-page gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>02 · REORDERS</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            The reorder happens <span style={{ color: NAVY }}>in one chat.</span>
          </h2>
          <p className="m-0 max-w-[440px] text-[15px] leading-relaxed text-ink/75">No app, no login, no hunting for the product. Tap through it as Bruno’s owner, and watch what your store does behind the chat.</p>
          <div className="rounded-[22px] bg-ink p-4 text-paper shadow-[0_24px_60px_rgba(80,50,10,.25)]">
            <span className="mb-3 flex items-center justify-between">
              <b className="text-[12px] tracking-[0.12em] text-subtle">BEHIND THE CHAT</b>
              <span className="rounded-chip bg-lime px-2 py-0.5 text-[10.5px] font-bold text-ink">AI CXO</span>
            </span>
            <ol className="m-0 flex list-none flex-col gap-2 p-0" aria-live="polite">
              {log.map((l, i) => (
                <li key={`${l}${i}`} className="bx-chat flex items-center gap-2.5 text-[13.5px]">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink"><Check /></span>
                  {l}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mx-auto flex h-[560px] w-[min(100%,360px)] flex-col overflow-hidden rounded-[36px] border-[7px] border-ink bg-[#EFE7DA] shadow-[0_40px_90px_rgba(80,50,10,.3)]">
          <div className="flex items-center gap-2.5 px-4 py-3 text-paper" style={{ background: '#1F5C4A' }}>
            <span className="flex size-8 items-center justify-center rounded-full bg-[#F6DD92] text-[#22304F]"><Paw className="size-4" /></span>
            <span className="flex flex-col">
              <b className="text-[13px]">Your store</b>
              <span className="text-[10.5px] text-paper/70">Business account · replies instantly</span>
            </span>
          </div>
          <div ref={box} data-lenis-prevent className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-3 [scrollbar-width:none]">
            <span className="mx-auto rounded-chip bg-white/70 px-2.5 py-0.5 text-[10.5px] text-muted">Today</span>
            {msgs.map((m, i) => (
              <span key={i} className={cn('bx-chat max-w-[82%] rounded-[14px] px-3 py-2 text-[13px] leading-snug shadow-sm', m.me ? 'self-end rounded-br-[4px] bg-[#D8F5C6]' : 'self-start rounded-bl-[4px] bg-surface')}>{m.t}</span>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-black/5 bg-surface p-3">
            {cur.replies.length ? (
              cur.replies.map((r) => (
                <button key={r.t} type="button" onClick={() => reply(r)} className="h-9 cursor-pointer rounded-chip border-[1.5px] border-[#1F5C4A] bg-surface px-3.5 text-[12.5px] font-semibold text-[#1F5C4A] transition-colors hover:bg-[#1F5C4A] hover:text-paper">
                  {r.t}
                </button>
              ))
            ) : (
              <button type="button" onClick={reset} className="h-9 cursor-pointer rounded-chip border-0 bg-ink px-4 text-[12.5px] font-semibold text-paper">Try another path</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. The pet parent club ---------- */

function Club() {
  const pts = 1240;
  return (
    <section aria-label="Pet parent club" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="mb-[clamp(24px,3.4vw,40px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-col gap-4">
          <Eyebrow>03 · LOYALTY</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Pet parents love a club. <span className="text-sage">Give them one.</span>
          </h2>
        </div>
        <p className="m-0 max-w-[380px] text-[15px] leading-relaxed text-muted">Pet owners buy for the same pet for years. Points, birthdays, care reminders and photo reviews keep them with you, not a marketplace.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
        <article className="flex flex-col gap-5 rounded-panel p-6 text-paper lg:row-span-2" style={{ background: NAVY }}>
          <span className="flex items-center justify-between">
            <span className="flex items-center gap-2"><Paw className="size-5 text-[#F6DD92]" /><b className="text-[13px] tracking-[0.12em]">WAGGING CLUB</b></span>
            <span className="rounded-chip bg-[#F6DD92] px-2.5 py-1 text-[11px] font-bold text-[#22304F]">Gold paw</span>
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-[13px] text-paper/70">Bruno’s points</span>
            <b className="font-display text-[54px] leading-none tracking-[-0.06em] tabular-nums">{pts.toLocaleString('en-IN')}</b>
          </div>
          <div className="flex flex-col gap-2">
            <span className="h-2.5 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-[#F6DD92]" style={{ width: `${(pts / 1500) * 100}%` }} /></span>
            <span className="text-[12.5px] text-paper/75">260 points to a free treat box</span>
          </div>
          <ul className="m-0 mt-auto flex list-none flex-col gap-0 p-0">
            {[['Reorder, 12 kg kibble', '+120'], ['Photo review', '+50'], ['Birthday bonus', '+200'], ['Referred a friend', '+300']].map(([t, p]) => (
              <li key={t} className="flex items-center justify-between border-t border-white/10 py-2.5 text-[13.5px]">
                <span className="text-paper/85">{t}</span>
                <b className="text-lime tabular-nums">{p}</b>
              </li>
            ))}
          </ul>
        </article>

        <article className="group grid overflow-hidden rounded-panel border border-line bg-surface sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:col-span-2 lg:col-span-2">
          <div className="relative min-h-[200px] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/work/photos/fetch-2.webp" alt="" width={800} height={600} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          </div>
          <div className="flex flex-col gap-3 p-6">
            <span className="self-start rounded-chip px-2.5 py-1 text-[11px] font-bold text-paper" style={{ background: '#B5771F' }}>14 March · Birthday</span>
            <b className="font-display text-[24px] leading-tight tracking-[-0.045em]">Bruno turns 5 next week.</b>
            <span className="rounded-[16px] rounded-tl-[4px] bg-[#EFE7DA] p-3 text-[13.5px] leading-snug">A treat box is on us with his next order. Want us to add it?</span>
            <span className="text-[12.5px] text-muted">Sent a week before, on WhatsApp and email.</span>
          </div>
        </article>

        <article className="group flex flex-col gap-3 rounded-panel border border-line bg-surface p-5">
          <div className="relative mx-auto w-[86%] rotate-[-3deg] rounded-[6px] bg-white p-2 pb-9 shadow-[0_18px_40px_rgba(7,16,9,.14)] transition-transform duration-500 group-hover:rotate-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[3px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/photos/fetch-1.webp" alt="" width={600} height={450} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <span className="absolute bottom-2.5 left-3 text-[12px] font-semibold text-muted">“He found the box before I did.”</span>
          </div>
          <span className="flex items-center justify-between text-[12px]">
            <b className="text-[15px]">Reviews with photos</b>
            <span className="text-[#C08A2E]">★★★★★</span>
          </span>
        </article>

        <article className="flex flex-col gap-3 rounded-panel p-5" style={{ background: WARM }}>
          <b className="text-[15px]">Care reminders</b>
          {[['Deworming', 'Due 2 January'], ['Grooming', 'Every 6 weeks'], ['Vaccine booster', 'March']].map(([t, d]) => (
            <span key={t} className="flex items-center gap-3 rounded-[14px] bg-surface p-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] text-paper" style={{ background: NAVY }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
              </span>
              <span className="flex flex-col leading-tight">
                <b className="text-[13.5px]">{t}</b>
                <span className="text-[12px] text-muted">{d}</span>
              </span>
            </span>
          ))}
        </article>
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
