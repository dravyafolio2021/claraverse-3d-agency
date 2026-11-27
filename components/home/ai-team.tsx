'use client';

import Link from 'next/link';
import { ArrowIcon } from '@/components/brand';
import { useEffect, useRef, useState } from 'react';
import { useTick } from './use-tick';

type Agent = {
  id: string;
  role: string;
  area: string;
  photo: string;
  working: string;
  done: string;
  /** Position of the avatar centre inside the square stage, in %. */
  x: number;
  y: number;
};

/** The order agents pick up the founder's request. */
const AGENTS: Agent[] = [
  { id: 'cmo', role: 'AI CMO', area: 'Marketing', photo: '/agents/cmo.jpg', working: 'Moving budget to winning ads', done: 'Ads tuned', x: 10, y: 50 },
  { id: 'cto', role: 'AI CTO', area: 'Store tech', photo: '/agents/cto.jpg', working: 'Speeding up checkout', done: 'Checkout faster', x: 20, y: 12 },
  { id: 'coo', role: 'AI COO', area: 'Stock', photo: '/agents/coo.jpg', working: 'Restocking bestsellers', done: 'Stock secured', x: 80, y: 12 },
  { id: 'cxo', role: 'AI CXO', area: 'Support', photo: '/agents/cxo.jpg', working: 'Recovering carts on WhatsApp', done: 'Carts recovered', x: 90, y: 50 },
  { id: 'cfo', role: 'AI CFO', area: 'Finance', photo: '/agents/cfo.jpg', working: 'Checking margin on every order', done: 'Margin safe', x: 50, y: 89 },
];

const ROLE_ORDER = ['cfo', 'cmo', 'coo', 'cto', 'cxo'];

