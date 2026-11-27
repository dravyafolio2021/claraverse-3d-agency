'use client';

import { useEffect, useRef, useState } from 'react';

const PHASES = [
  { n: '01', t: 'Discover & audit', w: 'Week 1', d: 'We audit your store, stack and funnel, then hand you a plan with a fixed price.' },
  { n: '02', t: 'Design & build', w: 'Weeks 2–7', d: 'Store design, 3D product work and a full Shopify build, demoed to you every week.' },
  { n: '03', t: 'Automate', w: 'Week 8', d: 'We switch on your AI agents and agree which decisions need your approval.' },
  { n: '04', t: 'Grow', w: 'Ongoing', d: 'Monthly reviews, new tests, new channels and new markets.' },
];

function Cube() {
  return (
    <div className="sx-cube" aria-hidden="true">
      <i className="f1"><b>claraverse</b></i><i className="f2" /><i className="f3"><b>3D</b></i><i className="f4" /><i className="f5" /><i className="f6" />
    </div>
  );
}

const card = 'w-[248px] rounded-[18px] bg-surface p-4 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.35)]';
const head = 'flex items-center justify-between text-[13px] font-bold';
const row = 'flex items-center justify-between gap-3 border-t border-[#EEF1EA] py-2 text-[12.5px]';

function Toggle() {
  return (
    <span className="relative h-5 w-9 shrink-0 rounded-full bg-leaf">
      <span className="absolute top-0.5 right-0.5 size-4 rounded-full bg-white" />
    </span>
  );
}

/** One visual per phase, all on the same 248 px card so spacing matches across the row. */
const STAGES = [
  <div key="audit" className={card}>
    <div className={head}>Store audit<span className="text-[11px] font-medium text-muted">Week 1</span></div>
    <div className="my-3 flex items-center gap-3">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-full" style={{ background: 'conic-gradient(#80BF24 0 62%, #E6E9E2 62% 100%)' }}>
        <span className="flex size-[42px] items-center justify-center rounded-full bg-white font-display text-[14px] font-semibold">62</span>
      </span>
      <span className="text-[12.5px] leading-snug text-muted">Store health score. 14 fixes found.</span>
    </div>
    {[['#E5484D', 'Mobile page load 4.8 s'], ['#E7A51C', 'Checkout drops 38%'], ['#80BF24', 'Plan and fixed price ready']].map(([c, t]) => (
      <div key={t} className={row} style={{ justifyContent: 'flex-start' }}>
        <span className="size-2 shrink-0 rounded-full" style={{ background: c }} />
        {t}
      </div>
    ))}
  </div>,
  <div key="build" className="flex flex-col items-center gap-5">
    <div className="scale-[.8]"><Cube /></div>
    <div className={card}>
      {[['Store design', 'Done'], ['3D product views', 'Done'], ['Shopify build', 'Live']].map(([t, st], i) => (
        <div key={t} className={row} style={i === 0 ? { borderTop: 0, paddingTop: 0 } : undefined}>
          <span className="font-semibold">{t}</span>
          <span className={`rounded-chip px-2 py-0.5 text-[11px] font-bold ${st === 'Live' ? 'bg-lime text-ink' : 'bg-mint text-forest'}`}>{st}</span>
        </div>
      ))}
    </div>
  </div>,
  <div key="agents" className={card}>
    <div className={`${head} mb-1`}>Agents switched on</div>
    {['AI CFO · finance', 'AI CMO · marketing', 'AI COO · stock', 'AI CXO · support', 'Big calls need your OK'].map((t) => (
      <div key={t} className={row}>
        {t}
        <Toggle />
      </div>
    ))}
  </div>,
  <div key="grow" className={card}>
    <div className={head}>
      Monthly revenue<span className="font-display text-[15px] font-semibold text-forest">+2.2x</span>
    </div>
    <div className="mt-4 flex h-[120px] items-end gap-2">
      {[30, 38, 47, 58, 72, 92].map((h, i) => (
        <span key={h} className="flex-1 rounded-t-[8px] rounded-b-[4px]" style={{ height: `${h}%`, background: i === 5 ? '#CBFF65' : i === 4 ? '#80BF24' : '#DCE6D1', border: i === 5 ? '1.5px solid #071009' : undefined }} />
      ))}
    </div>
    <div className="mt-2 flex justify-between text-[11px] text-sage">
      <span>Launch</span>
      <span>Month 6</span>
    </div>
  </div>,
];

/**
 * Four-phase delivery timeline. Everything is visible at once, no clicking: as the section scrolls
 * through the screen, the rail fills and each phase lights up in turn.
 */
