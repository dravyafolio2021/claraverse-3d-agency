'use client';

import { useEffect, useRef, useState } from 'react';
import { LOGOS } from '@/components/home/stack-logos';
import './about-exp.css';

export type V = React.CSSProperties & Record<`--${string}`, string | number>;

/**
 * One pinned scene. While its section scrolls past, the sticky stage stays on screen and the section's
 * --p goes from 0 to 1; children animate from that in CSS. `step` is the same progress cut into `steps` parts.
 */
export function useScene(steps: number) {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1');
      setStep(steps - 1);
      setStill(true);
      return;
    }
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, el.offsetHeight - vh)));
      el.style.setProperty('--p', p.toFixed(4));
      const s = Math.min(steps - 1, Math.floor(p * steps));
      if (s !== last) { last = s; setStep(s); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [steps]);
  return { ref, step, still };
}

export function Scene({ scene, screens, className, children, label }: { scene: ReturnType<typeof useScene>; screens: number; className?: string; children: React.ReactNode; label: string }) {
  return (
    <section ref={scene.ref} aria-label={label} className="relative" style={{ height: scene.still ? undefined : `${screens * 100}svh`, '--p': 0 } as V}>
      <div className={`${scene.still ? 'relative min-h-svh' : 'sticky top-0 h-svh'} overflow-hidden ${className ?? ''}`}>{children}</div>
    </section>
  );
}

export const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`m-0 font-display text-[11px] font-semibold tracking-[0.16em] ${light ? 'text-lime' : 'text-forest'}`}>{children}</p>
);

/* ---------- The ecosystem orbit ---------- */

type Node = { key: string; node: React.ReactNode; label: string };

const logo = (k: keyof typeof LOGOS): React.ReactNode => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={LOGOS[k].color} aria-hidden="true">
    <path d={LOGOS[k].d} />
  </svg>
);
const line = (d: string): React.ReactNode => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#244A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Inner ring: the platforms the work runs on. */
const PLATFORMS: Node[] = [
  { key: 'shopify', node: logo('shopify'), label: 'Shopify' },
  { key: 'openai', node: logo('openai'), label: 'ChatGPT' },
  { key: 'claude', node: logo('claude'), label: 'Claude' },
  { key: 'meta', node: logo('meta'), label: 'Meta' },
  { key: 'googleads', node: logo('googleads'), label: 'Google Ads' },
  { key: 'three', node: logo('threedotjs'), label: 'Three.js' },
];