function Clock() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/** Agentic commerce band: the founder asks once, and each AI agent picks up its part of the job in turn. */
export function AiTeam() {
  const t = useTick(2200);
  const step = t % (AGENTS.length + 1); // one extra beat to show everything done
  const active = step < AGENTS.length ? step : -1;
  const allDone = active === -1;
  const progress = allDone ? 100 : Math.round(((active + 0.5) / AGENTS.length) * 100);
  const current = allDone ? null : AGENTS[active];

  // Scroll-driven expansion: the dark panel grows from an inset card to the full screen, then holds while the agents work.
  const secRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(true);
  useEffect(() => {
    const sec = secRef.current, bg = bgRef.current, content = contentRef.current;
    if (!sec || !bg || !content) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vw = document.documentElement.clientWidth, vh = window.innerHeight;
      const pad = Math.min(44, Math.max(24, vw * 0.04));
      const panelH = content.offsetHeight + pad * 2;
      const fits = panelH <= vh - 24;
      if (fits !== pinned) setPinned(fits);
      const r = sec.getBoundingClientRect();
      const raw = fits ? 1 - r.top / vh : 1 - (r.top - vh * 0.1) / (vh * 0.6);
      const p = Math.min(1, Math.max(0, raw));
      const e = 1 - Math.pow(1 - p, 3);
      const panelW = Math.min(1200, vw - 32);
      const ix = ((vw - panelW) / 2) * (1 - e);
      const iy = fits ? Math.max(0, (vh - panelH) / 2) * (1 - e) : 0;
      const rad = 32 * (1 - e);
      bg.style.clipPath = `inset(${iy}px ${ix}px round ${rad}px)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [pinned]);

  return (
    <section id="agents" ref={secRef} className="relative mt-[clamp(64px,9vw,112px)]" style={{ height: pinned ? '200vh' : undefined }}>
      <div className={pinned ? 'sticky top-0 flex h-svh items-center overflow-hidden' : 'relative py-[clamp(24px,4vw,44px)]'}>
      <div ref={bgRef} aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 85% 10%, #17301A 0%, #0A160C 55%, #071009 100%)', clipPath: 'inset(0px 16px round 32px)' }} />
      <div ref={contentRef} className="ag4 relative z-[1] mx-auto w-full max-w-page px-[calc(16px+clamp(24px,4vw,44px))] text-paper">
        <div className="flex min-w-0 flex-col gap-4">
          <p className="m-0 flex items-center gap-2.5 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">
            <span className="ag-live" />
            AGENTIC COMMERCE
          </p>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,40px)] leading-[1.05] font-semibold tracking-[-0.055em] text-balance">
            Your AI team runs the store. <span className="text-sage">You just say yes.</span>
          </h2>
          <p className="m-0 max-w-[440px] text-[15px] leading-relaxed text-subtle">
            Finance, marketing, stock, tech and support agents watch your business all day, fix what they can, and send you only the decisions that need you.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ROLE_ORDER.map((id) => {
              const a = AGENTS.find((x) => x.id === id)!;
              const on = current?.id === id;
              return (
                <span key={id} className={`inline-flex items-center gap-1.5 rounded-chip border px-[11px] py-[7px] text-[12px] font-semibold transition-all duration-300 ${on ? 'border-lime bg-lime text-ink' : 'border-paper/20 text-[#C9D4C3]'}`}>
                  <span className={`size-1.5 rounded-full ${on ? 'bg-ink' : 'bg-leaf'}`} />
                  {a.role}
                </span>
              );
            })}
          </div>
          <Link href="#start" className="mt-1 inline-flex items-center gap-2.5 self-start rounded-chip bg-lime px-[22px] py-3.5 text-[15px] font-bold text-ink no-underline">
            Get an AI team on my store <ArrowIcon size={16} />
          </Link>
        </div>

        {/* Visual: the request in the middle, the agents around it */}
        <div className="relative mx-auto aspect-[1/1.4] w-full max-w-[540px] sm:aspect-[1/1.08] [container-type:inline-size]" aria-label="Your AI team working on a request">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {AGENTS.map((a, i) => {
              const on = i === active;
              const done = allDone || i < active;
              return (
                <line
                  key={a.id}
                  x1={a.x}
                  y1={a.y}
                  x2={50}
                  y2={50}
                  stroke={on ? '#CBFF65' : done ? 'rgba(128,191,36,.55)' : 'rgba(247,248,244,.16)'}
                  strokeWidth={on ? 0.5 : 0.35}
                  strokeDasharray="1.2 1.6"
                  vectorEffect="non-scaling-stroke"
                  className="transition-[stroke] duration-500"
                />
              );
            })}
          </svg>

          {/* centre card */}
          <div className="absolute top-1/2 left-1/2 z-[2] w-[60%] sm:w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-[22px] border border-lime/25 bg-[#0D1B0F]/95 p-[clamp(12px,4cqw,20px)] shadow-[0_0_0_6px_rgba(203,255,101,0.05),0_30px_70px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-[clamp(12px,3.6cqw,18px)] font-semibold tracking-[-0.05em]">claraverse</span>
              <span className="rounded-chip bg-lime px-2.5 py-1 whitespace-nowrap text-[clamp(9px,2.3cqw,12px)] font-bold text-ink">AI team</span>
            </div>
            <div className="mt-[3cqw] flex justify-between text-[clamp(9px,2.4cqw,12px)] text-subtle">
              <span>You asked</span>
              <span className="tabular-nums">{allDone ? 'Done' : `Task ${active + 1} of ${AGENTS.length}`}</span>
            </div>
            <p className="mt-[1.6cqw] mb-0 rounded-[12px] bg-paper px-[3cqw] py-[2.2cqw] text-[clamp(11px,3cqw,15px)] font-medium text-ink">Get me 20% more sales this month.</p>
            <p className="mt-[2.6cqw] mb-0 flex min-h-[2.6em] items-start gap-2 text-[clamp(10px,2.7cqw,13.5px)] leading-snug text-[#E4EADF]" aria-live="polite">
              <span className={`mt-[0.45em] size-[7px] shrink-0 rounded-full ${allDone ? 'bg-lime' : 'bg-lime ag-dot'}`} />
              {allDone ? 'All five agents finished. Your weekly report is ready.' : `${current!.area}: ${current!.working}…`}
            </p>
            <div className="mt-[2.4cqw] flex items-center gap-3">
              <span className="h-[5px] flex-1 overflow-hidden rounded-full bg-paper/10">
                <span className="block h-full rounded-full bg-gradient-to-r from-leaf to-lime transition-[width] duration-700" style={{ width: `${progress}%` }} />
              </span>
              <span className="text-[clamp(10px,2.6cqw,13px)] font-semibold text-lime tabular-nums">{progress}%</span>
            </div>
          </div>

          {/* agents */}
          {AGENTS.map((a, i) => {
            const on = i === active;
            const done = allDone || i < active;
            return (
              <div key={a.id} className="absolute z-[3] flex w-[24%] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[1.2cqw]" style={{ left: `${a.x}%`, top: `${a.y}%` }}>
                <span className={`relative block aspect-square w-[64%] rounded-full p-[3px] transition-all duration-500 ${on ? 'scale-110 bg-lime shadow-[0_0_0_8px_rgba(203,255,101,0.12),0_0_40px_rgba(203,255,101,0.35)]' : done ? 'bg-leaf/70' : 'bg-paper/15'}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.photo} alt="" width={128} height={128} loading="lazy" className={`block h-full w-full rounded-full object-cover transition-[filter] duration-500 ${on || done ? '' : 'grayscale-[40%] brightness-90'}`} />
                  <span className={`absolute right-[4%] bottom-[4%] size-[18%] rounded-full border-2 border-ink ${on ? 'bg-lime' : done ? 'bg-leaf' : 'bg-sage'}`} />
                </span>
                <span className={`text-center text-[clamp(10px,2.8cqw,14px)] font-semibold leading-tight ${on ? 'text-lime' : 'text-paper'}`}>{a.role}</span>
                <span
                  className={`inline-flex items-center gap-1 rounded-chip border px-[1.8cqw] py-[0.7cqw] text-[clamp(8.5px,2.2cqw,11.5px)] font-semibold whitespace-nowrap transition-all duration-500 ${
                    on ? 'border-lime bg-lime text-ink' : done ? 'border-leaf/50 text-lime' : 'border-paper/15 text-subtle'
                  }`}
                >
                  {on ? <span className="ag-spin" /> : done ? <Check /> : <Clock />}
                  {on ? 'Working' : done ? a.done : 'Up next'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
