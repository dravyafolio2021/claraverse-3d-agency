'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { Eyebrow, Scene, useScene, type V } from '@/components/about/about-experience';
import { ArrowIcon } from '@/components/brand';
import { Audit, Check, Questions } from '@/components/industries/industry-kit';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { cn } from '@/lib/utils';
import type { LampLook } from './lamp-scene';
import '@/components/about/about-exp.css';
import '@/components/industries/industry-exp.css';

const Loading = () => <div className="flex h-full w-full items-center justify-center"><span className="size-10 animate-spin rounded-full border-2 border-sage/30 border-t-leaf" /></div>;
const HeroLamp = dynamic(() => import('./lamp-scene').then((m) => m.HeroLamp), { ssr: false, loading: Loading });
const ConfigLamp = dynamic(() => import('./lamp-scene').then((m) => m.ConfigLamp), { ssr: false, loading: Loading });
const ExplodedLamp = dynamic(() => import('./lamp-scene').then((m) => m.ExplodedLamp), { ssr: false, loading: Loading });
const RoomLamp = dynamic(() => import('./lamp-scene').then((m) => m.RoomLamp), { ssr: false, loading: Loading });

const BASE: LampLook = { glaze: '#8FA98A', shade: '#EFE6D6' };

/* ---------- 1. Hero: the product turns, then the light comes on ---------- */

const NOTES = [
  { t: 'Turn it all the way round', pos: 'left-[4%] top-[18%]' },
  { t: 'Every curve, real scale', pos: 'right-[4%] top-[30%]' },
  { t: 'Lights on. See it at home', pos: 'left-[6%] bottom-[14%]' },
];

