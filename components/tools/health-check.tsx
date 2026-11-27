'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowIcon } from '@/components/brand';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { LEVELS, SECTIONS, type Market } from '@/lib/health-checklist';
import { cn } from '@/lib/utils';

type Answer = 'yes' | 'no' | 'na';
const KEY = 'cv-health-check-v2';

function Ring({ value, size = 104, dark = true }: { value: number; size?: number; dark?: boolean }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={r} fill="none" stroke={dark ? 'rgba(255,255,255,.12)' : '#E6ECE0'} strokeWidth="10" />
        <circle cx="60" cy="60" r={r} fill="none" stroke={dark ? '#CBFF65' : '#80BF24'} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} className="transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]" />
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center">
        <b className="font-display leading-none tracking-[-0.05em]" style={{ fontSize: size * 0.28 }}>{value}</b>
        <span className={cn('text-[10px] tracking-[0.1em]', dark ? 'text-paper/55' : 'text-sage')}>/ 100</span>
      </span>
    </span>
  );
}

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}

const IMPACT = { 3: 'High impact', 2: 'Medium', 1: 'Nice to have' } as const;
const CHOICES: [Answer, string][] = [['yes', 'Yes'], ['no', 'Not yet'], ['na', 'N/A']];

/** A stepped, scored health check for a D2C business. One area per step; progress is kept in this browser. */
export function HealthCheck() {
  const [market, setMarket] = useState<Market>('IN');
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [step, setStep] = useState(-1); // -1 start, 0..n-1 areas, n results
  const [loaded, setLoaded] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s?.answers) setAnswers(s.answers);
      if (s?.market === 'US' || s?.market === 'IN') setMarket(s.market);
    } catch {
      /* start fresh */
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ answers, market }));
    } catch {
      /* storage unavailable */
    }
  }, [answers, market, loaded]);

  const sections = useMemo(() => SECTIONS.map((s) => ({ ...s, items: s.items.filter((i) => !i.market || i.market === market) })), [market]);
  const all = sections.flatMap((s) => s.items);
  const weight = (ids: typeof all, a?: Answer) => ids.filter((i) => answers[i.id] !== 'na' && (!a || answers[i.id] === a)).reduce((t, i) => t + i.impact, 0);
  const pctOf = (ids: typeof all) => {
    const t = weight(ids);
    return t ? Math.round((weight(ids, 'yes') / t) * 100) : 100;
  };
  const score = pctOf(all);
  const answered = all.filter((i) => answers[i.id]).length;
  const level = [...LEVELS].reverse().find((l) => score >= l.min) || LEVELS[0];
  const fixes = all.filter((i) => answers[i.id] === 'no' || !answers[i.id]).sort((a, b) => b.impact - a.impact).slice(0, 5);
  const n = sections.length;
  const started = answered > 0;
  const firstOpen = sections.findIndex((s) => s.items.some((i) => !answers[i.id]));

  const go = (s: number) => {
    setStep(s);
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  const answer = (id: string, a: Answer) => setAnswers((m) => ({ ...m, [id]: a }));

  const card = 'rounded-panel border border-line bg-surface';

  return (
    <div ref={top} className="mx-auto flex max-w-[880px] scroll-mt-28 flex-col gap-4">
      {/* Stage map */}
      {step >= 0 ? (
        <div className="flex items-center gap-3 rounded-card bg-ink px-4 py-3 text-paper sm:px-5">
          <ol className="m-0 flex flex-1 list-none items-center gap-1 overflow-x-auto p-0 [scrollbar-width:none]" aria-label="Progress">
            {sections.map((s, i) => {
              const done = s.items.every((x) => answers[x.id]);
              const cur = i === step;
              return (
                <li key={s.id} className="flex flex-1 items-center gap-1">
                  <button type="button" onClick={() => go(i)} aria-current={cur ? 'step' : undefined} aria-label={s.title} title={s.title} className={cn('flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all duration-300', cur ? 'scale-110 bg-lime text-ink' : done ? 'bg-leaf text-ink' : 'bg-white/10 text-paper/60 hover:bg-white/20')}>
                    {done && !cur ? (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                    ) : (
                      <Icon d={s.icon} className="size-[15px]" />
                    )}
                  </button>
                  {i < n - 1 ? <span className={cn('h-0.5 min-w-2 flex-1 rounded-full', done ? 'bg-leaf' : 'bg-white/10')} /> : null}
                </li>
              );
            })}
          </ol>
          <span className="flex shrink-0 items-center gap-2 border-l border-white/10 pl-3">
            <b className="font-display text-[20px] leading-none tracking-[-0.05em] text-lime">{score}</b>
            <span className="hidden text-[11px] leading-tight text-paper/55 sm:block">health<br />score</span>
          </span>
        </div>
      ) : null}

      {/* Start */}
      {step === -1 ? (
        <div className={cn(card, 'grid overflow-hidden md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]')}>
          <div className="flex flex-col gap-6 p-[clamp(22px,4vw,40px)]">
            <div className="flex flex-col gap-2">
              <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-forest">{n} AREAS · ABOUT 5 MINUTES</span>
              <p className="m-0 font-display text-[clamp(22px,2.6vw,30px)] leading-[1.1] font-semibold tracking-[-0.05em]">How healthy is your e-commerce business?</p>
              <p className="m-0 text-[15px] leading-relaxed text-muted">Answer yes or not yet for each area. You get a score, a level and the fixes that will move it most.</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold text-muted">I sell mainly to</span>
              <div className="flex gap-2" role="group" aria-label="Target market">
                {([['IN', 'India', '₹'], ['US', 'United States', '$']] as const).map(([k, l, sym]) => (
                  <button key={k} type="button" aria-pressed={market === k} onClick={() => setMarket(k)} className={cn('flex flex-1 cursor-pointer items-center gap-3 rounded-[16px] border px-4 py-3 text-left transition-colors', market === k ? 'border-ink bg-lime' : 'border-line bg-paper hover:border-ink')}>
                    <span className={cn('flex size-8 items-center justify-center rounded-full font-display text-[15px] font-semibold', market === k ? 'bg-ink text-lime' : 'bg-mint text-forest')}>{sym}</span>
                    <span className="text-[14.5px] font-semibold">{l}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => go(started && firstOpen >= 0 ? firstOpen : started ? n : 0)} className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-chip bg-ink px-6 text-[15px] font-semibold text-paper">
                {started ? (firstOpen >= 0 ? 'Continue where you left off' : 'See your results') : 'Start the check'} <ArrowIcon className="text-lime" />
              </button>
              {started ? (
                <button type="button" onClick={() => setAnswers({})} className="cursor-pointer text-[13px] font-semibold text-sage hover:text-ink">
                  Start over
                </button>
              ) : null}
            </div>
          </div>
          <ol className="m-0 grid list-none grid-cols-2 gap-px bg-line p-0 md:border-l md:border-line">
            {sections.map((s, i) => (
              <li key={s.id} className="flex flex-col gap-2 bg-paper p-4">
                <span className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-[11px] bg-mint text-forest"><Icon d={s.icon} /></span>
                  <span className="text-[11px] font-bold text-sage">{String(i + 1).padStart(2, '0')}</span>
                </span>
                <span className="text-[13.5px] leading-tight font-semibold">{s.title}</span>
                <span className="text-[11.5px] text-sage">{s.items.length} checks</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {/* One area per step */}
      {step >= 0 && step < n
        ? (() => {
            const s = sections[step];
            const left = s.items.filter((i) => !answers[i.id]).length;
            const pts = weight(s.items, 'yes');
            return (
              <div key={s.id} className={cn(card, 'animate-in overflow-hidden fade-in slide-in-from-bottom-2 duration-300')}>
                <header className="flex items-center gap-3.5 border-b border-line px-[clamp(18px,3vw,32px)] py-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-lime text-ink"><Icon d={s.icon} /></span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[11px] font-bold tracking-[0.12em] text-sage">AREA {step + 1} OF {n}</span>
                    <h2 className="m-0 font-display text-[clamp(20px,2.2vw,26px)] leading-tight font-semibold tracking-[-0.045em]">{s.title}</h2>
                    <span className="text-[13px] text-muted">{s.blurb}</span>
                  </div>
                  <span className="hidden shrink-0 rounded-chip bg-paper px-3 py-1.5 text-[12px] font-bold sm:block">+{pts} pts</span>
                </header>
                <ol className="m-0 flex list-none flex-col p-0">
                  {s.items.map((i, k) => {
                    const a = answers[i.id];
                    return (
                      <li key={i.id} className={cn('flex flex-col gap-3 border-b border-[#EEF1EA] px-[clamp(18px,3vw,32px)] py-4 transition-colors sm:flex-row sm:items-center sm:gap-6', a === 'yes' && 'bg-[#F6FBEC]')}>
                        <div className="flex min-w-0 flex-1 gap-3">
                          <span className="mt-0.5 text-[12px] font-bold text-sage">{k + 1}</span>
                          <div className="flex min-w-0 flex-col gap-1">
                            <span className="text-[14.5px] leading-snug font-semibold">{i.title}</span>
                            <span className="text-[12.5px] leading-snug text-muted">{i.why}</span>
                            <span className="mt-0.5 flex gap-1.5">
                              <span className={cn('rounded-chip px-2 py-0.5 text-[10.5px] font-bold', i.impact === 3 ? 'bg-ink text-lime' : i.impact === 2 ? 'bg-mint text-forest' : 'bg-paper text-sage')}>{IMPACT[i.impact]}</span>
                              {i.market ? <span className="rounded-chip border border-line px-2 py-0.5 text-[10.5px] font-semibold text-sage">{i.market === 'IN' ? 'India' : 'US'}</span> : null}
                            </span>
                          </div>
                        </div>
                        <div className="flex shrink-0 gap-1.5 pl-6 sm:pl-0" role="group" aria-label={i.title}>
                          {CHOICES.map(([v, l]) => (
                            <button key={v} type="button" aria-pressed={a === v} onClick={() => answer(i.id, v)} className={cn('h-9 cursor-pointer rounded-chip border px-3.5 text-[13px] font-semibold transition-all duration-200', a === v ? (v === 'yes' ? 'border-ink bg-lime text-ink' : v === 'no' ? 'border-ink bg-ink text-paper' : 'border-line-strong bg-paper text-muted') : 'border-line bg-surface text-ink hover:border-ink')}>
                              {l}
                            </button>
                          ))}
                        </div>
                      </li>
                    );
                  })}
                </ol>
                <footer className="flex flex-wrap items-center justify-between gap-3 px-[clamp(18px,3vw,32px)] py-4">
                  <button type="button" onClick={() => go(step - 1)} className="cursor-pointer text-[13.5px] font-semibold text-forest hover:text-ink">
                    ← {step === 0 ? 'Start' : 'Back'}
                  </button>
                  <span className="flex items-center gap-3">
                    <span className="text-[12.5px] text-sage">{left ? `${left} left in this area` : 'Area complete'}</span>
                    <button type="button" disabled={left > 0} onClick={() => go(step + 1)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-chip bg-ink px-5 text-[14px] font-semibold text-paper transition-opacity disabled:cursor-not-allowed disabled:opacity-35">
                      {step === n - 1 ? 'See my results' : 'Next area'} <ArrowIcon size={15} className="text-lime" />
                    </button>
                  </span>
                </footer>
              </div>
            );
          })()
        : null}

      {/* Results */}
      {step === n ? (
        <div className="flex animate-in flex-col gap-4 fade-in slide-in-from-bottom-2 duration-300">
          <div className="grid gap-6 rounded-panel bg-ink p-[clamp(22px,4vw,40px)] text-paper md:grid-cols-[auto_minmax(0,1fr)] md:items-center">
            <Ring value={score} size={132} />
            <div className="flex flex-col gap-2">
              <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-lime">YOUR LEVEL</span>
              <p className="m-0 font-display text-[clamp(28px,3.4vw,40px)] leading-none font-semibold tracking-[-0.055em]">{level.name}</p>
              <p className="m-0 max-w-[460px] text-[14px] leading-relaxed text-[#C9D6BE]">{level.line}</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className={cn(card, 'flex flex-col gap-3 p-5')}>
              <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-forest">BY AREA</span>
              {sections.map((s, i) => {
                const p = pctOf(s.items);
                return (
                  <button key={s.id} type="button" onClick={() => go(i)} className="flex cursor-pointer flex-col gap-1.5 text-left">
                    <span className="flex items-center justify-between text-[13px] font-semibold">
                      {s.title}
                      <span className={cn('text-[12px]', p >= 85 ? 'text-forest' : p >= 50 ? 'text-ink' : 'text-[#B5462E]')}>{p}%</span>
                    </span>
                    <span className="h-1.5 rounded-full bg-[#E6ECE0]">
                      <span className={cn('block h-full rounded-full', p >= 85 ? 'bg-leaf' : p >= 50 ? 'bg-[#9DB58A]' : 'bg-[#E58A6E]')} style={{ width: `${p}%` }} />
                    </span>
                  </button>
                );
              })}
            </div>
            <div className={cn(card, 'flex flex-col gap-3 p-5')}>
              <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-forest">YOUR TOP FIXES</span>
              {fixes.length ? (
                <ol className="m-0 flex list-none flex-col gap-3 p-0">
                  {fixes.map((f, i) => (
                    <li key={f.id} className="flex gap-3 text-[13.5px] leading-snug">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-lime">{i + 1}</span>
                      <span>
                        {f.title}
                        <span className="mt-0.5 block text-[11.5px] text-sage">{sections.find((s) => s.items.includes(f))?.title} · {IMPACT[f.impact]}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="m-0 text-[14px] text-muted">Nothing open. Run the check again next quarter.</p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-card bg-mint px-5 py-5 sm:px-7">
            <div className="flex flex-col gap-1">
              <p className="m-0 font-display text-[clamp(18px,2vw,22px)] leading-tight font-semibold tracking-[-0.045em]">Want help closing the gaps?</p>
              <p className="m-0 text-[14px] text-muted">Send us your score and we’ll come back with a plan for the fixes that matter most.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => go(-1)} className="cursor-pointer text-[13.5px] font-semibold text-forest hover:text-ink">
                Review answers
              </button>
              <StartProjectButton source={`health-check-${market}-${score}`} className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[14px] font-semibold text-paper">
                Get a plan <ArrowIcon className="text-lime" />
              </StartProjectButton>
            </div>
          </div>
        </div>
      ) : null}

      <p className="m-0 px-1 text-[12px] leading-relaxed text-sage">Answers stay in this browser only. General guidance for D2C brands, not legal, tax or financial advice.</p>
    </div>
  );
}
