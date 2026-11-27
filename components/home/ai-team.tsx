'use client';

import Link from 'next/link';
import { ArrowIcon } from '@/components/brand';
import { useTick } from './use-tick';

const ROLES = [
  { id: 'cfo', role: 'AI CFO' },
  { id: 'cmo', role: 'AI CMO' },
  { id: 'coo', role: 'AI COO' },
  { id: 'cto', role: 'AI CTO' },
  { id: 'cxo', role: 'AI CXO' },
] as const;

const EVENTS: [string, string, string][] = [
  ['cmo', 'Paused the Delhi ad set. Cost per order was 40% over target.', 'Saved ₹6,200 today'],
  ['coo', 'Glow Serum runs out in 6 days. Drafted a reorder of 400 units.', 'Waiting for your OK'],
  ['cto', 'Traffic spike from an Instagram reel. Scaled the store and cached pages.', 'Page load held at 1.6 s'],
  ['cfo', 'COD returns are eating 9% of margin in Tier-3 pin codes.', 'Suggested a prepaid discount'],
  ['cxo', 'Answered 41 “where is my order” chats on WhatsApp.', 'Median reply: 8 s'],
  ['cmo', 'Moved ₹15,000 from Meta to Google Shopping, where ROAS is 4.2x.', '+₹38,000 forecast revenue'],
  ['cfo', 'Revenue is 18% ahead of last Friday. Margin steady at 61%.', 'Daily brief sent to you'],
  ['coo', 'Delhivery delays in Pune. Switched new Pune orders to Blue Dart.', 'On-time rate back to 97%'],
  ['cxo', 'Three reviews mention a loose cap. Flagged it to your supplier.', 'Quality ticket opened'],
  ['cto', 'Checkout script slowed mobile by 0.4 s. Rolled it back.', 'Conversion protected'],
];

const WHEN = ['now', '4 min ago', '12 min ago'];
const at = (i: number) => EVENTS[((i % EVENTS.length) + EVENTS.length) % EVENTS.length];

/** Agentic commerce band: role chips and a live-feeling notification feed from the AI team. */
export function AiTeam() {
  const t = useTick(2600);
  const current = at(t)[0];

  return (
    <section id="agents" className="mx-auto max-w-page px-4 pt-[clamp(64px,9vw,112px)]">
      <div className="rv ag4 rounded-panel p-[clamp(24px,4vw,44px)] text-paper" style={{ background: 'radial-gradient(120% 90% at 85% 10%, #17301A 0%, #0A160C 55%, #071009 100%)' }}>
        <div className="flex min-w-0 flex-col gap-4">
          <p className="m-0 flex items-center gap-2.5 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">
            <span className="ag-live" />
            AGENTIC COMMERCE
          </p>
          <h2 className="m-0 font-display text-[clamp(26px,3.6vw,40px)] leading-[1.05] font-semibold tracking-[-0.055em] text-balance">
            Your AI team runs the store. <span className="text-sage">You just say yes.</span>
          </h2>
          <p className="m-0 max-w-[440px] text-[15px] leading-relaxed text-subtle">
            Finance, marketing, stock, tech and support agents watch your business all day, fix what they can, and send you only the decisions that need you.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ROLES.map((r) => {
              const on = r.id === current;
              return (
                <span
                  key={r.id}
                  className={`inline-flex items-center gap-1.5 rounded-chip border px-[11px] py-[7px] text-[12px] font-semibold transition-all duration-300 ${on ? 'border-lime bg-lime text-ink' : 'border-paper/20 text-[#C9D4C3]'}`}
                >
                  <span className={`size-1.5 rounded-full ${on ? 'bg-ink' : 'bg-leaf'}`} />
                  {r.role}
                </span>
              );
            })}
          </div>
          <Link href="#start" className="mt-1 inline-flex items-center gap-2.5 self-start rounded-chip bg-lime px-[22px] py-3.5 text-[15px] font-bold text-ink no-underline">
            Get an AI team on my store <ArrowIcon size={16} />
          </Link>
        </div>

        <div className="ag4-phone" aria-label="Sample notifications from your AI team">
          <div className="flex items-center justify-between px-1.5 pt-1 pb-2.5 text-[12px] text-sage">
            <b className="font-semibold text-paper">Today</b>
            <span>{128 + t} things handled</span>
          </div>
          <ol className="m-0 flex list-none flex-col gap-2 p-0" aria-live="off">
            {[0, 1, 2].map((k) => {
              const [id, text, impact] = at(t - k);
              const role = id.toUpperCase();
              return (
                <li
                  key={`${t - k}`}
                  className="grid grid-cols-[34px_minmax(0,1fr)] gap-2.5 rounded-[16px] p-3 transition-[background,opacity] duration-400"
                  style={{ background: k === 0 ? 'rgba(203,255,101,0.12)' : 'rgba(247,248,244,0.04)', opacity: 1 - k * 0.22 }}
                >
                  <span className={`flex size-[34px] items-center justify-center rounded-[10px] font-display text-[10px] font-bold text-ink ${k === 0 ? 'bg-lime' : 'bg-leaf'}`}>{role}</span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="flex justify-between gap-2 text-[11px] text-sage">
                      <b className="font-semibold text-paper">AI {role}</b>
                      <span>{WHEN[k]}</span>
                    </span>
                    <span className="text-[13.5px] leading-[1.4] text-[#E4EADF]">{text}</span>
                    <span className="text-[12px] font-semibold text-lime">{impact}</span>
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="mx-1.5 mt-1.5 mb-0 text-[11px] text-[#6E7B69]">Sample notifications from a demo store.</p>
        </div>
      </div>
    </section>
  );
}