function Hero() {
  const s = useScene(4);
  return (
    <Scene scene={s} screens={2.8} label="3D Shopify stores" className="bg-paper">
      <div className="xp-dots pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true" />
      <div className="relative mx-auto flex h-full max-w-page flex-col items-center gap-3.5 px-4 pt-[96px] pb-4 text-center lg:gap-4 lg:pt-[100px]">
        <Eyebrow>SHOPIFY SERVICES · 3D STORES</Eyebrow>
        <h1 className="m-0 max-w-[1000px] font-display text-[clamp(34px,5.2vw,74px)] leading-[0.98] font-semibold tracking-[-0.065em] text-balance">
          Products shoppers can{' '}
          <span className="relative inline-block whitespace-nowrap">
            <span aria-hidden="true" className="absolute right-[-0.08em] bottom-[0.06em] left-[-0.08em] h-[0.42em] -rotate-[1.5deg] rounded-[0.12em] bg-lime" />
            <span className="relative">pick up</span>
          </span>
          , online.
        </h1>
        <p className="m-0 max-w-[560px] text-[clamp(15px,1.5vw,18px)] leading-relaxed text-muted">Shopify stores with products you can spin, zoom, restyle and place in your room. Built to load fast on any phone.</p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <StartProjectButton source="service-3d-hero" className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[14px] font-semibold text-paper">
            Plan my 3D store <ArrowIcon className="text-lime" />
          </StartProjectButton>
          <a href="#viewer" className="hidden min-h-12 items-center rounded-chip border border-ink/15 bg-surface px-5 text-[14px] font-semibold text-ink no-underline hover:border-ink sm:inline-flex">
            Try the 3D viewer
          </a>
        </div>
        <div className="relative mt-2 min-h-[280px] w-full max-w-[1040px] flex-1 overflow-hidden rounded-panel bg-[radial-gradient(70%_80%_at_50%_70%,#E6EEDC,#F2F4EE)]">
          <span className="td-night absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_62%,#3A2A12,#0C1009_75%)]" aria-hidden="true" />
          <div className="absolute inset-0">
            <HeroLamp track={s.ref} look={BASE} />
          </div>
          {NOTES.map((n, i) => (
            <span key={n.t} className={cn('absolute hidden items-center gap-2 rounded-chip bg-surface/95 px-3.5 py-2 text-[12.5px] font-semibold text-ink shadow-[0_14px_34px_rgba(7,16,9,.14)] transition-[opacity,translate] duration-500 sm:flex', n.pos, s.step >= i + 1 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0')} aria-hidden="true">
              <span className="flex size-5 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-lime">{i + 1}</span>
              {n.t}
            </span>
          ))}
          <span className="absolute right-4 bottom-4 rounded-chip bg-white/80 px-3 py-1.5 text-[11.5px] font-semibold text-muted backdrop-blur" aria-hidden="true">Live 3D · scroll to turn</span>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 2. Try the viewer: spin it, restyle it ---------- */

const GLAZES = [
  { n: 'Sage', c: '#8FA98A' },
  { n: 'Terracotta', c: '#C1663F' },
  { n: 'Ink', c: '#2B3550' },
  { n: 'Sand', c: '#D8C3A0' },
];
const SHADES = [
  { n: 'Linen', c: '#EFE6D6', add: 0 },
  { n: 'Rust', c: '#B4532A', add: 400 },
  { n: 'Olive', c: '#6E7B4A', add: 400 },
];

function Viewer() {
  const [g, setG] = useState(0);
  const [sh, setSh] = useState(0);
  const [on, setOn] = useState(false);
  const [ar, setAr] = useState(false);
  const look = { glaze: GLAZES[g].c, shade: SHADES[sh].c };
  return (
    <section id="viewer" aria-label="Try the 3D viewer" className="gutter mx-auto max-w-page scroll-mt-24 py-[clamp(88px,11vw,144px)]">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-14">
        <div className="flex flex-col gap-5">
          <Eyebrow>01 · TRY IT</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Drag it. Turn it. <span className="text-sage">Make it yours.</span>
          </h2>
          <p className="m-0 max-w-[440px] text-[15px] leading-relaxed text-muted">This is a live 3D product, the same kind we build into Shopify product pages. Spin it with your finger or mouse, then change the finish.</p>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-muted">Glaze · <b className="text-ink">{GLAZES[g].n}</b></span>
            <div className="flex gap-2" role="group" aria-label="Glaze">
              {GLAZES.map((x, i) => (
                <button key={x.n} type="button" aria-pressed={g === i} aria-label={x.n} onClick={() => setG(i)} className={cn('size-10 cursor-pointer rounded-full border-0 transition-transform', g === i ? 'scale-110 ring-2 ring-ink ring-offset-2 ring-offset-paper' : 'hover:scale-105')} style={{ background: x.c }} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-muted">Shade</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Shade">
              {SHADES.map((x, i) => (
                <button key={x.n} type="button" aria-pressed={sh === i} onClick={() => setSh(i)} className={cn('flex h-10 cursor-pointer items-center gap-2 rounded-chip border px-4 text-[13px] font-semibold transition-colors', sh === i ? 'border-ink bg-ink text-paper' : 'border-line bg-surface hover:border-ink')}>
                  <span className="size-3.5 rounded-full border border-black/10" style={{ background: x.c }} />
                  {x.n}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button type="button" aria-pressed={on} onClick={() => setOn(!on)} className={cn('flex h-11 cursor-pointer items-center gap-2.5 rounded-chip border px-4 text-[13.5px] font-semibold transition-colors', on ? 'border-ink bg-lime' : 'border-line bg-surface hover:border-ink')}>
              <span className={cn('relative h-5 w-9 rounded-full transition-colors', on ? 'bg-ink' : 'bg-line-strong')}><span className={cn('absolute top-0.5 size-4 rounded-full bg-white transition-[left]', on ? 'left-[18px]' : 'left-0.5')} /></span>
              Switch it on
            </button>
            <button type="button" onClick={() => setAr(true)} className="flex h-11 cursor-pointer items-center gap-2 rounded-chip border border-line bg-surface px-4 text-[13.5px] font-semibold hover:border-ink">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9" /></svg>
              View in your room
            </button>
          </div>
        </div>

        <div className="relative h-[min(70svh,560px)] overflow-hidden rounded-panel bg-[radial-gradient(70%_70%_at_50%_60%,#FFFFFF,#EEF1E8)] lg:h-[580px]">
          <div className="absolute inset-0 cursor-grab active:cursor-grabbing" data-lenis-prevent>
            <ConfigLamp look={look} lit={on} />
          </div>
          <div className="pointer-events-none absolute top-4 left-4 flex flex-col gap-0.5 rounded-[16px] bg-surface/90 px-4 py-3 backdrop-blur">
            <span className="text-[11px] font-bold tracking-[0.1em] text-forest uppercase">Glazed table lamp</span>
            <b className="text-[15px]">{GLAZES[g].n} · {SHADES[sh].n} shade</b>
            <span className="text-[13px] font-semibold tabular-nums">₹{(6490 + SHADES[sh].add).toLocaleString('en-IN')}</span>
          </div>
          <span className="pointer-events-none absolute right-4 bottom-4 flex items-center gap-2 rounded-chip bg-ink px-3.5 py-2 text-[12px] font-semibold text-paper">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4" /></svg>
            Drag to turn
          </span>
          {ar ? (
            <div className="bx-chat absolute inset-0 flex items-center justify-center bg-ink/70 p-6 backdrop-blur-sm">
              <div className="flex w-[min(320px,100%)] flex-col items-center gap-3 rounded-[24px] bg-surface p-6 text-center">
                <svg width="120" height="120" viewBox="0 0 29 29" aria-hidden="true">
                  <rect width="29" height="29" fill="#fff" />
                  {[[1, 1], [21, 1], [1, 21]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width="7" height="7" fill="#071009" /><rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" /><rect x={x + 2} y={y + 2} width="3" height="3" fill="#071009" /></g>)}
                  {Array.from({ length: 60 }, (_, i) => <rect key={i} x={9 + ((i * 7) % 11)} y={2 + ((i * 5) % 25)} width="1" height="1" fill="#071009" />)}
                  {Array.from({ length: 30 }, (_, i) => <rect key={`b${i}`} x={2 + ((i * 3) % 7)} y={10 + ((i * 4) % 10)} width="1" height="1" fill="#071009" />)}
                </svg>
                <b className="text-[16px]">Scan to place it in your room</b>
                <span className="text-[13px] text-muted">On a real store this opens the lamp in AR at its real size, on iPhone and Android.</span>
                <button type="button" onClick={() => setAr(false)} className="h-10 cursor-pointer rounded-chip border-0 bg-ink px-5 text-[13px] font-semibold text-paper">Back to 3D</button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Every part, modelled ---------- */

const PARTS = [
  { t: 'Glazed ceramic body', d: 'Curves taken from the real piece, glaze matched to the sample.' },
  { t: 'Brass stem', d: 'Metal that catches the light as it turns.' },
  { t: 'Socket and bulb', d: 'Small parts most product photos never show.' },
  { t: 'Linen shade', d: 'Fabric that glows when the light comes on.' },
];

function Parts() {
  const s = useScene(PARTS.length + 1);
  const cur = Math.min(s.step, PARTS.length - 1);
  return (
    <Scene scene={s} screens={3} label="Every part modelled" className="bg-ink text-paper">
      <div className="mx-auto grid h-full max-w-page content-start gap-4 px-4 pt-[88px] pb-6 sm:content-center lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12">
        <div className="flex flex-col gap-4 lg:gap-6">
          <Eyebrow light>02 · 3D MODELLING</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(24px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Every part, <span className="text-lime">modelled to the millimetre.</span>
          </h2>
          <p className="m-0 hidden max-w-[420px] text-[15px] leading-relaxed text-subtle sm:block">We build models from your photos, CAD files or a sample in hand, then check them against the real product before they go live.</p>
          <ol className="m-0 hidden list-none flex-col p-0 sm:flex">
            {PARTS.map((p, i) => (
              <li key={p.t} className={cn('flex gap-3.5 border-t border-white/10 py-3 transition-opacity duration-500', i === cur ? 'opacity-100' : i < cur ? 'opacity-55' : 'opacity-30')}>
                <span className={cn('mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold', i <= cur ? 'bg-lime text-ink' : 'bg-white/10')}>{i < cur ? <Check /> : i + 1}</span>
                <span className="flex flex-col">
                  <b className="text-[15px]">{p.t}</b>
                  <span className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: i === cur ? '1fr' : '0fr' }}>
                    <span className="overflow-hidden text-[13.5px] text-subtle"><span className="block pt-0.5">{p.d}</span></span>
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <span className="flex items-center gap-2 text-[13px] font-semibold text-lime sm:hidden" aria-live="polite">{cur + 1} · {PARTS[cur].t}</span>
        </div>
        <div className="relative h-[min(54svh,480px)] lg:h-[min(76svh,640px)]">
          <ExplodedLamp track={s.ref} look={BASE} />
          <span className="absolute right-2 bottom-2 rounded-chip bg-white/10 px-3 py-1.5 text-[11.5px] font-semibold text-subtle">{s.step >= PARTS.length ? 'Assembled and lit' : 'Exploded view'}</span>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 4. In your room ---------- */

const ROOM_POINTS = ['Real size, on the shopper’s own floor', 'No app to install, straight from the product page', 'Works on iPhone and Android'];

function Room() {
  const s = useScene(3);
  const placed = s.step >= 1;
  return (
    <Scene scene={s} screens={2.6} label="In your room" className="bg-[#F2EFE8] text-ink">
      <div className="mx-auto grid h-full max-w-page content-start gap-5 px-4 pt-[84px] pb-6 sm:content-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-4 lg:gap-6">
          <Eyebrow>03 · AUGMENTED REALITY</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(24px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Will it fit? <span className="text-sage">Let them check.</span>
          </h2>
          <ul className="m-0 hidden list-none flex-col gap-2.5 p-0 sm:flex">
            {ROOM_POINTS.map((x) => (
              <li key={x} className="flex items-start gap-3 text-[15px]">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-lime"><Check /></span>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto flex h-[min(64svh,580px)] w-auto flex-col overflow-hidden rounded-[38px] border-[8px] border-ink bg-ink shadow-[0_40px_90px_rgba(7,16,9,.25)]" style={{ aspectRatio: '9 / 18.5' }}>
          <div className="relative min-h-0 flex-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/work/photos/imperial-knots-2.webp" alt="" width={900} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-x-0 top-[14%] bottom-[16%]">
              <RoomLamp track={s.ref} look={{ glaze: '#C1663F', shade: '#EFE6D6' }} />
            </div>
            <span className="absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-chip bg-black/55 px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap text-white backdrop-blur">
              <span className="size-1.5 rounded-full bg-lime" /> {placed ? 'Placed · 52 cm tall' : 'Move your phone to find the floor'}
            </span>
            <span className={cn('absolute top-[30%] right-[14%] bottom-[22%] w-px border-r border-dashed border-white/80 transition-opacity duration-500', s.step >= 2 ? 'opacity-100' : 'opacity-0')} aria-hidden="true">
              <span className="absolute top-1/2 right-2 -translate-y-1/2 rounded-chip bg-white px-2 py-0.5 text-[10.5px] font-bold whitespace-nowrap text-ink">52 cm</span>
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 bg-ink px-4 py-3 text-paper">
            <span className="flex flex-col leading-tight">
              <b className="text-[13px]">Glazed table lamp</b>
              <span className="text-[11px] text-subtle">Terracotta · ₹6,490</span>
            </span>
            <span className={cn('rounded-chip px-3 py-1.5 text-[12px] font-bold transition-colors', s.step >= 2 ? 'bg-lime text-ink' : 'bg-white/10')}>Add to bag</span>
          </div>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 5. Fast on any phone ---------- */

const SPEED = [
  { t: 'Photo first', d: 'A still image shows instantly, so the page never waits for 3D.', w: '18%' },
  { t: 'Page ready', d: 'Buttons and prices work before any 3D starts loading.', w: '44%' },
  { t: '3D on demand', d: 'The model streams in after the page, compressed to a fraction of its size.', w: '78%' },
];

function Speed() {
  return (
    <section aria-label="Fast on any phone" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
        <div className="flex flex-col gap-5">
          <Eyebrow>04 · SPEED</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            3D that never <span className="text-sage">slows the sale.</span>
          </h2>
          <p className="m-0 max-w-[440px] text-[15px] leading-relaxed text-muted">A beautiful model is no use if the page is slow. Every 3D page we ship loads in this order, with compressed models and a photo fallback for older phones.</p>
        </div>
        <div className="flex flex-col gap-3 rounded-panel bg-ink p-[clamp(20px,3vw,32px)] text-paper">
          <span className="flex items-center justify-between text-[12px] font-semibold text-subtle">
            <span>How a 3D product page loads</span>
            <span>Time →</span>
          </span>
          {SPEED.map((x, i) => (
            <div key={x.t} className="flex flex-col gap-2 rounded-[18px] bg-white/5 p-4">
              <span className="flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-lime text-[11px] font-bold text-ink">{i + 1}</span>
                <b className="text-[15px]">{x.t}</b>
              </span>
              <span className="h-2 overflow-hidden rounded-full bg-white/10"><span className="td-bar block h-full rounded-full bg-lime" style={{ '--w': x.w, animationDelay: `${i * 0.25}s` } as V} /></span>
              <span className="text-[13px] text-subtle">{x.d}</span>
            </div>
          ))}
          <span className="flex flex-wrap gap-1.5 pt-1">
            {['Compressed geometry', 'Compressed textures', 'Lazy loading', 'Photo fallback'].map((t) => (
              <span key={t} className="rounded-chip border border-white/15 px-2.5 py-1 text-[11.5px] font-semibold text-paper/80">{t}</span>
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. What's included ---------- */

const ICONS = ['M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9', 'M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4', 'M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2M8 12h8M12 8v8', 'M12 3a9 9 0 100 18c1 0 1.5-.7 1.5-1.5 0-.9-.7-1.2-.7-2 0-.8.7-1.5 1.5-1.5H17a4 4 0 004-4c0-5-4-9-9-9zM7.5 12a1 1 0 100-2 1 1 0 000 2zM10.5 8a1 1 0 100-2 1 1 0 000 2zM15 8a1 1 0 100-2 1 1 0 000 2z', 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 13h6'];
const FOR = ['Furniture', 'Lighting and decor', 'Jewellery and watches', 'Footwear', 'Beauty packaging', 'Rugs and textiles'];

function Included({ items }: { items: { title: string; body: string }[] }) {
  return (
    <section aria-label="What is included" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="mb-[clamp(24px,3.4vw,40px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-col gap-4">
          <Eyebrow>05 · WHAT’S INCLUDED</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            From the first model <span className="text-sage">to a live store.</span>
          </h2>
        </div>
        <div className="flex max-w-[460px] flex-wrap gap-1.5">
          <span className="w-full text-[12px] font-semibold text-muted">Works best for</span>
          {FOR.map((f) => <span key={f} className="rounded-chip bg-mint px-3 py-1.5 text-[12.5px] font-semibold text-forest">{f}</span>)}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((it, i) => (
          <article key={it.title} className={cn('flex flex-col gap-3 rounded-card p-5', i === 0 ? 'bg-ink text-paper' : 'border border-line bg-surface')}>
            <span className={cn('flex size-11 items-center justify-center rounded-[13px]', i === 0 ? 'bg-lime text-ink' : 'bg-mint text-forest')}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[i % ICONS.length]} /></svg>
            </span>
            <b className="font-display text-[19px] leading-tight tracking-[-0.045em]">{it.title}</b>
            <span className={cn('text-[13.5px] leading-relaxed', i === 0 ? 'text-subtle' : 'text-muted')}>{it.body}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

const AUDIT = ['Which products gain most from 3D and AR', 'What we can model from: photos, CAD files or a sample', 'A speed plan so mobile pages stay fast', 'A fixed quote and timeline'];
const CHALLENGES = ['Shoppers unsure of size', 'Too many returns', 'Low product page conversion', 'Store looks like the rest'];

export function ThreeDExperience({ included, faqs }: { included: { title: string; body: string }[]; faqs: { q: string; a: string }[] }) {
  return (
    <>
      <Hero />
      <Viewer />
      <Parts />
      <Room />
      <Speed />
      <Included items={included} />
      <Questions industry="3d-stores" n="06" title={['What brands ask', 'before going 3D.']} items={faqs} />
      <Audit industry="3d-stores" label="3D" n="07" bullets={AUDIT} challenges={CHALLENGES} tint="#E6EEDC" accent="#2F5A24" />
    </>
  );
}
