'use client';

import { useEffect, useRef, useState } from 'react';
import { ART } from '@/components/home/industries-grid';
import { LOGOS } from '@/components/home/stack-logos';
import './about-exp.css';

type V = React.CSSProperties & Record<`--${string}`, string | number>;

/**
 * One pinned scene. While its section scrolls past, the sticky stage stays on screen and the section's
 * --p goes from 0 to 1; children animate from that in CSS. `step` is the same progress cut into `steps` parts.
 */
function useScene(steps: number) {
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

function Scene({ scene, screens, className, children, label }: { scene: ReturnType<typeof useScene>; screens: number; className?: string; children: React.ReactNode; label: string }) {
  return (
    <section ref={scene.ref} aria-label={label} className="relative" style={{ height: scene.still ? undefined : `${screens * 100}svh`, '--p': 0 } as V}>
      <div className={`${scene.still ? 'relative min-h-svh' : 'sticky top-0 h-svh'} overflow-hidden ${className ?? ''}`}>{children}</div>
    </section>
  );
}

const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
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
  <img src={`/agents/${id}.jpg`} alt="" width={64} height={64} className="block h-full w-full rounded-full object-cover" />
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
  return (
    <div className="xp-orbit" aria-hidden="true">
      <div className="xp-tilt">
        <Ring items={ECOSYSTEM} radius="min(46vmin, 44vw)" speed={90} reverse big />
        <Ring items={PLATFORMS} radius="min(28vmin, 29vw)" speed={60} />
      </div>
      {/* the core: the founder at the centre of it all */}
      <div className="xp-core absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[clamp(6px,1vw,12px)]">
        <span className="relative flex size-[clamp(72px,12vw,156px)] items-center justify-center">
          <span className="xp-aura absolute inset-[-28%] rounded-full" aria-hidden="true" />
          <span className="xp-halo absolute inset-[-12%] rounded-full border border-lime/40" aria-hidden="true" />
          <span className="xp-halo xp-halo-2 absolute inset-[-24%] rounded-full border border-dashed border-lime/25" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/team-dravya.jpg" alt="Dravya Bansal, founder of Claraverse" width={180} height={180} className="relative block size-full rounded-full border-[3px] border-lime object-cover shadow-[0_0_60px_rgba(203,255,101,0.35)]" />
        </span>
        <span className="flex flex-col items-center gap-0.5 rounded-[14px] border border-lime/25 bg-[#0D1B0F]/85 px-3 py-1.5 backdrop-blur">
          <b className="font-display text-[clamp(12px,1.3vw,16px)] font-semibold tracking-[-0.04em] whitespace-nowrap text-paper">Dravya Bansal</b>
          <span className="text-[clamp(8px,0.85vw,10px)] font-semibold tracking-[0.12em] whitespace-nowrap text-lime uppercase">Founder · Claraverse</span>
        </span>
      </div>
    </div>
  );
}

/* ---------- 1. Enter ---------- */