/** Outer ring: the AI agents and the parts of the Shopify ecosystem they work in. */
const AGENT_PHOTO = (id: string): React.ReactNode => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/agents/${id}.jpg?v=2`} alt="" width={64} height={64} className="block h-full w-full rounded-full object-cover" />
);
const ECOSYSTEM: (Node & { photo?: boolean })[] = [
  { key: 'cmo', node: AGENT_PHOTO('cmo'), label: 'AI CMO', photo: true },
  { key: 'checkout', node: line('M3 5h2l2.4 10.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 8H6.2M9 20h.01M17 20h.01'), label: 'Checkout' },
  { key: 'coo', node: AGENT_PHOTO('coo'), label: 'AI COO', photo: true },
  { key: 'markets', node: line('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18'), label: 'Markets' },
  { key: 'cxo', node: AGENT_PHOTO('cxo'), label: 'AI CXO', photo: true },
  { key: 'flow', node: line('M5 5h4v4H5zM15 15h4v4h-4zM9 7h4a2 2 0 0 1 2 2v6'), label: 'Flow' },
  { key: 'cfo', node: AGENT_PHOTO('cfo'), label: 'AI CFO', photo: true },
  { key: 'email', node: line('M3 6h18v12H3zM3.5 6.5l8.5 6 8.5-6'), label: 'Email & SMS' },
  { key: 'cto', node: AGENT_PHOTO('cto'), label: 'AI CTO', photo: true },
  { key: 'ar', node: line('M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9'), label: '3D & AR' },
];

function Ring({ items, radius, speed, reverse, big }: { items: (Node & { photo?: boolean })[]; radius: string; speed: number; reverse?: boolean; big?: boolean }) {
  return (
    <div className="xp-ring" style={{ '--R': radius, '--dur': `${speed}s`, '--dir': reverse ? 'reverse' : 'normal', '--fdir': reverse ? 'normal' : 'reverse' } as V}>
      <div className="xp-ring-line" />
      {items.map((it, i) => (
        <div key={it.key} className="xp-slot" style={{ '--a0': `${(360 / items.length) * i}deg` } as V}>
          <div className="xp-face">
            <div className="xp-bill">
            <span className={`flex items-center justify-center rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.45)] ${it.photo ? 'size-[clamp(34px,5.2vw,60px)] bg-lime p-[3px]' : `${big ? 'size-[clamp(32px,4.6vw,54px)]' : 'size-[clamp(34px,5vw,58px)]'} bg-surface`}`}>{it.node}</span>
            <span className="hidden rounded-chip bg-ink/70 px-2 py-0.5 text-[clamp(9px,0.9vw,11px)] sm:inline font-semibold whitespace-nowrap text-paper/85">{it.label}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Orbit() {
  // The rings are drawn twice: the far half behind the founder, the near half in front, so they wrap around him.
  const rings = (
    <div className="xp-tilt">
      <Ring items={ECOSYSTEM} radius="min(50vmin, 46vw)" speed={90} reverse big />
      <Ring items={PLATFORMS} radius="min(33vmin, 33vw)" speed={60} />
    </div>
  );
  return (
    <div className="xp-orbit" aria-hidden="true">
      <span className="xp-glow" />
      <div className="xp-layer xp-back">{rings}</div>
      {/* the founder at the centre of it all */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/team-dravya.webp" alt="Dravya Bansal, founder of Claraverse" width={1000} height={1350} className="xp-founder" />
      <div className="xp-layer xp-front">{rings}</div>
    </div>
  );
}

/** Light scene decoration around the About intro: a fading dot grid and floating pieces of the ecosystem. */
const FLOATS: { k: string; x: string; y: string; d: number; node: 'logo' | 'agent' | 'chip'; v: string; label?: string }[] = [
  { k: 'shopify', x: '10%', y: '22%', d: 0, node: 'logo', v: 'shopify' },
  { k: 'openai', x: '86%', y: '18%', d: 1.4, node: 'logo', v: 'openai' },
  { k: 'claude', x: '4%', y: '66%', d: 2.2, node: 'logo', v: 'claude' },
  { k: 'meta', x: '91%', y: '60%', d: 0.8, node: 'logo', v: 'meta' },
  { k: 'cmo', x: '3%', y: '36%', d: 1.8, node: 'agent', v: 'cmo', label: 'AI CMO' },
  { k: 'coo', x: '84%', y: '38%', d: 0.4, node: 'agent', v: 'coo', label: 'AI COO' },
  { k: 'order', x: '11%', y: '50%', d: 2.8, node: 'chip', v: '₹4,299', label: 'New order' },
  { k: 'stock', x: '87%', y: '80%', d: 1.1, node: 'chip', v: 'Restocked', label: 'Kurta set' },
];

export function IntroDecor() {
  return (
    <div className="xp-decor pointer-events-none absolute inset-0 z-0 hidden md:block" aria-hidden="true">
      <div className="xp-dots absolute inset-0" />
      {FLOATS.map((f) => (
        <div key={f.k} className="xp-float absolute" style={{ left: f.x, top: f.y, animationDelay: `${-f.d}s` }}>
          {f.node === 'logo' && (
            <span className="flex size-14 items-center justify-center rounded-[18px] border border-line bg-surface shadow-[0_14px_40px_rgba(7,16,9,0.08)]">
              <svg width="26" height="26" viewBox="0 0 24 24" fill={LOGOS[f.v as keyof typeof LOGOS].color}><path d={LOGOS[f.v as keyof typeof LOGOS].d} /></svg>
            </span>
          )}
          {f.node === 'agent' && (
            <span className="flex items-center gap-2 rounded-chip border border-line bg-surface py-1.5 pr-3.5 pl-1.5 shadow-[0_14px_40px_rgba(7,16,9,0.08)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/agents/${f.v}.jpg?v=2`} alt="" width={32} height={32} className="size-8 rounded-full object-cover" />
              <b className="text-[12px] text-ink">{f.label}</b>
              <span className="size-1.5 rounded-full bg-leaf" />
            </span>
          )}
          {f.node === 'chip' && (
            <span className="flex flex-col rounded-[14px] border border-line bg-surface px-3.5 py-2 shadow-[0_14px_40px_rgba(7,16,9,0.08)]">
              <span className="text-[10px] font-semibold tracking-[0.1em] text-muted uppercase">{f.label}</span>
              <b className="text-[14px] text-forest">{f.v}</b>
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- 1. Enter ---------- */

function Enter() {
  const s = useScene(2);
  return (
    <Scene scene={s} screens={2.8} label="Step inside" className="bg-paper">
      <IntroDecor />
      <div className="xp-intro relative z-[2] mx-auto flex h-[max(47svh,390px)] sm:h-[56svh] max-w-page flex-col items-center justify-end gap-5 px-4 pb-8 text-center">
        <Eyebrow>ABOUT CLARAVERSE</Eyebrow>
        <h1 className="m-0 font-display text-[clamp(36px,6vw,80px)] leading-[0.98] font-semibold tracking-[-0.065em] text-balance">
          Step inside <span className="text-leaf">agentic commerce.</span>
        </h1>
        <p className="m-0 max-w-[520px] text-[clamp(15px,1.5vw,18px)] leading-relaxed text-muted">We build Shopify stores that run themselves, and we stay beside you while they do. Scroll to walk in.</p>
      </div>
      <div className="xp-portal absolute inset-0 z-[1]" aria-hidden="true">
        <div className="xp-floor" />
        <div className="xp-orbit-wrap absolute inset-x-0 top-[60%] flex justify-center">
          <Orbit />
        </div>
        <span className="xp-name absolute inset-x-0 top-[79%] z-[3] flex flex-col items-center gap-1 sm:inset-x-auto sm:top-[36%] sm:left-[calc(50%+clamp(150px,15vw,260px))] sm:items-start">
          <b className="font-display text-[clamp(18px,2.2vw,30px)] font-semibold tracking-[-0.045em] whitespace-nowrap text-paper">Dravya Bansal</b>
          <span className="text-[clamp(9px,0.9vw,11px)] font-semibold tracking-[0.18em] whitespace-nowrap text-lime uppercase">Founder, Claraverse</span>
        </span>
        <p className="xp-arrive absolute inset-x-0 bottom-[4svh] m-0 px-6 text-center font-display text-[clamp(24px,3.4vw,46px)] leading-[1.05] font-semibold tracking-[-0.055em] text-paper">
          This is where your store <span className="text-lime">comes to life.</span>
        </p>
      </div>
    </Scene>
  );
}

/* ---------- 2. Assemble ---------- */

const BUILD = [
  { t: 'Design', d: 'A brand-first storefront, laid out to sell from the first screen.' },
  { t: 'Shopify build', d: 'Collections, product pages and bundles, fast on every phone.' },
  { t: 'Checkout', d: 'A cart and checkout tuned so fewer shoppers drop off.' },
  { t: '3D & AR', d: 'Products shoppers can spin, zoom and place in their room.' },
];

export const part = (a: number, b: number, x: string, y: string, r: string, s = 0.2): V => ({ '--a': a, '--b': b, '--x': x, '--y': y, '--r': r, '--s': s });

function Store({ live }: { live?: boolean }) {
  return (
    <div className="xp-store" aria-hidden="true">
      <div className="xp-frame" />
      {/* chrome + nav */}
      <div className="xp-part absolute inset-x-0 top-0 flex h-[13%] items-center justify-between rounded-t-[20px] bg-surface px-[4%] text-ink" style={part(0, 0.14, '-34vw', '-22svh', '-14deg')}>
        <span className="flex gap-1.5">
          <i className="size-2 rounded-full bg-[#E5E9E1]" />
          <i className="size-2 rounded-full bg-[#E5E9E1]" />
          <i className="size-2 rounded-full bg-[#E5E9E1]" />
        </span>
        <b className="font-display text-[clamp(11px,1.6vw,15px)] tracking-[-0.05em]">loomiya</b>
        <span className="flex items-center gap-3 text-[clamp(9px,1.1vw,11px)] font-semibold text-muted">
          <span className="hidden sm:inline">Shop</span>
          <span className="hidden sm:inline">Festive</span>
          <span className="rounded-chip bg-ink px-2 py-1 text-lime">Cart 1</span>
        </span>
      </div>
      {/* hero */}
      <div className="xp-part absolute inset-x-0 top-[13%] h-[45%] overflow-hidden bg-[#ECE6DA]" style={part(0.06, 0.24, '36vw', '-26svh', '12deg')}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/store/hero.webp" alt="" width={1200} height={675} className="absolute inset-0 h-full w-full object-cover object-[78%_18%]" />
        <div className="relative z-[1] flex h-full w-[50%] flex-col justify-center gap-[6%] pl-[6%]">
          <span className="text-[clamp(8px,0.9vw,10px)] font-semibold tracking-[0.14em] text-forest uppercase">New · Festive edit</span>
          <b className="font-display text-[clamp(13px,2.1vw,23px)] leading-[1.02] tracking-[-0.06em] text-ink">Handwoven for every celebration.</b>
          <span className="self-start rounded-chip bg-ink px-3 py-1.5 text-[clamp(9px,1.1vw,12px)] font-bold text-lime">Shop now</span>
        </div>
        {/* 3D badge */}
        <span className="xp-part absolute top-[10%] right-[5%] z-[2] inline-flex items-center gap-1.5 rounded-chip bg-ink px-2.5 py-1 text-[clamp(9px,1.1vw,11px)] font-bold text-lime" style={part(0.76, 0.9, '0px', '0px', '0deg', 1)}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9" /></svg>
          View in 3D
        </span>
      </div>
      {/* products */}
      <div className="xp-part absolute inset-x-0 top-[58%] grid h-[42%] grid-cols-3 gap-[3%] rounded-b-[20px] bg-surface px-[4%] pt-[3%] pb-[5%]" style={part(0.18, 0.28, '0px', '8svh', '0deg', 0)}>
        {[
          { n: 'Kurta set', p: '₹4,299', img: 'kurta', x: '-20vw', r: '-10deg' },
          { n: 'Saree', p: '₹8,999', img: 'saree', x: '0vw', r: '6deg' },
          { n: 'Co-ord', p: '₹2,799', img: 'coord', x: '22vw', r: '12deg' },
        ].map((c, i) => (
          <div key={c.n} className="xp-part flex flex-col gap-[6%]" style={part(0.26 + i * 0.07, 0.42 + i * 0.07, c.x, '34svh', c.r)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/store/${c.img}.webp`} alt="" width={480} height={480} className="block min-h-0 w-full flex-1 rounded-[10px] object-cover" />
            <span className="flex items-baseline justify-between text-[clamp(9px,1.1vw,12px)] text-ink">
              <b>{c.n}</b>
              <span className="text-muted">{c.p}</span>
            </span>
          </div>
        ))}
      </div>
      {/* checkout */}
      <div className="xp-part absolute right-[-4%] bottom-[-6%] z-[3] flex w-[44%] flex-col gap-2 rounded-[14px] bg-surface p-[3%] text-ink shadow-[0_24px_60px_rgba(0,0,0,0.4)]" style={part(0.52, 0.7, '30vw', '10svh', '8deg')}>
        <span className="flex justify-between text-[clamp(9px,1.1vw,12px)]">
          <span className="text-muted">Order total</span>
          <b>₹4,299</b>
        </span>
        <span className="rounded-[8px] bg-lime py-1.5 text-center text-[clamp(9px,1.2vw,12px)] font-bold">{live ? 'Order placed' : 'Checkout'}</span>
      </div>
    </div>
  );
}

export function StoreAssemble({ eyebrow = 'WE BUILD THE STORE' }: { eyebrow?: string }) {
  const s = useScene(BUILD.length);
  return (
    <Scene scene={s} screens={4} label="We build the store" className="bg-ink text-paper">
      <div className="mx-auto grid h-full max-w-page grid-rows-[auto_1fr] items-center gap-6 px-4 pt-[100px] pb-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-1 lg:gap-12 lg:pt-[84px]">
        <div className="flex flex-col gap-4 lg:gap-6">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">Every piece, <span className="text-sage">built to sell.</span></h2>
          <ol className="m-0 hidden list-none flex-col p-0 lg:flex">
            {BUILD.map((b, i) => {
              const on = i === s.step;
              return (
                <li key={b.t} className="border-t border-paper/10 py-3.5 transition-colors duration-500">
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
          <p className="m-0 text-[14px] text-subtle lg:hidden" aria-live="polite">
            <b className="text-lime">{BUILD[s.step].t}.</b> {BUILD[s.step].d}
          </p>
        </div>
        <div className="flex justify-center">
          <Store />
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 3. Agents ---------- */

/** Agents sit at uneven distances and sizes around the store, like a real team, not a diagram. */
const AGENTS = [
  { id: 'cmo', role: 'AI CMO', task: 'Moved ₹8,000 to the reel that sells', x: 13, y: 22, z: 1.08, cx: 30, cy: 20 },
  { id: 'coo', role: 'AI COO', task: 'Restocked the rose kurta set', x: 86, y: 30, z: 0.94, cx: 70, cy: 18 },
  { id: 'cxo', role: 'AI CXO', task: 'Sorted 41 size exchanges', x: 9, y: 74, z: 0.98, cx: 26, cy: 84 },
  { id: 'cfo', role: 'AI CFO', task: 'Kept festive discounts in margin', x: 91, y: 80, z: 1.04, cx: 76, cy: 92 },
  { id: 'cto', role: 'AI CTO', task: 'Cut checkout to 1.2 s', x: 61, y: 4, z: 0.86, cx: 58, cy: 26 },
];

/** What the store is doing right now. Events arrive at irregular moments, like real traffic. */
const EVENTS = [
  { k: 'Order', t: 'Chanderi kurta set · Pune', v: '₹4,299', tone: 'lime' },
  { k: 'Chat', t: 'Size swap sorted by AI CXO', v: '9 s', tone: 'mint' },
  { k: 'Order', t: 'Banarasi saree · Jaipur', v: '₹8,999', tone: 'lime' },
  { k: 'Stock', t: 'Mulmul co-ord · 6 left, reorder sent', v: 'COO', tone: 'sand' },
  { k: 'Order', t: 'Mulmul co-ord · Bengaluru', v: '₹2,799', tone: 'lime' },
  { k: 'Ads', t: 'Paused a weak ad in Delhi', v: '+₹1,800', tone: 'mint' },
  { k: 'Order', t: 'Kurta set ×2 · Mumbai', v: '₹8,598', tone: 'lime' },
  { k: 'Review', t: '“Fabric is even better in person”', v: '5★', tone: 'sand' },
];

function useLiveFeed() {
  const [i, setI] = useState(0);
  const [orders, setOrders] = useState(128);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let t = 0;
    const tick = () => {
      setI((n) => n + 1);
      if (Math.random() > 0.45) setOrders((o) => o + 1 + Math.floor(Math.random() * 2));
      t = window.setTimeout(tick, 1100 + Math.random() * 2600);
    };
    t = window.setTimeout(tick, 1600);
    return () => window.clearTimeout(t);
  }, []);
  const feed = [0, 1, 2].map((d) => ({ ...EVENTS[(i + d) % EVENTS.length], key: i + d }));
  return { feed, orders };
}

const TONE: Record<string, string> = { lime: 'bg-lime text-ink', mint: 'bg-mint text-forest', sand: 'bg-[#F1E3C8] text-[#6b4a1f]' };

function LiveStore() {
  const { feed, orders } = useLiveFeed();
  return (
    <div className="xp-live absolute top-[56%] left-1/2 w-[min(440px,66vw,60svh)] -translate-x-1/2 -translate-y-1/2">
      <div className="xp-live-glow" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[22px] border border-lime/30 bg-surface text-ink shadow-[0_40px_100px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between px-4 py-2.5 text-[12px]">
          <b className="font-display text-[14px] tracking-[-0.05em]">loomiya</b>
          <span className="inline-flex items-center gap-1.5 font-semibold text-forest">
            <span className="xp-pulse size-2 rounded-full bg-leaf" /> Live · {orders} orders today
          </span>
        </div>
        <div className="relative aspect-[16/8] bg-[#ECE6DA]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/store/hero.webp" alt="" width={1200} height={675} className="absolute inset-0 h-full w-full object-cover object-[72%_35%]" />
          <span className="absolute bottom-3 left-3 rounded-chip bg-surface/90 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">Festive edit · 312 viewing</span>
        </div>
        <ul className="m-0 flex list-none flex-col gap-1.5 p-3" aria-live="polite">
          {feed.map((e, n) => (
            <li key={e.key} className="xp-feed flex items-center gap-2.5 rounded-[12px] bg-paper px-2.5 py-2 text-[12px]" style={{ opacity: 1 - n * 0.28 }}>
              <span className={`shrink-0 rounded-chip px-2 py-0.5 text-[10px] font-bold ${TONE[e.tone]}`}>{e.k}</span>
              <span className="min-w-0 flex-1 truncate text-left">{e.t}</span>
              <b className="shrink-0 tabular-nums">{e.v}</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function LiveAgents() {
  const s = useScene(AGENTS.length);
  const a = AGENTS[s.step];
  return (
    <Scene scene={s} screens={4} label="Then we give it a team" className="bg-ink text-paper">
      <div className="mx-auto flex h-full max-w-page flex-col items-center gap-3 px-4 pt-[96px] pb-4 text-center">
        <Eyebrow light>02 · THEN WE GIVE IT A TEAM</Eyebrow>
        <h2 className="m-0 font-display text-[clamp(24px,3.4vw,46px)] leading-[1.02] font-semibold tracking-[-0.055em]">
          Five AI agents. <span className="text-sage">One store that never sleeps.</span>
        </h2>
        <p className="m-0 min-h-[1.6em] text-[15px] text-subtle" aria-live="polite">
          <b className="text-lime">{a.role}</b> · {a.task}
        </p>
        <div className="relative w-full max-w-[1100px] flex-1">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {AGENTS.map((g, i) => (
              <path key={g.id} className="xp-line" pathLength={1} d={`M${g.x} ${g.y} Q${g.cx} ${g.cy} 50 54`} fill="none" stroke="#CBFF65" strokeOpacity=".5" strokeWidth="1.3" vectorEffect="non-scaling-stroke" style={{ '--a': 0.04 + i * 0.17 } as V} />
            ))}
          </svg>
          <LiveStore />
          {AGENTS.map((g, i) => (
            <div key={g.id} className="xp-agent absolute flex w-[clamp(88px,15vw,180px)] flex-col items-center gap-1.5" style={{ left: `${g.x}%`, top: `${g.y}%`, '--a': 0.04 + i * 0.17, '--z': g.z } as V}>
              <span className="block size-[clamp(42px,5.6vw,72px)] overflow-hidden rounded-full p-[3px]" style={{ background: i <= s.step ? '#CBFF65' : 'rgba(247,248,244,.15)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/agents/${g.id}.jpg?v=2`} alt="" width={96} height={96} className="block h-full w-full rounded-full object-cover" />
              </span>
              <b className="text-[clamp(11px,1.2vw,14px)]">{g.role}</b>
              <span className="xp-task hidden rounded-chip border border-lime/40 bg-ink/70 px-2.5 py-1 text-[11px] text-lime md:inline">{g.task}</span>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}

/* ---------- Our story ---------- */

const STORY = [
  { big: '2023', label: 'Where it began', title: 'Started in Mumbai.', body: 'Claraverse began on 28 January 2023 with one job: build Shopify stores that Indian D2C brands are proud of, and that actually sell.' },
  { big: '₹10K+', label: 'Who we build for', title: 'From first sales to million-dollar stores.', body: 'We have worked with stores doing ₹10,000 a month and with brands selling millions a year. Same care, same team, at every stage.' },
  { big: '3', label: 'Where we work', title: 'India, the US and Europe.', body: 'Half our clients are in India, the rest across the US and Europe. We work on your time zone.' },
  { big: 'Now', label: 'What we build next', title: '3D stores, run by AI agents.', body: 'We pair immersive Shopify stores with an AI team that handles the daily running, while our people stay accountable for the result.' },
];

function Story() {
  const s = useScene(STORY.length);
  const cur = STORY[s.step];
  return (
    <Scene scene={s} screens={6.5} label="Our story" className="bg-paper text-ink">
      <div className="mx-auto grid h-full max-w-page content-center gap-8 px-4 pt-[90px] pb-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-4">
          <Eyebrow>01 · OUR STORY</Eyebrow>
          <div className="relative h-[clamp(88px,16vw,200px)]">
            {STORY.map((st, i) => (
              <span
                key={st.big}
                aria-hidden={i !== s.step}
                className="absolute inset-0 font-display text-[clamp(64px,13vw,180px)] leading-[0.95] font-semibold tracking-[-0.07em] whitespace-nowrap text-ink transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
                style={{ opacity: i === s.step ? 1 : 0, transform: i === s.step ? 'none' : `translateY(${i < s.step ? -40 : 40}px)`, filter: i === s.step ? 'none' : 'blur(6px)', transition: i === s.step ? 'opacity .9s .3s, transform .9s .3s cubic-bezier(.2,.7,.2,1), filter .9s .3s' : 'opacity .35s, transform .35s, filter .35s' }}
              >
                {st.big}
              </span>
            ))}
          </div>
          <div className="flex gap-2" aria-hidden="true">
            {STORY.map((st, i) => (
              <span key={st.big} className="h-1 flex-1 overflow-hidden rounded-full bg-line">
                <span className="block h-full rounded-full bg-ink transition-[width] duration-[900ms]" style={{ width: i <= s.step ? '100%' : '0%' }} />
              </span>
            ))}
          </div>
        </div>
        <div className="relative min-h-[220px]" aria-live="polite">
          {STORY.map((st, i) => (
            <div
              key={st.title}
              className="absolute inset-0 flex flex-col gap-3 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
              style={{ opacity: i === s.step ? 1 : 0, transform: i === s.step ? 'none' : `translateY(${i < s.step ? -24 : 24}px)`, pointerEvents: i === s.step ? 'auto' : 'none', transition: i === s.step ? 'opacity .9s .35s, transform .9s .35s cubic-bezier(.2,.7,.2,1)' : 'opacity .3s, transform .3s' }}
            >
              <p className="m-0 text-[12px] font-semibold tracking-[0.14em] text-forest uppercase">{st.label}</p>
              <h2 className="m-0 font-display text-[clamp(26px,3.4vw,44px)] leading-[1.04] font-semibold tracking-[-0.055em] text-balance">{st.title}</h2>
              <p className="m-0 max-w-[480px] text-[16px] leading-relaxed text-muted">{st.body}</p>
            </div>
          ))}
          <span className="sr-only">{cur.title}</span>
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 4. Control ---------- */

const PROMISES = [
  { t: 'Fixed scope, fixed price', d: 'Agreed in writing before any work starts.', icon: 'M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5z' },
  { t: 'One project lead', d: 'One person who knows your store, start to finish.', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0' },
  { t: 'A demo every week', d: 'You see real progress, not status reports.', icon: 'M3 5h18v12H3zM8 21h8M12 17v4' },
  { t: 'You own everything', d: 'Code, designs, data and accounts stay yours.', icon: 'M5 12.5l4.5 4.5L19 7.5' },
];
const ASKS = [
  { who: 'AI COO', id: 'coo', img: 'kurta', what: 'Reorder 120 Chanderi kurta sets before Diwali?', why: '14 left · selling 9 a day · 5-day restock' },
  { who: 'AI CMO', id: 'cmo', img: 'hero', what: 'Move ₹20,000 to the reel that is selling best?', why: '4.1× return vs 1.6× on the other ad' },
  { who: 'AI CFO', id: 'cfo', img: 'saree', what: 'Pause the discount on two low-margin sarees?', why: 'Margin 11% after discount, target 30%' },
];

function Control() {
  const s = useScene(4);
  return (
    <Scene scene={s} screens={3.5} label="You stay in control" className="bg-paper text-ink">
      <div className="mx-auto grid h-full max-w-page content-center gap-10 px-4 pt-[90px] pb-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>03 · HOW WE WORK WITH YOU</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Agents do the work. <span className="text-sage">You make the calls.</span>
          </h2>
          <p className="m-0 hidden max-w-[460px] text-[16px] leading-relaxed text-muted sm:block">Your AI team handles the daily running and asks before anything that matters. Our people own the result.</p>
          <ul className="m-0 mt-2 grid list-none grid-cols-2 gap-x-4 gap-y-3 p-0 sm:gap-x-6 sm:gap-y-5">
            {PROMISES.map((p, i) => (
              <li key={p.t} className="xp-line-text flex gap-3 border-t border-line pt-4" style={{ '--a': 0.06 + i * 0.16 } as V}>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-mint text-forest">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p.icon} /></svg>
                </span>
                <span className="flex flex-col gap-0.5">
                  <b className="text-[13px] leading-snug font-semibold text-ink sm:text-[15px]">{p.t}</b>
                  <span className="hidden text-[14px] leading-snug text-muted sm:block">{p.d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto h-[360px] w-full max-w-[460px] sm:h-[440px]">
          {ASKS.map((q, i) => (
            <div key={q.who} className="xp-card absolute inset-x-0 top-0 flex gap-3.5 rounded-[20px] border border-line bg-surface p-3.5 shadow-[0_18px_50px_rgba(7,16,9,0.12)]" style={{ '--a': 0.08 + i * 0.18, '--i': i, zIndex: 3 - i } as V}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/store/${q.img}.webp`} alt="" width={96} height={96} className="size-[64px] shrink-0 rounded-[14px] object-cover object-[70%_25%] sm:size-[88px]" />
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
          <div className="xp-done absolute inset-x-0 top-[170px] sm:top-[196px] flex items-center justify-center gap-2.5 font-display text-[18px] font-semibold tracking-[-0.04em] text-forest">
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

/* ---------- 5. Reach (not pinned) ---------- */

const MARKETS = [
  { n: 'India', city: 'Mumbai', tz: 'Asia/Kolkata', v: 50, c: '#CBFF65' },
  { n: 'United States', city: 'New York', tz: 'America/New_York', v: 30, c: '#80BF24' },
  { n: 'Europe', city: 'London', tz: 'Europe/London', v: 20, c: '#3f7a2c' },
];

/** Where our clients are: one split bar, then a card per region with its live local time. */
export function MarketSplit() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setIn] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setIn(true), io.disconnect()), { threshold: 0.3 });
    io.observe(el);
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 30000);
    return () => { io.disconnect(); window.clearInterval(t); };
  }, []);
  const time = (tz: string) => (now ? now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }) : '--:--');
  return (
    <div ref={ref} className={`flex flex-col gap-6 ${inView ? 'xp-in' : ''}`}>
      <div className="flex h-2 w-full gap-1.5 overflow-hidden rounded-full" aria-hidden="true">
        {MARKETS.map((m, i) => (
          <span key={m.n} className="xp-bar block h-full rounded-full" style={{ width: `${m.v}%`, background: m.c, transitionDelay: `${i * 160}ms` }} />
        ))}
      </div>
      <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0 sm:gap-5">
        {MARKETS.map((m, i) => (
          <li key={m.n} className={`flex flex-col gap-3 rounded-[18px] p-3 sm:gap-7 sm:rounded-[24px] sm:p-7 ${i === 0 ? 'bg-ink text-paper' : 'border border-line bg-surface text-ink'}`}>
            <span className="flex flex-wrap items-center justify-between gap-x-2 text-[11px] font-semibold sm:text-[12px]">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full" style={{ background: m.c }} />
                {m.city}
              </span>
              <span className={`tabular-nums ${i === 0 ? 'text-lime' : 'text-forest'}`}>{time(m.tz)}</span>
            </span>
            <b className="font-display text-[clamp(32px,5vw,64px)] leading-none font-semibold tracking-[-0.06em]">
              {m.v}
              <span className={i === 0 ? 'text-lime' : 'text-leaf'}>%</span>
            </b>
            <span className="flex flex-col gap-1">
              <b className="text-[13px] sm:text-[15px]">{m.n}</b>
              <span className={`text-[13px] leading-snug ${i === 0 ? 'text-subtle' : 'text-muted'}`}>of our clients</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AboutExperience() {
  return (
    <>
      <Enter />
      <Story />
      <StoreAssemble eyebrow="02 · WHAT WE BUILD" />
      <Control />
    </>
  );
}
