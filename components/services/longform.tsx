'use client';

import Link from 'next/link';
import { Eyebrow } from '@/components/about/about-experience';
import { ArrowIcon } from '@/components/brand';
import { Audit, Check, Questions } from '@/components/industries/industry-kit';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { WorkCard } from '@/components/work/work-grid';
import type { Project } from '@/lib/projects';
import type { Longform } from '@/lib/service-longform-types';
import { cn } from '@/lib/utils';
import { SERVICE_TOOLS } from './service-tools';
import '@/components/about/about-exp.css';
import '@/components/industries/industry-exp.css';

const wrap = 'gutter mx-auto max-w-page';
const gap = 'pt-[clamp(80px,10vw,128px)]';
const H2 = 'm-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.03] font-semibold tracking-[-0.055em] text-balance';
const n2 = (i: number) => String(i).padStart(2, '0');
const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function Head({ eyebrow, h, light, className }: { eyebrow: string; h: [string, string]; light?: boolean; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={H2}>
        {h[0]} <span className={light ? 'text-lime' : 'text-sage'}>{h[1]}</span>
      </h2>
    </div>
  );
}

/* ---------- Hero ---------- */

function Console({ hero }: { hero: Longform['hero'] }) {
  return (
    <div className="relative mx-auto w-full max-w-[520px]" aria-hidden="true">
      <div className="xp-float rounded-panel bg-ink p-5 text-paper shadow-[0_40px_90px_rgba(7,16,9,.25)] sm:mr-10 sm:mb-28">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-lime font-display text-[15px] font-bold text-ink">{hero.title.slice(0, 1)}</span>
            <span className="flex min-w-0 flex-col leading-tight">
              <b className="truncate text-[14px]">{hero.title}</b>
              <span className="truncate text-[11px] text-subtle">{hero.sub}</span>
            </span>
          </span>
          <span className="shrink-0 rounded-chip bg-white/10 px-2.5 py-1 text-[11px] font-semibold">{hero.badge}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          {hero.rows.map(([n, d, t], i) => (
            <span key={n} className="flex items-center gap-3 rounded-[14px] bg-white/5 px-3.5 py-2.5">
              <span className={cn('size-2 shrink-0 rounded-full', i === hero.rows.length - 1 ? 'animate-pulse bg-[#F6DD92]' : 'bg-lime')} />
              <span className="flex min-w-0 flex-1 flex-col leading-tight">
                <b className="truncate text-[13.5px]">{n}</b>
                <span className="truncate text-[11.5px] text-subtle">{d}</span>
              </span>
              <span className="shrink-0 rounded-chip bg-white/10 px-2 py-0.5 text-[10.5px] font-bold text-paper/80">{t}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="xp-float absolute right-0 bottom-0 hidden w-[236px] flex-col gap-2 rounded-[20px] border border-line bg-surface p-4 shadow-[0_24px_60px_rgba(7,16,9,.14)] sm:flex" style={{ animationDelay: '-2s' }}>
        <b className="text-[12px] tracking-[0.1em] text-muted uppercase">{hero.card.label}</b>
        {hero.card.items.map((x) => (
          <span key={x} className="flex items-center gap-2 text-[12.5px]">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-mint text-forest">
              <Check />
            </span>
            {x}
          </span>
        ))}
        <span className="mt-1 self-start rounded-chip bg-mint px-2 py-0.5 text-[10.5px] font-bold text-forest">{hero.card.pill}</span>
      </div>
      <div className="xp-float absolute -top-6 -right-4 hidden items-center gap-2 rounded-chip border border-line bg-surface px-3.5 py-2 text-[12px] font-semibold shadow-[0_14px_34px_rgba(7,16,9,.12)] sm:flex" style={{ animationDelay: '-1s' }}>
        <span className="size-2 animate-pulse rounded-full bg-leaf" /> {hero.chip}
      </div>
    </div>
  );
}

function Hero({ d, slug, jumps }: { d: Longform; slug: string; jumps: [string, string][] }) {
  return (
    <section aria-label={d.h1.join(' ')} className={`${wrap} pt-[clamp(40px,6vw,80px)]`}>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="flex min-w-0 flex-col gap-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-sage">
            <Link href="/#services" className="text-forest no-underline hover:text-ink">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span>{d.crumb}</span>
          </nav>
          <h1 className="m-0 font-display text-[clamp(32px,3.5vw,46px)] leading-[1.02] font-semibold tracking-[-0.065em]">
            {d.h1[0]} <span className="text-sage lg:block">{d.h1[1]}</span>
          </h1>
          <p className="m-0 max-w-[540px] text-[clamp(15px,1.5vw,18px)] leading-relaxed text-muted">{d.lede}</p>
          <div className="flex flex-wrap gap-2.5">
            <StartProjectButton source={`service-${slug}-hero`} className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[14px] font-semibold text-paper">
              {d.cta} <ArrowIcon className="text-lime" />
            </StartProjectButton>
            <a href="#tool" className="inline-flex min-h-12 items-center rounded-chip border border-ink/15 bg-surface px-5 text-[14px] font-semibold text-ink no-underline hover:border-ink">
              {d.tool.cta}
            </a>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {jumps.map(([h, l]) => (
              <a key={h} href={h} className="sv-anc">
                {l}
              </a>
            ))}
          </div>
        </div>
        <Console hero={d.hero} />
      </div>
    </section>
  );
}

const CLIENTS: { name: string; style: React.CSSProperties }[] = [
  { name: 'IMPERIAL KNOTS', style: { fontFamily: 'Georgia, serif', fontSize: 18, letterSpacing: '0.14em' } },
  { name: 'Weavers2Buyers', style: { fontWeight: 700, fontStyle: 'italic', fontSize: 21, letterSpacing: '-0.04em' } },
  { name: 'Pet Stories', style: { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 24 } },
];

function Trusted() {
  return (
    <section aria-label="Clients" className={`${wrap} pt-[clamp(72px,8vw,104px)]`}>
      <div className="flex flex-wrap items-center gap-x-12 gap-y-4 border-y border-line py-[22px] text-[#5B6457]">
        <span className="text-[12px] font-semibold tracking-[0.14em] text-sage">THEY TRUSTED US</span>
        {CLIENTS.map((c) => (
          <span key={c.name} style={c.style}>
            {c.name}
          </span>
        ))}
        <span className="text-[14px] font-semibold">and an Indian supplement brand</span>
      </div>
    </section>
  );
}

/* ---------- Sections ---------- */

function Overview({ o, n }: { o: Longform['overview']; n: number }) {
  return (
    <section id="overview" aria-label="Overview" className={`${wrap} ${gap} scroll-mt-24`}>
      <Head eyebrow={`${n2(n)} · ${o.eyebrow}`} h={o.h} className="mb-8" />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div className="grid gap-4 text-[16px] leading-[1.7] text-muted md:grid-cols-2 md:gap-10">
          <p className="m-0">{o.p[0]}</p>
          <p className="m-0">{o.p[1]}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 self-start">
          {o.facts.map(([k, l], i) => (
            <div key={k} className={cn('flex flex-col gap-2 rounded-card p-5', i === 0 ? 'bg-lime' : 'border border-line bg-surface')}>
              <b className="font-display text-[clamp(20px,2.1vw,28px)] leading-none tracking-[-0.055em]">{k}</b>
              <span className="text-[13.5px] leading-snug text-muted">{l}</span>
            </div>
          ))}
          {o.note ? <span className="col-span-2 text-[12px] text-sage">{o.note}</span> : null}
        </div>
      </div>
    </section>
  );
}

function Benefits({ b, n }: { b: Longform['benefits']; n: number }) {
  return (
    <section id="benefits" aria-label="Benefits" className={`${wrap} ${gap} scroll-mt-24`}>
      <Head eyebrow={`${n2(n)} · WHY YOU NEED IT`} h={b.h} className="mb-8" />
      <div className={cn('grid gap-3 md:grid-cols-2', b.items.length % 3 === 0 && 'lg:grid-cols-3')}>
        {b.items.map((x, i) => (
          <article key={x.t} className="group flex gap-5 rounded-card border border-line bg-surface p-6 transition-colors hover:border-ink">
            <span className="font-display text-[34px] leading-none font-semibold tracking-[-0.06em] text-[#D7E3CB] transition-colors group-hover:text-leaf sm:text-[44px]">{n2(i + 1)}</span>
            <span className="flex flex-col gap-2">
              <b className="font-display text-[20px] leading-tight tracking-[-0.045em]">{x.t}</b>
              <span className="text-[15px] leading-relaxed text-muted">{x.d}</span>
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Why({ w, n, slug }: { w: Longform['why']; n: number; slug: string }) {
  return (
    <section id="why-us" aria-label="Why work with us" className={`scroll-mt-24 px-4 ${gap}`}>
      <div className="mx-auto flex max-w-wide flex-col gap-10 rounded-panel bg-ink p-[clamp(28px,5vw,56px)] text-paper">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <Head eyebrow={`${n2(n)} · WHY CLARAVERSE`} h={w.h} light />
          <div className="flex flex-col gap-4 lg:justify-self-end">
            <p className="m-0 max-w-[420px] text-[15px] leading-relaxed text-subtle">{w.p}</p>
            <StartProjectButton source={`service-${slug}-why`} className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-chip border-0 bg-lime px-5 text-[13.5px] font-semibold text-ink">
              Talk to a lead <ArrowIcon size={14} />
            </StartProjectButton>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {w.points.map(([t, x]) => (
            <div key={t} className="flex flex-col gap-2 rounded-[22px] bg-white/5 p-5">
              <span className="flex size-8 items-center justify-center rounded-full bg-lime text-ink">
                <Check />
              </span>
              <b className="font-display text-[20px] tracking-[-0.045em]">{t}</b>
              <span className="text-[13.5px] leading-relaxed text-subtle">{x}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services({ s, n }: { s: Longform['services']; n: number }) {
  return (
    <section id="services" aria-label="Services and technologies" className={`${wrap} ${gap} scroll-mt-24`}>
      <div className="mb-8 flex flex-col gap-4">
        <Head eyebrow={`${n2(n)} · SERVICES & TECHNOLOGIES`} h={s.h} />
        <p className="m-0 max-w-[620px] text-[15px] leading-relaxed text-muted">{s.note}</p>
      </div>
      <ol className="m-0 grid list-none gap-x-10 border-t border-line p-0 md:grid-cols-2">
        {s.items.map((x, i) => (
          <li key={x.t} className="grid grid-cols-[44px_minmax(0,1fr)] gap-4 border-b border-line py-6">
            <span className="pt-1 font-display text-sm font-semibold text-sage">{n2(i + 1)}</span>
            <span className="flex flex-col gap-1.5">
              <b className="font-display text-[clamp(18px,1.9vw,21px)] tracking-[-0.045em]">{x.t}</b>
              <span className="text-[14.5px] leading-relaxed text-muted">{x.d}</span>
              {x.href ? (
                <Link href={x.href} className="mt-1 inline-flex items-center gap-1.5 self-start text-[13px] font-semibold text-forest no-underline hover:text-ink">
                  Learn more <ArrowIcon size={12} />
                </Link>
              ) : null}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Work({ l, n, slug, projects }: { l: Longform['lead']; n: number; slug: string; projects: Project[] }) {
  return (
    <section id="work" aria-label="Talk to a lead" className={`${wrap} ${gap} scroll-mt-24`}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-between gap-6 rounded-panel bg-mint p-6">
          <div className="flex flex-col gap-3">
            <Eyebrow>{n2(n)} · TALK TO A LEAD</Eyebrow>
            <b className="font-display text-[26px] leading-tight tracking-[-0.05em]">{l.t}</b>
            <span className="text-[14.5px] leading-relaxed text-muted">{l.d}</span>
          </div>
          <StartProjectButton source={`service-${slug}-lead`} className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-chip border-0 bg-ink px-5 text-[13.5px] font-semibold text-paper">
            {l.cta} <ArrowIcon size={14} className="text-lime" />
          </StartProjectButton>
        </div>
        {projects.map((p) => (
          <WorkCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}

function Tool({ t, n }: { t: Longform['tool']; n: number }) {
  const T = SERVICE_TOOLS[t.key];
  return (
    <section id="tool" aria-label={t.h.join(' ')} className={`${wrap} ${gap} scroll-mt-24`}>
      <div className="mb-8 flex flex-col gap-4">
        <Head eyebrow={`${n2(n)} · ${t.eyebrow}`} h={t.h} />
        <p className="m-0 max-w-[620px] text-[15px] leading-relaxed text-muted">{t.p}</p>
      </div>
      {T ? <T /> : null}
    </section>
  );
}

function Guide({ g, n }: { g: Longform['guide']; n: number }) {
  return (
    <section id="guide" aria-label="The guide" className={`${wrap} ${gap} scroll-mt-24`}>
      <Head eyebrow={`${n2(n)} · THE GUIDE`} h={g.h} className="mb-10" />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.32fr)_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="In this guide" className="hidden lg:block">
          <ol className="sticky top-28 m-0 flex list-none flex-col gap-1 border-l border-line p-0 pl-5">
            {g.sections.map((s, i) => (
              <li key={s.h}>
                <a href={`#g-${anchor(s.h)}`} className="flex gap-3 py-1.5 text-[13.5px] leading-snug font-semibold text-muted no-underline hover:text-ink">
                  <span className="text-sage">{n2(i + 1)}</span>
                  {s.h}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="flex max-w-[740px] min-w-0 flex-col gap-10">
          <p className="m-0 text-[clamp(17px,1.7vw,20px)] leading-[1.6] text-ink">{g.intro}</p>
          {g.sections.map((s) => (
            <div key={s.h} id={`g-${anchor(s.h)}`} className="flex scroll-mt-28 flex-col gap-4 border-t border-line pt-8">
              <h3 className="m-0 font-display text-[clamp(21px,2.2vw,28px)] leading-tight font-semibold tracking-[-0.05em]">{s.h}</h3>
              {s.p?.map((x) => (
                <p key={x.slice(0, 24)} className="m-0 text-[16px] leading-[1.75] text-muted">
                  {x}
                </p>
              ))}
              {s.list ? (
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {s.list.map((x) => {
                    const [a, ...rest] = x.split(': ');
                    return (
                      <li key={x} className="flex items-start gap-3 text-[15.5px] leading-relaxed">
                        <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-mint text-forest">
                          <Check />
                        </span>
                        <span>{rest.length ? (<><b>{a}:</b> <span className="text-muted">{rest.join(': ')}</span></>) : x}</span>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
              {s.table ? (
                <div className="overflow-x-auto rounded-card border border-line bg-surface">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[13.5px]">
                    <thead>
                      <tr className="bg-paper">
                        {s.table.head.map((h) => (
                          <th key={h} scope="col" className="px-4 py-3 text-[12px] font-bold tracking-[0.06em] text-muted uppercase">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={r[0]} className="border-t border-line">
                          {r.map((c, i) => (i === 0 ? <th key={i} scope="row" className="px-4 py-3 align-top font-semibold">{c}</th> : <td key={i} className="px-4 py-3 align-top text-muted">{c}</td>))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              {s.after ? <p className="m-0 text-[16px] leading-[1.75] text-muted">{s.after}</p> : null}
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}

function Steps({ s, n }: { s: Longform['steps']; n: number }) {
  return (
    <section id="process" aria-label="How it works" className={`${wrap} ${gap} scroll-mt-24`}>
      <Head eyebrow={`${n2(n)} · HOW IT WORKS`} h={s.h} className="mb-8" />
      <ol className="relative m-0 grid list-none gap-6 p-0 md:grid-cols-4">
        <span className="absolute top-[18px] right-0 left-0 hidden h-[2px] bg-line md:block" aria-hidden="true" />
        {s.items.map((x, i) => (
          <li key={x.t} className="relative flex flex-col gap-3">
            <span className={cn('relative z-[1] flex size-9 items-center justify-center rounded-full text-[13px] font-bold', i === 0 ? 'bg-lime text-ink' : 'border-2 border-line bg-paper text-ink')}>{i + 1}</span>
            <b className="font-display text-[20px] tracking-[-0.045em]">{x.t}</b>
            <span className="text-[14.5px] leading-relaxed text-muted">{x.d}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Compare({ c, n }: { c: NonNullable<Longform['compare']>; n: number }) {
  return (
    <section id="compare" aria-label={c.h.join(' ')} className={`${wrap} ${gap} scroll-mt-24`}>
      <div className="mb-8 flex flex-col gap-4">
        <Head eyebrow={`${n2(n)} · ${c.eyebrow}`} h={c.h} />
        <p className="m-0 max-w-[620px] text-[15px] leading-relaxed text-muted">{c.p}</p>
      </div>
      <div className="overflow-x-auto rounded-card border border-line bg-surface">
        <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="bg-paper">
              <th className="px-5 py-3.5" scope="col">
                <span className="sr-only">Topic</span>
              </th>
              {c.cols.map((p, i) => (
                <th key={p} scope="col" className={cn('px-5 py-3.5 font-display text-[16px] font-semibold tracking-[-0.03em]', i === 0 && 'bg-ink text-lime')}>
                  {p}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {c.rows.map(([r, ...v]) => (
              <tr key={r} className="border-t border-line">
                <th scope="row" className="px-5 py-3.5 font-semibold">
                  {r}
                </th>
                {v.map((x, i) => (
                  <td key={i} className={cn('px-5 py-3.5 align-top', i === 0 ? 'bg-mint/60 font-semibold' : 'text-muted')}>
                    {x}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

export function LongformExperience({ slug, d, faqs, projects }: { slug: string; d: Longform; faqs: { q: string; a: string }[]; projects: Project[] }) {
  const jumps: [string, string][] = [
    ['#overview', 'Overview'],
    ['#benefits', 'Benefits'],
    ['#why-us', 'Why us'],
    ['#services', 'Services'],
    ['#tool', 'Try it'],
    ['#guide', 'Guide'],
    ...(d.compare ? ([['#compare', 'Compare']] as [string, string][]) : []),
    ['#faq', 'FAQ'],
  ];
  let k = 0;
  const next = () => ++k;
  return (
    <>
      <Hero d={d} slug={slug} jumps={jumps} />
      <Trusted />
      <Overview o={d.overview} n={next()} />
      <Benefits b={d.benefits} n={next()} />
      <Why w={d.why} n={next()} slug={slug} />
      <Services s={d.services} n={next()} />
      <Work l={d.lead} n={next()} slug={slug} projects={projects} />
      <Tool t={d.tool} n={next()} />
      <Guide g={d.guide} n={next()} />
      <Steps s={d.steps} n={next()} />
      {d.compare ? <Compare c={d.compare} n={next()} /> : null}
      <div id="faq" className="scroll-mt-24">
        <Questions industry={slug} n={n2(next())} title={d.faqTitle} items={faqs} />
      </div>
      <Audit industry={slug} label={d.audit.label} n={n2(next())} bullets={d.audit.bullets} challenges={d.audit.challenges} tint="#E6EEDC" accent="#2F5A24" what="review" kind="service" />
    </>
  );
}