function Enter() {
  const s = useScene(2);
  return (
    <Scene scene={s} screens={2.8} label="Step inside" className="bg-paper">
      <div className="xp-intro relative z-[2] mx-auto flex h-[56svh] max-w-page flex-col items-center justify-end gap-5 px-4 pb-8 text-center">
        <Eyebrow>ABOUT CLARAVERSE</Eyebrow>
        <h1 className="m-0 font-display text-[clamp(36px,6vw,80px)] leading-[0.98] font-semibold tracking-[-0.065em] text-balance">
          Step inside <span className="text-leaf">agentic commerce.</span>
        </h1>
        <p className="m-0 max-w-[520px] text-[clamp(15px,1.5vw,18px)] leading-relaxed text-muted">We build Shopify stores that run themselves, and we stay beside you while they do. Scroll to walk in.</p>
      </div>
      <div className="xp-portal absolute inset-0 z-[1]" aria-hidden="true">
        <div className="xp-floor" />
        <div className="xp-orbit-wrap absolute inset-x-0 top-[44%] flex -translate-y-1/2 justify-center">
          <Orbit />
        </div>
        <p className="xp-arrive absolute inset-x-0 bottom-[9svh] m-0 px-6 text-center font-display text-[clamp(26px,4vw,52px)] leading-[1.05] font-semibold tracking-[-0.055em] text-paper">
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

const part = (a: number, b: number, x: string, y: string, r: string, s = 0.2): V => ({ '--a': a, '--b': b, '--x': x, '--y': y, '--r': r, '--s': s });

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
        <b className="font-display text-[clamp(11px,1.6vw,15px)] tracking-[-0.05em]">greenleaf</b>
        <span className="flex items-center gap-3 text-[clamp(9px,1.1vw,11px)] font-semibold text-muted">
          <span className="hidden sm:inline">Shop</span>
          <span className="hidden sm:inline">Bundles</span>
          <span className="rounded-chip bg-ink px-2 py-1 text-lime">Cart 1</span>
        </span>
      </div>
      {/* hero */}
      <div className="xp-part absolute inset-x-0 top-[13%] h-[45%] overflow-hidden bg-[linear-gradient(160deg,#d3e0c4,#aac391_60%,#8fb078)]" style={part(0.06, 0.24, '36vw', '-26svh', '12deg')}>
        <div className="relative z-[1] flex h-full w-[55%] flex-col justify-center gap-[6%] pl-[6%]">
          <b className="font-display text-[clamp(15px,2.4vw,26px)] leading-[1] tracking-[-0.06em] text-ink">Daily greens, done right.</b>
          <span className="self-start rounded-chip bg-ink px-3 py-1.5 text-[clamp(9px,1.1vw,12px)] font-bold text-lime">Shop now</span>
        </div>
        <svg className="xp-hero-art" viewBox="0 0 300 300" preserveAspectRatio="xMaxYMax meet">{ART.supplements}</svg>
        {/* 3D badge */}
        <span className="xp-part absolute top-[10%] right-[5%] z-[2] inline-flex items-center gap-1.5 rounded-chip bg-ink px-2.5 py-1 text-[clamp(9px,1.1vw,11px)] font-bold text-lime" style={part(0.76, 0.9, '0px', '0px', '0deg', 1)}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9" /></svg>
          View in 3D
        </span>
      </div>
      {/* products */}
      <div className="xp-part absolute inset-x-0 top-[58%] grid h-[42%] grid-cols-3 gap-[3%] rounded-b-[20px] bg-surface p-[4%]" style={part(0.18, 0.28, '0px', '8svh', '0deg', 0)}>
        {[
          { n: 'Greens', p: '₹1,499', c: '#DCE6D1', x: '-20vw', r: '-10deg' },
          { n: 'Protein', p: '₹2,199', c: '#F1E3C8', x: '0vw', r: '6deg' },
          { n: 'Sleep', p: '₹1,299', c: '#E3DDF0', x: '22vw', r: '12deg' },
        ].map((c, i) => (
          <div key={c.n} className="xp-part flex flex-col gap-[6%]" style={part(0.26 + i * 0.07, 0.42 + i * 0.07, c.x, '34svh', c.r)}>
            <span className="block flex-1 rounded-[10px]" style={{ background: c.c }} />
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
          <b>₹1,499</b>
        </span>
        <span className="rounded-[8px] bg-lime py-1.5 text-center text-[clamp(9px,1.2vw,12px)] font-bold">{live ? 'Order placed' : 'Checkout'}</span>
      </div>
    </div>
  );
}

function Assemble() {
  const s = useScene(BUILD.length);
  return (
    <Scene scene={s} screens={4} label="We build the store" className="bg-ink text-paper">
      <div className="mx-auto grid h-full max-w-page grid-rows-[auto_1fr] items-center gap-6 px-4 pt-[100px] pb-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-1 lg:gap-12 lg:pt-[84px]">
        <div className="flex flex-col gap-4 lg:gap-6">
          <Eyebrow light>01 · WE BUILD THE STORE</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">Every piece, <span className="text-sage">built to sell.</span></h2>
          <ol className="m-0 hidden list-none flex-col p-0 sm:flex">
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
          <p className="m-0 text-[14px] text-subtle sm:hidden" aria-live="polite">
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

const AGENTS = [
  { id: 'cmo', role: 'AI CMO', task: 'Moved budget to the winning ad', x: 12, y: 30 },
  { id: 'coo', role: 'AI COO', task: 'Restocked the bestsellers', x: 88, y: 30 },
  { id: 'cxo', role: 'AI CXO', task: 'Answered 41 chats in seconds', x: 10, y: 78 },
  { id: 'cfo', role: 'AI CFO', task: 'Kept every order in margin', x: 90, y: 78 },
  { id: 'cto', role: 'AI CTO', task: 'Made checkout faster', x: 50, y: 7 },
];

function Agents() {
  const s = useScene(AGENTS.length);
  const a = AGENTS[s.step];
  return (
    <Scene scene={s} screens={4} label="Then we give it a team" className="bg-ink text-paper">
      <div className="mx-auto flex h-full max-w-page flex-col items-center gap-4 px-4 pt-[100px] pb-6 text-center lg:pt-[96px]">
        <Eyebrow light>02 · THEN WE GIVE IT A TEAM</Eyebrow>
        <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
          Five AI agents. <span className="text-sage">One store that never sleeps.</span>
        </h2>
        <p className="m-0 min-h-[1.6em] text-[15px] text-subtle" aria-live="polite">
          <b className="text-lime">{a.role}</b> · {a.task}
        </p>
        <div className="relative w-full max-w-[980px] flex-1">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {AGENTS.map((g, i) => (
              <line key={g.id} className="xp-line" pathLength={1} x1={g.x} y1={g.y} x2={50} y2={56} stroke="#CBFF65" strokeOpacity=".55" strokeWidth="1.4" vectorEffect="non-scaling-stroke" style={{ '--a': 0.04 + i * 0.17 } as V} />
            ))}
          </svg>
          {/* the store in the middle */}
          <div className="absolute top-[56%] left-1/2 w-[min(300px,46vw)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[18px] border border-lime/30 bg-surface text-ink shadow-[0_0_0_8px_rgba(203,255,101,0.06),0_30px_80px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between px-3 py-2 text-[11px]">
              <b className="font-display tracking-[-0.05em]">greenleaf</b>
              <span className="inline-flex items-center gap-1.5 font-semibold text-forest">
                <span className="ag-dot size-1.5 rounded-full bg-leaf" /> Live
              </span>
            </div>
            <div className="relative h-[clamp(70px,12vw,120px)] bg-[linear-gradient(160deg,#d3e0c4,#aac391_60%,#8fb078)]">
              <svg className="absolute right-0 bottom-0 h-full w-1/2" viewBox="0 0 300 300" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">{ART.supplements}</svg>
            </div>
            <div className="grid grid-cols-3 gap-px bg-line text-center text-[10px]">
              {[['Orders', '128'], ['Chats', '41'], ['Stock', 'OK']].map(([k, v]) => (
                <span key={k} className="flex flex-col bg-surface py-2">
                  <b className="text-[13px]">{v}</b>
                  <span className="text-muted">{k}</span>
                </span>
              ))}
            </div>
          </div>
          {AGENTS.map((g, i) => (
            <div key={g.id} className="xp-agent absolute flex w-[clamp(90px,16vw,170px)] flex-col items-center gap-1.5" style={{ left: `${g.x}%`, top: `${g.y}%`, '--a': 0.04 + i * 0.17 } as V}>
              <span className="block size-[clamp(44px,6vw,72px)] overflow-hidden rounded-full p-[3px]" style={{ background: i <= s.step ? '#CBFF65' : 'rgba(247,248,244,.15)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/agents/${g.id}.jpg`} alt="" width={96} height={96} className="block h-full w-full rounded-full object-cover" />
              </span>
              <b className="text-[clamp(11px,1.2vw,14px)]">{g.role}</b>
              <span className="xp-task hidden rounded-chip border border-lime/40 px-2.5 py-1 text-[11px] text-lime md:inline">{g.task}</span>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}

/* ---------- 4. Control ---------- */

const PROMISES = ['Fixed scope. Fixed price.', 'One project lead.', 'A demo every week.', 'You own everything.'];
const ASKS = [
  { who: 'AI COO', what: 'Reorder 400 units of Greens before the weekend?' },
  { who: 'AI CMO', what: 'Move ₹20,000 to the ad that is converting best?' },
  { who: 'AI CFO', what: 'Pause the discount on two low-margin products?' },
];

function Control() {
  const s = useScene(4);
  return (
    <Scene scene={s} screens={3.5} label="You stay in control" className="bg-paper text-ink">
      <div className="mx-auto grid h-full max-w-page content-center gap-10 px-4 pt-[90px] pb-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-5">
          <Eyebrow>03 · YOU STAY IN CONTROL</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            Agents do the work. <span className="text-sage">You make the calls.</span>
          </h2>
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {PROMISES.map((t, i) => (
              <li key={t} className="xp-line-text font-display text-[clamp(20px,2.6vw,34px)] leading-[1.2] font-semibold tracking-[-0.05em]" style={{ '--a': 0.06 + i * 0.16 } as V}>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto h-[330px] w-full max-w-[440px]">
          {ASKS.map((q, i) => (
            <div key={q.who} className="xp-card absolute inset-x-0 top-0 flex items-center gap-3 rounded-[18px] border border-line bg-surface p-4 shadow-[0_18px_50px_rgba(7,16,9,0.12)]" style={{ '--a': 0.08 + i * 0.18, '--i': i, zIndex: 3 - i } as V}>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint font-display text-[11px] font-semibold text-forest">{q.who.split(' ')[1]}</span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <b className="text-[12px] tracking-[0.06em] text-forest">{q.who}</b>
                <span className="text-[14px] leading-snug">{q.what}</span>
              </span>
              <span className="shrink-0 rounded-chip bg-ink px-3 py-2 text-[12px] font-bold text-lime">Approve</span>
            </div>
          ))}
          <div className="xp-done absolute inset-x-0 top-[184px] sm:top-[156px] flex items-center justify-center gap-2.5 font-display text-[18px] font-semibold tracking-[-0.04em] text-forest">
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

export function MarketSplit() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setIn(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const rows: [string, number][] = [['India', 50], ['United States', 30], ['Europe', 20]];
  return (
    <div ref={ref} className={`flex flex-col gap-5 ${inView ? 'xp-in' : ''}`}>
      {rows.map(([n, v], i) => (
        <div key={n} className="flex flex-col gap-2">
          <span className="flex items-baseline justify-between">
            <b className="font-display text-[18px] font-semibold tracking-[-0.04em]">{n}</b>
            <span className="text-[14px] font-semibold text-forest">{v}% of clients</span>
          </span>
          <span className="block h-3 overflow-hidden rounded-full bg-line">
            <span className="xp-bar block h-full rounded-full" style={{ width: `${v * 2}%`, background: i === 0 ? '#CBFF65' : i === 1 ? '#80BF24' : '#244A1A', transitionDelay: `${i * 150}ms` }} />
          </span>
        </div>
      ))}
    </div>
  );
}

export function AboutExperience() {
  return (
    <>
      <Enter />
      <Assemble />
      <Agents />
      <Control />
    </>
  );
}
