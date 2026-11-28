'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { Eyebrow } from '@/components/about/about-experience';
import { ArrowIcon } from '@/components/brand';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { coraBrowser } from '@/lib/cora-browser';
import { cn } from '@/lib/utils';

/** Shared closing sections for industry pages: packages, questions and the free audit. Each page passes its own content. */

export type Pkg = { k: string; name: string; line: string; inc: string[]; time: string; cta: string; href: string; icon: string };

export const Check = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function Packages({ industry, label, n, note, items }: { industry: string; label: string; n: string; note: string; items: Pkg[] }) {
  return (
    <section aria-label={`Packages for ${label} brands`} className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-col gap-4">
          <Eyebrow>{n} · PACKAGES FOR {label.toUpperCase()} BRANDS</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.4vw,46px)] leading-[1.03] font-semibold tracking-[-0.055em]">
            Start with what you need. <span className="text-sage">Add the rest later.</span>
          </h2>
        </div>
        <p className="m-0 max-w-[360px] text-[15px] leading-relaxed text-muted">{note}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => {
          const dark = i === 0;
          return (
            <article key={p.k} className={cn('flex flex-col gap-5 rounded-card p-6', dark ? 'bg-ink text-paper' : 'border border-line bg-surface')}>
              <div className="flex items-start justify-between gap-3">
                <span className={cn('flex size-11 items-center justify-center rounded-[13px]', dark ? 'bg-lime text-ink' : 'bg-mint text-forest')}>
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p.icon} /></svg>
                </span>
                <span className={cn('rounded-chip px-2.5 py-1 text-[11px] font-bold', dark ? 'bg-white/10 text-paper/80' : 'bg-paper text-muted')}>{p.time}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="m-0 font-display text-[21px] leading-tight font-semibold tracking-[-0.045em]">{p.name}</h3>
                <p className={cn('m-0 text-[14px] leading-relaxed', dark ? 'text-subtle' : 'text-muted')}>{p.line}</p>
              </div>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {p.inc.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-[13.5px]">
                    <span className={cn('mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full', dark ? 'bg-lime text-ink' : 'bg-mint text-forest')}><Check /></span>
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                <StartProjectButton source={`industry-${industry}-${p.k}`} className={cn('inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-chip border-0 px-5 text-[13.5px] font-semibold', dark ? 'bg-lime text-ink' : 'bg-ink text-paper')}>
                  {p.cta} <ArrowIcon size={14} className={dark ? '' : 'text-lime'} />
                </StartProjectButton>
                <Link href={p.href} className={cn('text-[13px] font-semibold no-underline', dark ? 'text-paper/70 hover:text-lime' : 'text-forest hover:text-ink')}>
                  Details
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function Questions({ industry, n, title, items }: { industry: string; n: string; title: [string, string]; items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const cur = items[open];
  return (
    <section aria-label="Questions" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <Eyebrow>{n} · QUESTIONS</Eyebrow>
            <h2 className="m-0 font-display text-[clamp(26px,3.2vw,42px)] leading-[1.04] font-semibold tracking-[-0.055em]">{title[0]} <span className="text-sage">{title[1]}</span></h2>
          </div>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {items.map((f, i) => {
              const on = open === i;
              return (
                <li key={f.q} className={cn('rounded-[18px] border transition-colors duration-300', on ? 'border-ink bg-surface' : 'border-line bg-surface/60 hover:border-ink/40')}>
                  <button type="button" aria-expanded={on} onClick={() => setOpen(i)} className="flex w-full cursor-pointer items-center gap-3.5 border-0 bg-transparent px-4 py-3.5 text-left text-ink">
                    <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors', on ? 'bg-lime text-ink' : 'bg-mint text-forest')}>{String(i + 1).padStart(2, '0')}</span>
                    <b className="flex-1 text-[15px] leading-snug">{f.q}</b>
                    <span className={cn('shrink-0 transition-transform duration-300 lg:hidden', on ? 'rotate-90' : '')}><ArrowIcon size={14} /></span>
                  </button>
                  <div className="grid transition-[grid-template-rows] duration-300 lg:hidden" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                    <p className="m-0 overflow-hidden px-4 text-[14.5px] leading-relaxed text-muted"><span className="block pb-4 pl-[42px]">{f.a}</span></p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="sticky top-28 hidden flex-col gap-4 rounded-panel bg-ink p-7 text-paper lg:flex" aria-live="polite">
          <span className="flex items-center gap-2 text-[12px] font-semibold text-subtle">
            <span className="size-2 rounded-full bg-lime" /> Ask the counter
          </span>
          <div key={open} className="bx-chat flex flex-col gap-3">
            <span className="max-w-[85%] self-end rounded-[18px] rounded-br-[6px] bg-white/10 px-4 py-3 text-[15px] font-semibold">{cur.q}</span>
            <span className="flex max-w-[92%] items-end gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lime font-display text-[14px] font-bold text-ink">c</span>
              <span className="rounded-[18px] rounded-bl-[6px] bg-surface px-4 py-3 text-[15px] leading-relaxed text-ink">{cur.a}</span>
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
            <span className="text-[14px] text-subtle">Something else on your mind?</span>
            <StartProjectButton source={`industry-${industry}-faq`} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-chip border-0 bg-lime px-5 text-[13.5px] font-semibold text-ink">
              Ask us <ArrowIcon size={14} />
            </StartProjectButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Audit({ industry, label, n, bullets, challenges, tint, accent, what = 'store audit', kind = 'industry' }: { industry: string; label: string; n: string; bullets: string[]; challenges: string[]; tint: string; accent: string; what?: string; kind?: 'industry' | 'service' }) {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [pick, setPick] = useState<number | null>(null);
  const [state, setState] = useState<'idle' | 'bad' | 'sending' | 'done' | 'failed'>('idle');
  const id = useId();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email.trim()) || !url.trim()) return setState('bad');
    setState('sending');
    try {
      await coraBrowser().leads.create(
        { name: email.trim().split('@')[0], email: email.trim(), source: `${kind}-${industry}-audit`, need: `Free ${label} ${what}`, store_url: url.trim(), message: `Free ${label} ${what}\nStore: ${url.trim()}\nBiggest challenge: ${pick !== null ? challenges[pick] : 'Not given'}` },
        { page: window.location.pathname },
      );
      setState('done');
    } catch {
      setState('failed');
    }
  }

  return (
    <section id={`${industry}-audit`} aria-label={`Free ${label} ${what}`} className="gutter mx-auto max-w-page scroll-mt-28 pt-[clamp(88px,11vw,144px)]">
      <div className="grid gap-8 overflow-hidden rounded-panel p-[clamp(22px,4vw,52px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14" style={{ background: tint }}>
        <div className="flex flex-col gap-5">
          <Eyebrow>{n} · FREE {label.toUpperCase()} {what.toUpperCase()}</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(26px,3.4vw,44px)] leading-[1.03] font-semibold tracking-[-0.055em]">Get a plan <span style={{ color: accent }}>in two days.</span></h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {bullets.map((x) => (
              <li key={x} className="flex items-start gap-3 text-[14.5px] leading-snug">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-lime"><Check /></span>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[24px] bg-surface p-5 sm:p-6">
          {state === 'done' ? (
            <div className="flex h-full flex-col justify-center gap-3" role="status">
              <span className="self-start rounded-chip bg-lime px-2.5 py-1 text-[11px] font-bold tracking-[0.08em]">RECEIVED</span>
              <p className="m-0 font-display text-[24px] leading-tight font-semibold tracking-[-0.045em]">Your audit is on its way.</p>
              <p className="m-0 text-[14.5px] text-muted">A Claraverse lead will send it to {email.trim()} within two working days.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-4">
              <label htmlFor={`${id}-u`} className="flex flex-col gap-1.5 text-[13px] font-semibold">
                Your store
                <input id={`${id}-u`} value={url} onChange={(e) => (setUrl(e.target.value), state === 'bad' && setState('idle'))} placeholder="yourbrand.com" autoComplete="url" className="h-12 rounded-[14px] border-[1.5px] border-line-strong bg-paper px-4 text-[15px] font-normal outline-none focus:border-leaf" />
              </label>
              <label htmlFor={`${id}-e`} className="flex flex-col gap-1.5 text-[13px] font-semibold">
                Work email
                <input id={`${id}-e`} type="email" value={email} onChange={(e) => (setEmail(e.target.value), state === 'bad' && setState('idle'))} placeholder="you@brand.com" autoComplete="email" className="h-12 rounded-[14px] border-[1.5px] border-line-strong bg-paper px-4 text-[15px] font-normal outline-none focus:border-leaf" />
              </label>
              <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
                <legend className="mb-2 p-0 text-[13px] font-semibold">Biggest challenge right now</legend>
                <div className="flex flex-wrap gap-2">
                  {challenges.map((c, i) => (
                    <button key={c} type="button" aria-pressed={pick === i} onClick={() => setPick(i)} className={cn('h-9 cursor-pointer rounded-chip border px-3.5 text-[13px] font-semibold transition-colors', pick === i ? 'border-ink bg-lime' : 'border-line bg-paper hover:border-ink')}>
                      {c}
                    </button>
                  ))}
                </div>
              </fieldset>
              <button type="submit" disabled={state === 'sending'} className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[15px] font-semibold text-paper disabled:opacity-60">
                {state === 'sending' ? 'Sending…' : 'Get my free audit'} <ArrowIcon className="text-lime" />
              </button>
              <span className={cn('text-[12.5px]', state === 'bad' || state === 'failed' ? 'text-error' : 'text-sage')} aria-live="polite">
                {state === 'bad' ? 'Add your store and a valid email.' : state === 'failed' ? 'That didn’t send. Email hello@claraverse.in instead.' : 'Free, no obligation. One reply from a real person.'}
              </span>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