export function ProcessStepper() {
  const secRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [pinned, setPinned] = useState(false);
  // How many phases are on screen so far (0–4).
  const [count, setCount] = useState(0);

  useEffect(() => {
    const sec = secRef.current, inner = innerRef.current;
    if (!sec || !inner) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(PHASES.length); return; }
    let raf = 0;
    let pin = false;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      // Pin only on wide screens where the whole row fits in one screen.
      const fits = window.innerWidth >= 1280 && inner.offsetHeight <= vh - 32;
      if (fits !== pin) { pin = fits; setPinned(fits); raf = requestAnimationFrame(update); return; }
      const r = sec.getBoundingClientRect();
      if (pin) {
        // The section holds still while you scroll; each quarter of that scroll brings in the next phase.
        const p = Math.min(1, Math.max(0, -r.top / (sec.offsetHeight - vh)));
        setCount(r.top > vh * 0.35 ? 0 : Math.min(PHASES.length, 1 + Math.floor(p / 0.24)));
      } else {
        // Stacked layout: each phase appears as it scrolls into view.
        setCount(items.current.filter((el) => el && el.getBoundingClientRect().top < vh * 0.82).length);
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    requestAnimationFrame(update);
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  const shown = (k: number) => k < count;
  const fill = count / PHASES.length;

  return (
    <section
      ref={secRef}
      aria-label="How we work"
      className={pinned ? 'relative mt-[clamp(32px,4vw,56px)]' : 'pt-[clamp(64px,9vw,112px)]'}
      style={{ height: pinned ? `calc(100vh + ${(PHASES.length - 1) * 70}vh)` : undefined }}
    >
      <div className={pinned ? 'sticky top-0 flex h-svh items-center' : ''}>
      <div ref={innerRef} className="mx-auto w-full max-w-page px-4 py-4">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">HOW WE WORK</p>
          <h2 className="m-0 font-display text-[clamp(28px,3.4vw,44px)] leading-[1.04] font-semibold tracking-[-0.055em]">
            Live in eight weeks. <span className="text-sage">Growing from week nine.</span>
          </h2>
        </div>
        <p className="m-0 max-w-[360px] text-[14px] leading-relaxed text-muted">Fixed scope and price · One project lead · Weekly demo · You own everything</p>
      </div>

      <div className="relative mt-[clamp(28px,4vw,48px)]">
        {/* rail */}
        <div aria-hidden="true" className="absolute top-[7px] right-0 left-0 hidden h-[2px] rounded-full bg-line xl:block">
          <div className="h-full rounded-full bg-ink transition-[width] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]" style={{ width: `${fill * 100}%` }} />
        </div>
        <div aria-hidden="true" className="absolute top-0 bottom-0 left-[7px] w-[2px] rounded-full bg-line md:hidden">
          <div className="w-full rounded-full bg-ink transition-[height] duration-700" style={{ height: `${fill * 100}%` }} />
        </div>

        <ol className="m-0 grid list-none gap-x-5 gap-y-10 p-0 md:grid-cols-2 xl:grid-cols-4">
          {PHASES.map((ph, k) => {
            const on = shown(k) ? 1 : 0;
            return (
              <li
                key={ph.n}
                ref={(el) => {
                  items.current[k] = el;
                }}
                className="relative flex flex-col gap-3 pl-8 transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] md:pl-0 xl:pt-8"
                style={{ opacity: shown(k) ? 1 : 0, transform: shown(k) ? 'none' : 'translateY(48px)' }}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 size-4 rounded-full border-2 transition-colors duration-500 md:hidden xl:block"
                  style={{ borderColor: on > 0.5 ? '#071009' : '#C9D2C1', background: on > 0.5 ? '#CBFF65' : '#F7F8F4' }}
                />
                <div className="flex items-baseline justify-between gap-3 transition-opacity duration-500" style={{ opacity: 0.4 + on * 0.6 }}>
                  <span className="font-display text-[19px] font-semibold tracking-[-0.045em]">
                    <span className="mr-2 text-[13px] text-sage">{ph.n}</span>
                    {ph.t}
                  </span>
                  <span className="shrink-0 text-[12px] font-semibold text-forest">{ph.w}</span>
                </div>
                <p className="m-0 text-sm leading-normal text-muted transition-opacity duration-500 md:min-h-[4.5em]" style={{ opacity: 0.45 + on * 0.55 }}>
                  {ph.d}
                </p>
                <div
                  className="relative mt-1 flex h-[300px] items-center justify-center overflow-hidden rounded-[22px] p-4 transition-[filter,transform] duration-700"
                  style={{
                    background: 'radial-gradient(80% 80% at 50% 40%,#1E3A16,#071009 80%)',
                    filter: on > 0.5 ? 'none' : 'grayscale(1) brightness(1.25) opacity(.55)',
                    transform: on > 0.5 ? 'none' : 'translateY(10px) scale(.98)',
                  }}
                >
                  {STAGES[k]}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      </div>
      </div>
    </section>
  );
}
