'use client';

import { useState } from 'react';
import { Eyebrow, Scene, part, useScene, type V } from '@/components/about/about-experience';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { ArrowIcon } from '@/components/brand';
import '@/components/about/about-exp.css';
import './industry-exp.css';

const IMG = (n: string) => `/industries/beauty/${n}.webp`;

/** Skin-tone swatches used across the page (illustrative shades, not a real product range). */
const TONES = ['#F3D9C4', '#E8C2A0', '#D6A47C', '#BE8A62', '#9C6A45', '#6E4A31', '#4A3020'];

/* ---------- Decoration around the intro ---------- */

const FLOATS = [
  { k: 'shade', x: '7%', y: '24%', d: 0, kind: 'swatch' as const },
  { k: 'routine', x: '84%', y: '18%', d: 1.2, kind: 'chip' as const, label: 'Routine', v: 'AM · 3 steps' },
  { k: 'refill', x: '4%', y: '62%', d: 2.1, kind: 'chip' as const, label: 'Refill due', v: 'Serum · 5 days' },
  { k: 'review', x: '88%', y: '58%', d: 0.6, kind: 'chip' as const, label: 'Review', v: '★★★★★ Combination skin' },
  { k: 'drop', x: '13%', y: '44%', d: 1.7, kind: 'drop' as const },
  { k: 'tone', x: '90%', y: '38%', d: 2.6, kind: 'tone' as const },
];

