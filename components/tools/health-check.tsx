'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowIcon } from '@/components/brand';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { LEVELS, SECTIONS, type Item, type Market } from '@/lib/health-checklist';
import { cn } from '@/lib/utils';

type State = 'done' | 'na';
const KEY = 'cv-health-check-v1';

function Ring({ value }: { value: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="size-[104px] shrink-0 -rotate-90" aria-hidden="true">
      <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="10" />
      <circle cx="60" cy="60" r={r} fill="none" stroke="#CBFF65" strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} className="transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]" />
    </svg>
  );
}

const impactLabel = { 3: 'High impact', 2: 'Medium', 1: 'Nice to have' } as const;

/** An interactive business health checklist with a weighted score, levels and top fixes. Progress is kept in this browser. */
export function HealthCheck() {
  const [market, setMarket] = useState<Market>('IN');
  const [marks, setMarks] = useState<Record<string, State>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved?.marks) setMarks(saved.marks);
      if (saved?.market === 'US' || saved?.market === 'IN') setMarket(saved.market);
    } catch {
      /* start fresh */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ marks, market }));
    } catch {
      /* storage unavailable */
    }
  }, [marks, market, loaded]);

  const sections = useMemo(() => SECTIONS.map((s) => ({ ...s, items: s.items.filter((i) => !i.market || i.market === market) })), [market]);
  const all = sections.flatMap((s) => s.items);
  const counted = all.filter((i) => marks[i.id] !== 'na');
  const total = counted.reduce((a, i) => a + i.impact, 0);
  const got = counted.filter((i) => marks[i.id] === 'done').reduce((a, i) => a + i.impact, 0);
  const score = total ? Math.round((got / total) * 100) : 0;
  const level = [...LEVELS].reverse().find((l) => score >= l.min) || LEVELS[0];
  const next = LEVELS.find((l) => l.min > score);
  const doneCount = all.filter((i) => marks[i.id] === 'done').length;
  const fixes = all.filter((i) => !marks[i.id]).sort((a, b) => b.impact - a.impact).slice(0, 3);

  const toggle = (id: string, v: State) => setMarks((m) => {
    const n = { ...m };
    if (n[id] === v) delete n[id];
    else n[id] = v;
    return n;
  });
  const sectionOf = (i: Item) => sections.find((s) => s.items.includes(i))!;

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-7">
      {/* Scoreboard */}
      <aside className="flex flex-col gap-4 lg:sticky lg:top-28">
        <div className="flex flex-col gap-5 rounded-card bg-ink p-5 text-paper" aria-live="polite">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Ring value={score} />
              <span className="absolute inset-0 flex flex-col items-center justify-center">
                <b className="font-display text-[28px] leading-none tracking-[-0.05em]">{score}</b>
                <span className="text-[10px] tracking-[0.1em] text-paper/55">/ 100</span>
              </span>
            </div>
            <div className="flex min-w-0 flex-col gap-1">
              <span className="font-display text-[10.5px] font-semibold tracking-[0.16em] text-lime">YOUR LEVEL</span>
              <b className="font-display text-[22px] leading-tight tracking-[-0.045em]">{level.name}</b>
              <span className="text-[12px] text-paper/60">{doneCount} of {all.length} checks done</span>
            </div>
          </div>
          <p className="m-0 text-[13px] leading-snug text-[#C9D6BE]">{next ? `${level.line} ${next.min - score} points to ${next.name}.` : level.line}</p>
          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="text-[12px] text-paper/60">Selling mainly to</span>
            <div className="flex rounded-chip bg-white/10 p-[3px]" role="group" aria-label="Target market">
              {([['IN', 'India'], ['US', 'United States']] as const).map(([k, l]) => (
                <button key={k} type="button" aria-pressed={market === k} onClick={() => setMarket(k)} className={cn('h-8 cursor-pointer rounded-chip px-3 text-[12.5px] font-semibold transition-colors', market === k ? 'bg-lime text-ink' : 'text-paper/75 hover:text-paper')}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>

        {fixes.length ? (
          <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-5">
            <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-forest">YOUR TOP FIXES</span>
            <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
              {fixes.map((f, i) => (
                <li key={f.id}>
                  <a href={`#${f.id}`} className="flex gap-3 text-[13.5px] leading-snug text-ink no-underline hover:text-forest">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-mint text-[10px] font-bold text-forest">{i + 1}</span>
                    <span>
                      {f.title}
                      <span className="mt-0.5 block text-[11.5px] text-sage">{sectionOf(f).title}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        <nav aria-label="Sections" className="hidden flex-col gap-1 rounded-card border border-line bg-surface p-3 lg:flex">
          {sections.map((s) => {
            const items = s.items.filter((i) => marks[i.id] !== 'na');
            const d = items.filter((i) => marks[i.id] === 'done').length;
            const p = items.length ? d / items.length : 1;
            return (
              <a key={s.id} href={`#sec-${s.id}`} className="flex flex-col gap-1.5 rounded-[12px] px-2.5 py-2 text-ink no-underline hover:bg-paper">
                <span className="flex items-center justify-between text-[13px] font-semibold">
                  {s.title}
                  <span className={cn('text-[11.5px]', p === 1 ? 'font-bold text-forest' : 'font-medium text-sage')}>{p === 1 ? '✓' : `${d}/${items.length}`}</span>
                </span>
                <span className="h-1 rounded-full bg-[#E6ECE0]">
                  <span className="block h-full rounded-full bg-leaf transition-[width] duration-500" style={{ width: `${p * 100}%` }} />
                </span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center justify-between gap-3 px-1 text-[12px] text-sage">
          <span>Saved in this browser only.</span>
          {Object.keys(marks).length ? (
            <button type="button" onClick={() => setMarks({})} className="cursor-pointer font-semibold text-forest hover:text-ink">
              Reset
            </button>
          ) : null}
        </div>
      </aside>

      {/* Checklist */}
      <div className="flex min-w-0 flex-col gap-4">
        {sections.map((s, si) => {
          const items = s.items.filter((i) => marks[i.id] !== 'na');
          const d = items.filter((i) => marks[i.id] === 'done').length;
          const complete = items.length > 0 && d === items.length;
          return (
            <section key={s.id} id={`sec-${s.id}`} className={cn('scroll-mt-28 overflow-hidden rounded-card border bg-surface transition-colors', complete ? 'border-leaf' : 'border-line')}>
              <header className={cn('flex items-center gap-3 border-b px-5 py-4 transition-colors', complete ? 'border-leaf bg-[#F3FADF]' : 'border-line')}>
                <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-[12px]', complete ? 'bg-lime text-ink' : 'bg-mint text-forest')}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={s.icon} /></svg>
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-sage">{String(si + 1).padStart(2, '0')}</span>
                    <h2 className="m-0 font-display text-[18px] leading-tight font-semibold tracking-[-0.04em]">{s.title}</h2>
                  </span>
                  <span className="text-[12.5px] text-muted">{s.blurb}</span>
                </div>
                <span className={cn('shrink-0 rounded-chip px-2.5 py-1 text-[11px] font-bold', complete ? 'bg-ink text-lime' : 'bg-paper text-muted')}>{complete ? 'Complete' : `${d}/${items.length}`}</span>
              </header>
              <ul className="m-0 list-none p-0">
                {s.items.map((i) => {
                  const st = marks[i.id];
                  return (
                    <li key={i.id} id={i.id} className={cn('flex scroll-mt-28 items-start gap-3.5 border-b border-[#EEF1EA] px-5 py-4 last:border-0 transition-opacity', st === 'na' && 'opacity-45')}>
                      <button type="button" role="checkbox" aria-checked={st === 'done'} aria-label={`Done: ${i.title}`} onClick={() => toggle(i.id, 'done')} className={cn('mt-0.5 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border-[1.5px] transition-all duration-200', st === 'done' ? 'scale-105 border-ink bg-lime' : 'border-line-strong bg-paper hover:border-ink')}>
                        {st === 'done' ? (
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#071009" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                        ) : null}
                      </button>
                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className={cn('text-[14.5px] leading-snug font-semibold', st === 'done' && 'text-muted line-through decoration-leaf decoration-2')}>{i.title}</span>
                        <span className="text-[13px] leading-snug text-muted">{i.why}</span>
                        <span className="mt-1 flex flex-wrap items-center gap-2">
                          <span className={cn('rounded-chip px-2 py-0.5 text-[10.5px] font-bold', i.impact === 3 ? 'bg-ink text-lime' : i.impact === 2 ? 'bg-mint text-forest' : 'bg-paper text-sage')}>{impactLabel[i.impact]}</span>
                          {i.market ? <span className="rounded-chip border border-line px-2 py-0.5 text-[10.5px] font-semibold text-sage">{i.market === 'IN' ? 'India' : 'US'}</span> : null}
                          <button type="button" onClick={() => toggle(i.id, 'na')} className="cursor-pointer text-[11.5px] font-semibold text-sage hover:text-ink">
                            {st === 'na' ? 'Count it again' : 'Not relevant'}
                          </button>
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}

        <div className="flex flex-wrap items-center justify-between gap-5 rounded-card bg-mint px-5 py-5 sm:px-7">
          <div className="flex flex-col gap-1">
            <p className="m-0 font-display text-[clamp(18px,2vw,22px)] leading-tight font-semibold tracking-[-0.045em]">Want help with the open items?</p>
            <p className="m-0 text-[14px] text-muted">Share your score and we’ll send back a plan for the gaps that matter most.</p>
          </div>
          <StartProjectButton source={`health-check-${score}`} className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[14px] font-semibold text-paper">
            Get a plan <ArrowIcon className="text-lime" />
          </StartProjectButton>
        </div>
        <p className="m-0 text-[12px] leading-relaxed text-sage">General guidance for D2C brands, not legal, tax or financial advice. Check requirements for your business with a qualified adviser.</p>
      </div>
    </div>
  );
}
