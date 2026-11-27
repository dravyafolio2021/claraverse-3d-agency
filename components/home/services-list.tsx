'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowIcon } from '@/components/brand';

const SERVICES = [
  { n: '01', name: '3D Shopify stores', line: 'Interactive 3D, AR and a store design built to sell.', time: '6–8 weeks', href: '/services/3d-shopify-stores' },
  { n: '02', name: 'AI agents for your store', line: 'Agents run listings, support, stock and reports. You approve.', time: '2 weeks', href: '/services/ai-agents' },
  { n: '03', name: 'Growth & conversion', line: 'Fix the leaks, test what works, run ads that pay back.', time: '30 days', href: '/services/conversion-optimisation' },
  { n: '04', name: 'Shopify development', line: 'Plus builds, migrations with SEO intact, every system connected.', time: 'Scoped in a week', href: '/services/shopify-plus' },
];

/** One visual per service, shown in the preview panel. */
const VISUALS = [
  <div key="3d" className="flex h-full w-full flex-col items-center justify-center gap-8" style={{ background: 'radial-gradient(circle at 50% 42%, #1E3A16, #071009 75%)' }}>
    <div className="sx-cube" aria-hidden="true">
      <i className="f1"><b>claraverse</b></i><i className="f2" /><i className="f3"><b>3D</b></i><i className="f4" /><i className="f5" /><i className="f6" />
    </div>
    <span className="text-[13px] font-semibold text-lime">Spin · zoom · view in your room</span>
  </div>,
  <div key="ai" className="flex h-full w-full flex-col justify-center gap-2.5 bg-lime p-7">
    {[
      ['AI COO', 'Reorder of 400 units drafted. Approve?'],
      ['AI CMO', 'Paused Delhi ads. Saved ₹6,200.'],
      ['AI CXO', '41 chats answered in 8 s.'],
    ].map(([r, t], i) => (
      <span key={r} className="rounded-[14px] bg-white/85 px-4 py-3 text-[14px] leading-snug text-ink" style={{ opacity: 1 - i * 0.2 }}>
        <b className="mb-0.5 block text-[10px] tracking-[0.14em] text-forest">{r}</b>
        {t}
      </span>
    ))}
  </div>,
  <div key="cro" className="relative flex h-full w-full items-end gap-2.5 border border-line bg-surface p-7">
    <span className="absolute top-6 left-7 font-display text-[34px] font-semibold tracking-[-0.05em] text-ink">2.2x</span>
    <span className="absolute top-[70px] left-7 text-[13px] text-muted">conversion rate, example store</span>
    {[34, 46, 58, 74, 92].map((h, i) => (
      <span key={h} className="flex-1 rounded-t-[10px] rounded-b-[4px]" style={{ height: `${h * 0.7}%`, background: i === 4 ? '#CBFF65' : i === 3 ? '#80BF24' : '#DCE6D1', border: i === 4 ? '1.5px solid #071009' : undefined }} />
    ))}
  </div>,
  <div key="dev" className="flex h-full w-full flex-col justify-center gap-2.5 bg-mint p-7">
    {['Shopify Plus', 'ERP · inventory', 'CRM · email', '3PL · couriers'].map((l, i) => (
      <span key={l} className={`rounded-[12px] border px-4 py-3 text-[14px] font-semibold ${i === 0 ? 'border-ink bg-ink text-lime' : 'border-[#D3E0C4] bg-surface text-forest'}`}>
        {l}
      </span>
    ))}
  </div>,
];

/** Four headline services as clean rows, with one preview panel that follows the row you hover or scroll to. */
export function ServicesList() {
  const [active, setActive] = useState(0);
  const hovering = useRef(false);
  const rows = useRef<(HTMLAnchorElement | null)[]>([]);

  // While not hovering, the preview follows the row nearest the middle of the screen.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (hovering.current) return;
      const mid = window.innerHeight * 0.5;
      let best = 0, dist = Infinity;
      rows.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      setActive(best);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('scroll', on, { passive: true });
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="services" className="gutter mx-auto max-w-page pt-[clamp(64px,9vw,112px)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">WHAT WE DO</p>
          <h2 className="m-0 font-display text-[clamp(28px,3.6vw,46px)] leading-[1.05] font-semibold tracking-[-0.055em]">
            Our services. <br className="hidden md:block" />
            <span className="text-sage">Everything your store needs to grow.</span>
          </h2>
        </div>
        <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-muted">3D stores, AI agents, growth and Shopify development, under one team.</p>
      </div>

      <div className="mt-[clamp(28px,4vw,44px)] grid items-start gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
        <ol className="m-0 list-none border-t border-line p-0" onPointerLeave={() => (hovering.current = false)}>
          {SERVICES.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.n} className="border-b border-line">
                <Link
                  ref={(el) => {
                    rows.current[i] = el;
                  }}
                  href={s.href}
                  onPointerEnter={() => {
                    hovering.current = true;
                    setActive(i);
                  }}
                  onFocus={() => setActive(i)}
                  className="group grid grid-cols-[36px_minmax(0,1fr)_44px] items-center gap-x-4 gap-y-1 py-6 text-ink no-underline sm:grid-cols-[44px_minmax(0,1fr)_auto_44px]"
                >
                  <span className={`col-start-1 row-start-1 font-display text-[13px] font-semibold transition-colors duration-300 ${on ? 'text-forest' : 'text-sage'}`}>{s.n}</span>
                  <span className="col-start-2 row-start-1 flex min-w-0 flex-col gap-1.5">
                    <span className={`font-display text-[clamp(22px,2.4vw,30px)] leading-[1.1] font-semibold tracking-[-0.05em] transition-[color,transform] duration-300 ${on ? 'translate-x-1.5 text-ink' : 'text-ink/55'}`}>{s.name}</span>
                    <span className="text-[14.5px] leading-normal text-muted">{s.line}</span>
                  </span>
                  <span className="col-start-2 row-start-2 text-[13px] font-semibold text-forest sm:col-start-3 sm:row-start-1 sm:text-right">{s.time}</span>
                  <span className={`col-start-3 row-span-2 row-start-1 flex size-11 items-center justify-center rounded-full transition-all duration-300 sm:col-start-4 sm:row-span-1 ${on ? 'bg-lime text-ink' : 'bg-ink text-lime'}`}>
                    <ArrowIcon />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>

        <div className="sticky top-28 hidden aspect-[5/4] overflow-hidden rounded-panel shadow-[0_30px_70px_rgba(7,16,9,0.14)] lg:block" aria-hidden="true">
          {VISUALS.map((v, i) => (
            <div
              key={i}
              className="absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
              style={{ opacity: i === active ? 1 : 0, transform: i === active ? 'none' : 'scale(1.04)' }}
            >
              {v}
            </div>
          ))}
          <span className="absolute bottom-5 left-6 rounded-chip bg-surface/90 px-3 py-1.5 text-[12px] font-semibold text-ink">{SERVICES[active].name}</span>
        </div>
      </div>
    </section>
  );
}