function Decor() {
  return (
    <div className="xp-decor pointer-events-none absolute inset-0 z-0 hidden md:block" aria-hidden="true">
      <div className="xp-dots absolute inset-0" />
      {FLOATS.map((f) => (
        <div key={f.k} className="xp-float absolute" style={{ left: f.x, top: f.y, animationDelay: `${-f.d}s` }}>
          {f.kind === 'swatch' && (
            <span className="flex gap-1 rounded-[16px] border border-line bg-surface p-2 shadow-[0_14px_40px_rgba(7,16,9,0.08)]">
              {TONES.slice(0, 5).map((t) => <span key={t} className="size-6 rounded-full" style={{ background: t }} />)}
            </span>
          )}
          {f.kind === 'chip' && (
            <span className="flex flex-col rounded-[14px] border border-line bg-surface px-3.5 py-2 shadow-[0_14px_40px_rgba(7,16,9,0.08)]">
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
            <span className="flex items-center gap-2 rounded-chip border border-line bg-surface py-1.5 pr-3.5 pl-1.5 shadow-[0_14px_40px_rgba(7,16,9,0.08)]">
              <span className="size-7 rounded-full" style={{ background: TONES[3] }} />
              <b className="text-[12px] text-ink">Your match · W3</b>
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- 1. Enter: the beauty counter opens ---------- */

const ROUTINE = ['Cleanse', 'Treat', 'Moisturise', 'Protect'];

function Enter() {
  const s = useScene(2);
  return (
    <Scene scene={s} screens={2.8} label="The beauty counter, online" className="bg-paper">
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
        <img src={IMG('vanity')} alt="" width={1600} height={900} className="bx-zoom absolute inset-0 h-full w-full object-cover" />
        <span className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,transparent,rgba(7,16,9,.55)_70%,#071009)]" />
        <div className="bx-ringwrap absolute top-[52%] left-1/2 size-[min(62vmin,560px)] -translate-x-1/2 -translate-y-1/2">
          <div className="bx-ring absolute inset-0 rounded-full border border-lime/25">
            {TONES.map((t, i) => (
              <span key={t} className="bx-slot absolute top-1/2 left-1/2" style={{ '--a0': `${(360 / TONES.length) * i}deg` } as V}>
                <span className="bx-face block size-[clamp(28px,4.4vw,50px)] rounded-full border-2 border-paper/80 shadow-[0_10px_30px_rgba(0,0,0,.45)]" style={{ background: t }} />
              </span>
            ))}
          </div>
          {ROUTINE.map((r, i) => (
            <span key={r} className="absolute rounded-chip border border-paper/20 bg-ink/70 px-3 py-1 text-[clamp(10px,1vw,12px)] font-semibold text-paper backdrop-blur" style={{ left: ['-6%', '84%', '88%', '-10%'][i], top: ['22%', '14%', '74%', '80%'][i] }}>
              <span className="mr-1.5 text-lime">{String(i + 1).padStart(2, '0')}</span>
              {r}
            </span>
          ))}
        </div>
        <p className="xp-arrive absolute inset-x-0 bottom-[5svh] m-0 px-6 text-center font-display text-[clamp(24px,3.4vw,46px)] leading-[1.05] font-semibold tracking-[-0.055em] text-paper">
          Where every shopper <span className="text-lime">finds their match.</span>
        </p>
      </div>
    </Scene>
  );
}

/* ---------- 2. How beauty shoppers buy ---------- */

const JOURNEY = [
  { big: 'Discover', label: 'It starts on a feed', title: 'A reel, a creator, a friend’s glow.', body: 'Beauty shoppers arrive from Instagram, YouTube and creators. They should land on the exact product they saw, not your homepage.' },
  { big: 'Match', label: 'The hardest step online', title: 'Which shade? Which skin type?', body: 'Without a counter to try at, shoppers need shade finders, skin quizzes and true-to-life swatches to choose with confidence.' },
  { big: 'Trust', label: 'Before they add to cart', title: 'What’s in it, and does it work?', body: 'Ingredients, how to use, and photo reviews from people with the same skin. Right next to the buy button.' },
  { big: 'Repeat', label: 'Where the margin is', title: 'A routine they keep coming back to.', body: 'Refills, subscriptions and reminders timed to when a bottle runs out. The second order is where beauty brands grow.' },
];

function Journey() {
  const s = useScene(JOURNEY.length);
  return (
    <Scene scene={s} screens={6} label="How beauty shoppers buy" className="bg-paper text-ink">
      <div className="mx-auto grid h-full max-w-page content-center gap-8 px-4 pt-[90px] pb-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-4">
          <Eyebrow>01 · HOW BEAUTY SHOPPERS BUY</Eyebrow>
          <div className="relative h-[clamp(80px,14vw,190px)]">
            {JOURNEY.map((st, i) => (
              <span
                key={st.big}
                aria-hidden={i !== s.step}
                className="absolute inset-0 font-display text-[clamp(56px,11vw,160px)] leading-[0.95] font-semibold tracking-[-0.07em] whitespace-nowrap"
                style={{ opacity: i === s.step ? 1 : 0, transform: i === s.step ? 'none' : `translateY(${i < s.step ? -40 : 40}px)`, filter: i === s.step ? 'none' : 'blur(6px)', transition: i === s.step ? 'opacity .9s .3s, transform .9s .3s cubic-bezier(.2,.7,.2,1), filter .9s .3s' : 'opacity .35s, transform .35s, filter .35s', color: i % 2 ? '#80BF24' : '#071009' }}
              >
                {st.big}
                <span className="text-leaf">.</span>
              </span>
            ))}
          </div>
          <div className="flex gap-2" aria-hidden="true">
            {JOURNEY.map((st, i) => (
              <span key={st.big} className="flex flex-1 flex-col gap-1.5">
                <span className="h-1 overflow-hidden rounded-full bg-line">
                  <span className="block h-full rounded-full bg-ink transition-[width] duration-[900ms]" style={{ width: i <= s.step ? '100%' : '0%' }} />
                </span>
                <span className={`text-[11px] font-semibold transition-colors ${i === s.step ? 'text-ink' : 'text-sage'}`}>{st.big}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="relative min-h-[230px]" aria-live="polite">
          {JOURNEY.map((st, i) => (
            <div key={st.title} className="absolute inset-0 flex flex-col gap-3" style={{ opacity: i === s.step ? 1 : 0, transform: i === s.step ? 'none' : `translateY(${i < s.step ? -24 : 24}px)`, pointerEvents: i === s.step ? 'auto' : 'none', transition: i === s.step ? 'opacity .9s .35s, transform .9s .35s cubic-bezier(.2,.7,.2,1)' : 'opacity .3s, transform .3s' }}>
              <p className="m-0 text-[12px] font-semibold tracking-[0.14em] text-forest uppercase">{st.label}</p>
              <h2 className="m-0 font-display text-[clamp(26px,3.4vw,44px)] leading-[1.04] font-semibold tracking-[-0.055em] text-balance">{st.title}</h2>
              <p className="m-0 max-w-[480px] text-[16px] leading-relaxed text-muted">{st.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 3. The beauty store assembles ---------- */

const BUILD = [
  { t: 'Routine-first storefront', d: 'Shop by concern, skin type and routine step, not just category.' },
  { t: 'Shade & skin matching', d: 'Swatches and a short quiz that point to the right product.' },
  { t: 'Ingredients & reviews', d: 'What’s inside, how to use it, and reviews filtered by skin type.' },
  { t: 'Subscribe & refill', d: 'Subscribe-and-save on every product, with reminders before it runs out.' },
];

function BeautyStore() {
  return (
    <div className="xp-store" aria-hidden="true">
      <div className="xp-frame" />
      {/* nav */}
      <div className="xp-part absolute inset-x-0 top-0 flex h-[12%] items-center justify-between rounded-t-[20px] bg-surface px-[4%] text-ink" style={part(0, 0.14, '-34vw', '-22svh', '-14deg')}>
        <b className="font-display text-[clamp(11px,1.6vw,15px)] tracking-[-0.05em]">ritual</b>
        <span className="flex items-center gap-3 text-[clamp(9px,1.1vw,11px)] font-semibold text-muted">
          <span className="hidden sm:inline">Skin</span>
          <span className="hidden sm:inline">Routines</span>
          <span className="rounded-chip bg-ink px-2 py-1 text-lime">Bag 2</span>
        </span>
      </div>
      {/* hero */}
      <div className="xp-part absolute inset-x-0 top-[12%] h-[40%] overflow-hidden bg-[#E9E1D4]" style={part(0.06, 0.24, '36vw', '-26svh', '12deg')}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG('model')} alt="" width={900} height={900} className="absolute inset-0 h-full w-full object-cover object-[70%_30%]" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#F3EEE4] via-[#F3EEE4]/70 to-transparent" />
        <div className="relative z-[1] flex h-full w-[52%] flex-col justify-center gap-[6%] pl-[6%]">
          <span className="text-[clamp(8px,0.9vw,10px)] font-semibold tracking-[0.14em] text-forest uppercase">Build your routine</span>
          <b className="font-display text-[clamp(13px,2vw,22px)] leading-[1.02] tracking-[-0.06em] text-ink">Skin that feels like yours.</b>
          <span className="self-start rounded-chip bg-ink px-3 py-1.5 text-[clamp(9px,1.1vw,12px)] font-bold text-lime">Find my routine</span>
        </div>
      </div>
      {/* products */}
      <div className="xp-part absolute inset-x-0 top-[52%] grid h-[48%] grid-cols-3 gap-[3%] rounded-b-[20px] bg-surface px-[4%] pt-[3%] pb-[5%]" style={part(0.18, 0.28, '0px', '8svh', '0deg', 0)}>
        {[
          { n: 'Gel cleanser', p: '₹549', img: 'cleanser', x: '-20vw', r: '-10deg', step: 'Step 1' },
          { n: 'Vitamin C serum', p: '₹899', img: 'serum', x: '0vw', r: '6deg', step: 'Step 2' },
          { n: 'Barrier cream', p: '₹749', img: 'cream', x: '22vw', r: '12deg', step: 'Step 3' },
        ].map((c, i) => (
          <div key={c.n} className="xp-part flex flex-col gap-[5%]" style={part(0.26 + i * 0.06, 0.4 + i * 0.06, c.x, '34svh', c.r)}>
            <span className="relative block min-h-0 flex-1 overflow-hidden rounded-[10px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG(c.img)} alt="" width={480} height={480} className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute top-[6%] left-[6%] rounded-chip bg-surface/90 px-1.5 py-0.5 text-[clamp(7px,0.8vw,9px)] font-bold text-forest">{c.step}</span>
            </span>
            <span className="flex items-baseline justify-between text-[clamp(9px,1.1vw,12px)] text-ink">
              <b className="truncate">{c.n}</b>
              <span className="text-muted">{c.p}</span>
            </span>
          </div>
        ))}
      </div>
      {/* shade finder */}
      <div className="xp-part absolute top-[20%] left-[-8%] z-[3] flex w-[40%] flex-col gap-2 rounded-[14px] bg-surface p-[3%] text-ink shadow-[0_24px_60px_rgba(0,0,0,0.4)]" style={part(0.4, 0.56, '-30vw', '-6svh', '-8deg')}>
        <span className="text-[clamp(8px,0.9vw,10px)] font-bold tracking-[0.1em] text-forest uppercase">Shade finder</span>
        <span className="flex gap-[4%]">
          {TONES.slice(0, 6).map((t, i) => <span key={t} className={`aspect-square flex-1 rounded-full ${i === 3 ? 'ring-2 ring-ink ring-offset-1' : ''}`} style={{ background: t }} />)}
        </span>
        <span className="text-[clamp(8px,1vw,11px)] text-muted">Your match: <b className="text-ink">W3 · Warm sand</b></span>
      </div>
      {/* ingredients */}
      <div className="xp-part absolute top-[44%] right-[-8%] z-[3] flex w-[38%] flex-col gap-1.5 rounded-[14px] bg-surface p-[3%] text-ink shadow-[0_24px_60px_rgba(0,0,0,0.4)]" style={part(0.5, 0.66, '30vw', '-4svh', '10deg')}>
        <span className="text-[clamp(8px,0.9vw,10px)] font-bold tracking-[0.1em] text-forest uppercase">Key ingredient</span>
        <b className="text-[clamp(9px,1.1vw,12px)]">10% Vitamin C</b>
        <span className="text-[clamp(8px,0.95vw,10.5px)] text-muted">Brightens · Morning use</span>
        <span className="text-[clamp(8px,0.95vw,10.5px)] text-forest">★★★★★ 4.8 · Oily skin</span>
      </div>
      {/* subscribe */}
      <div className="xp-part absolute right-[-4%] bottom-[-7%] z-[3] flex w-[46%] flex-col gap-2 rounded-[14px] bg-surface p-[3%] text-ink shadow-[0_24px_60px_rgba(0,0,0,0.4)]" style={part(0.62, 0.8, '30vw', '10svh', '8deg')}>
        <span className="flex items-center justify-between text-[clamp(9px,1.1vw,12px)]">
          <b>Subscribe & save 15%</b>
          <span className="relative h-[clamp(12px,1.4vw,16px)] w-[clamp(22px,2.6vw,30px)] rounded-full bg-leaf"><span className="absolute top-[2px] right-[2px] aspect-square h-[calc(100%-4px)] rounded-full bg-white" /></span>
        </span>
        <span className="text-[clamp(8px,0.95vw,10.5px)] text-muted">Every 45 days · skip anytime</span>
        <span className="rounded-[8px] bg-lime py-1.5 text-center text-[clamp(9px,1.2vw,12px)] font-bold">Add routine · ₹2,197</span>
      </div>
    </div>
  );
}

function Assemble() {
  const s = useScene(BUILD.length);
  return (
    <Scene scene={s} screens={4} label="We build the beauty store" className="bg-ink text-paper">
      <div className="mx-auto grid h-full max-w-page grid-rows-[auto_1fr] items-center gap-6 px-4 pt-[100px] pb-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-1 lg:gap-12 lg:pt-[84px]">
        <div className="flex flex-col gap-4 lg:gap-6">
          <Eyebrow light>02 · WHAT WE BUILD</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            A store that sells <span className="text-sage">like a counter.</span>
          </h2>
          <ol className="m-0 hidden list-none flex-col p-0 sm:flex">
            {BUILD.map((b, i) => {
              const on = i === s.step;
              return (
                <li key={b.t} className="border-t border-paper/10 py-3.5">
                  <span className={`flex items-center gap-3 font-display text-[17px] font-semibold tracking-[-0.04em] transition-colors duration-500 ${on ? 'text-paper' : i < s.step ? 'text-sage' : 'text-paper/30'}`}>
                    <span className={`size-2 rounded-full transition-colors duration-500 ${on ? 'bg-lime' : i < s.step ? 'bg-leaf' : 'bg-paper/20'}`} />
                    {b.t}
                  </span>
                  <span className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                    <span className="overflow-hidden pl-5 text-[14px] leading-relaxed text-subtle">
                      <span className="block pt-1.5">{b.d}</span>
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="m-0 text-[14px] text-subtle sm:hidden" aria-live="polite">
            <b className="text-lime">{BUILD[s.step].t}.</b> {BUILD[s.step].d}
          </p>
        </div>
        <div className="flex justify-center">
          <BeautyStore />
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
const DEPTH = ['Fair', 'Light', 'Light-medium', 'Medium', 'Tan', 'Deep', 'Rich'];

function mix(hex: string, [r, g, b]: number[]) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number, d: number) => Math.max(0, Math.min(255, v + d)).toString(16).padStart(2, '0');
  return `#${c(n >> 16, r)}${c((n >> 8) & 255, g)}${c(n & 255, b)}`;
}

export function ShadeFinder() {
  const [tone, setTone] = useState(3);
  const [under, setUnder] = useState(2);
  const u = UNDERTONES[under];
  const shade = mix(TONES[tone], u.shift);
  const code = `${u.k}${tone + 1}`;
  return (
    <section aria-label="Shade finder" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="grid items-center gap-[clamp(28px,5vw,72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="flex flex-col gap-5">
          <Eyebrow>03 · TRY IT</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.4vw,46px)] leading-[1.03] font-semibold tracking-[-0.055em]">
            The counter test, <span className="text-sage">without the counter.</span>
          </h2>
          <p className="m-0 max-w-[460px] text-[16px] leading-relaxed text-muted">This is the kind of shade finder we build into beauty stores. Two taps, one confident choice, and fewer returns from the wrong shade.</p>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-muted">1 · Your skin tone</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Skin tone">
              {TONES.map((t, i) => (
                <button key={t} type="button" aria-pressed={tone === i} aria-label={DEPTH[i]} onClick={() => setTone(i)} className={`size-11 cursor-pointer rounded-full transition-transform duration-200 ${tone === i ? 'scale-110 ring-2 ring-ink ring-offset-2 ring-offset-paper' : 'hover:scale-105'}`} style={{ background: t }} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-muted">2 · Your undertone</span>
            <div className="flex gap-2" role="group" aria-label="Undertone">
              {UNDERTONES.map((x, i) => (
                <button key={x.k} type="button" aria-pressed={under === i} onClick={() => setUnder(i)} className={`h-10 cursor-pointer rounded-chip border px-4 text-[13px] font-semibold transition-colors ${under === i ? 'border-ink bg-ink text-paper' : 'border-line bg-surface hover:border-ink'}`}>
                  {x.n}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-panel bg-[#EFE8DC]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG('shades')} alt="Foundation shades swatched on paper" width={900} height={900} className="aspect-[5/4] w-full object-cover" />
          <div className="absolute right-4 bottom-4 left-4 flex items-center gap-4 rounded-[20px] bg-surface/95 p-4 shadow-[0_20px_50px_rgba(7,16,9,.18)] backdrop-blur sm:right-auto sm:left-5 sm:w-[340px]" aria-live="polite">
            <span className="size-16 shrink-0 rounded-full border-4 border-white shadow-inner transition-colors duration-500" style={{ background: shade }} />
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[11px] font-bold tracking-[0.1em] text-forest uppercase">Your match</span>
              <b className="font-display text-[20px] leading-tight tracking-[-0.04em]">{code} · {DEPTH[tone]} {u.n.toLowerCase()}</b>
              <span className="text-[12.5px] text-muted">Skin tint, 30 ml · matched in two taps</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Agents ask, you approve ---------- */

const ASKS = [
  { who: 'AI COO', id: 'coo', img: 'toner', what: 'Reorder 400 hydrating toners before the sale?', why: '62 left · selling 14 a day · 7-day restock' },
  { who: 'AI CXO', id: 'cxo', img: 'refill', what: 'Send refill reminders to 1,240 serum buyers?', why: 'Their bottles run out in the next 7 days' },
  { who: 'AI CMO', id: 'cmo', img: 'spf', what: 'Pause the SPF ad in Delhi while it’s out of stock?', why: 'Restock lands Thursday · saves ₹3,200' },
];

function Approvals() {
  const s = useScene(4);
  return (
    <Scene scene={s} screens={3.5} label="Agents ask, you approve" className="bg-paper text-ink">
      <div className="mx-auto grid h-full max-w-page content-center gap-10 px-4 pt-[90px] pb-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>04 · RUN BY AN AI TEAM</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Stock, refills and ads, <span className="text-sage">handled. You approve.</span>
          </h2>
          <p className="m-0 max-w-[460px] text-[16px] leading-relaxed text-muted">Beauty runs on timing: restocking before a sale, reminding customers before a bottle runs dry. Your AI team watches it all and asks before anything that matters.</p>
        </div>
        <div className="relative mx-auto h-[360px] w-full max-w-[460px] sm:h-[440px]">
          {ASKS.map((q, i) => (
            <div key={q.who} className="xp-card absolute inset-x-0 top-0 flex gap-3.5 rounded-[20px] border border-line bg-surface p-3.5 shadow-[0_18px_50px_rgba(7,16,9,0.12)]" style={{ '--a': 0.08 + i * 0.18, '--i': i, zIndex: 3 - i } as V}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={IMG(q.img)} alt="" width={96} height={96} className="size-[64px] shrink-0 rounded-[14px] object-cover sm:size-[88px]" />
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="flex items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/agents/${q.id}.jpg?v=2`} alt="" width={40} height={40} className="size-6 rounded-full object-cover ring-2 ring-lime" />
                  <b className="text-[12px] tracking-[0.04em] text-forest">{q.who}</b>
                  <span className="text-[11px] text-muted">· just now</span>
                </span>
                <span className="text-[14px] leading-snug font-medium">{q.what}</span>
                <span className="hidden text-[12px] text-muted sm:block">{q.why}</span>
                <span className="mt-1 flex gap-1.5">
                  <span className="rounded-chip bg-ink px-3 py-1.5 text-[12px] font-bold text-lime">Approve</span>
                  <span className="rounded-chip border border-line px-3 py-1.5 text-[12px] font-semibold text-ink">Change</span>
                </span>
              </span>
            </div>
          ))}
          <div className="xp-done absolute inset-x-0 top-[170px] flex items-center justify-center gap-2.5 font-display text-[18px] font-semibold tracking-[-0.04em] text-forest sm:top-[196px]">
            <span className="flex size-8 items-center justify-center rounded-full bg-lime text-ink">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            </span>
            Approved by you, in one tap.
          </div>
        </div>
      </div>
    </Scene>
  );
}

export function BeautyExperience() {
  return (
    <>
      <Enter />
      <Journey />
      <Assemble />
      <ShadeFinder />
      <Approvals />
    </>
  );
}

/** Small closing call to action used on the industry page. */
export function BeautyCta() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 rounded-panel bg-ink p-[clamp(32px,5vw,64px)] text-paper">
      <div className="flex max-w-[640px] flex-col gap-3">
        <Eyebrow light>YOUR BEAUTY STORE NEXT</Eyebrow>
        <h2 className="m-0 font-display text-[clamp(28px,4vw,46px)] leading-[1.04] font-semibold tracking-[-0.055em]">Let’s build the counter your customers come back to.</h2>
      </div>
      <StartProjectButton source="industry-beauty" className="inline-flex min-h-14 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-lime px-7 text-[15px] font-bold text-ink">
        Start a project <ArrowIcon />
      </StartProjectButton>
    </div>
  );
}
