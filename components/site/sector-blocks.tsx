import Link from 'next/link';
import { ArrowIcon } from '@/components/brand';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { getProject, projectHref } from '@/lib/projects';

/** Building blocks shared by the industry and service pages. */

export const eyebrow = 'm-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest';
export const h2 = 'm-0 font-display text-[clamp(28px,3.6vw,44px)] leading-[1.05] font-semibold tracking-[-0.055em]';

export function SectionHead({ label, title, muted, onDark, small }: { label: string; title: string; muted?: string; onDark?: boolean; small?: boolean }) {
  return (
    <div className="flex flex-col gap-3.5">
      <p className={onDark ? eyebrow.replace('text-forest', 'text-lime') : eyebrow}>{label}</p>
      <h2 className={small ? h2.replace('text-[clamp(28px,3.6vw,44px)] leading-[1.05]', 'text-[clamp(26px,2.6vw,32px)] leading-[1.1]') : h2}>
        {title}
        {muted ? (
          <>
            {' '}
            <br className="hidden md:block" />
            <span className="text-sage">{muted}</span>
          </>
        ) : null}
      </h2>
    </div>
  );
}

export function HeroActions({ source }: { source: string }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      <StartProjectButton source={source} className="inline-flex min-h-[54px] cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[15px] font-semibold text-paper">
        Book a call <ArrowIcon className="text-lime" />
      </StartProjectButton>
      <Link href="/work" className="inline-flex min-h-[54px] items-center rounded-chip border border-line bg-surface px-[22px] text-[15px] font-semibold text-ink no-underline hover:border-ink">
        See our work
      </Link>
    </div>
  );
}

export function FeaturedProject({ slug }: { slug: string }) {
  const p = getProject(slug);
  if (!p) return null;
  return (
    <Link href={projectHref(p.slug)} className="id-feat group" style={{ background: p.background }}>
      <span className="absolute top-6 left-6 rounded-chip bg-surface px-4 py-2 text-[13px] font-semibold text-ink">
        {p.kind === 'client' ? 'Client' : 'Concept store'} · {p.category}
      </span>
      <div className="flex max-w-[520px] flex-col gap-2.5">
        <span className="font-display text-[clamp(24px,3vw,36px)] leading-[1.05] font-semibold tracking-[-0.05em] text-paper">{p.cardTitle}</span>
        <span className="text-[15px] leading-relaxed text-paper/80">{p.cardSummary}</span>
        <span className="inline-flex items-center gap-2 font-semibold text-lime">
          Read case study <ArrowIcon className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

const STEPS = [
  { when: 'WEEK 1', title: '01 Discovery', body: 'Audit, goals and a fixed-price plan.' },
  { when: 'WEEKS 2–4', title: '02 Design', body: 'Store design and 3D product work.' },
  { when: 'WEEKS 4–7', title: '03 Build', body: 'Shopify build, integrations and QA.' },
  { when: 'WEEK 8 ONWARDS', title: '04 Launch and grow', body: 'Go live, switch on agents, keep growing.' },
];

export function LaunchSteps({ steps = STEPS }: { steps?: { when?: string; title: string; body: string }[] }) {
  return (
    <ol className="id-steps m-0 list-none p-0">
      {steps.map((s) => (
        <li key={s.title} className="id-step">
          <span className="id-node" />
          {s.when ? <span className="text-[12px] font-semibold tracking-[0.12em] text-forest">{s.when}</span> : null}
          <b className="font-display text-[20px] font-semibold tracking-[-0.045em]">{s.title}</b>
          <span className="text-sm leading-[1.55] text-muted">{s.body}</span>
        </li>
      ))}
    </ol>
  );
}

const REASONS = [
  { title: 'Category know-how', body: 'We build for fashion, beauty, supplements and petcare, and know what sells in each.' },
  { title: '3D and AI built in', body: 'Immersive product views and an AI agent team, not bolt-ons.' },
  { title: 'India, US and Europe', body: 'One team for every market, with local payments and shipping.' },
  { title: 'Fixed price, one lead', body: 'A clear scope, a fixed price and one person who owns your project.' },
];

export function Reasons() {
  return (
    <div className="id-grid4l">
      {REASONS.map((r) => (
        <div key={r.title} className="id-why">
          <b className="font-display text-[18px] font-semibold tracking-[-0.04em]">{r.title}</b>
          <span className="text-[15px] leading-relaxed text-muted">{r.body}</span>
        </div>
      ))}
    </div>
  );
}

export function NumberedCards({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className={items.length === 4 ? 'id-grid4l' : 'id-grid3'}>
      {items.map((it, i) => (
        <div key={it.title} className="id-why" data-reveal>
          <span className="font-display text-[13px] font-semibold text-leaf">{String(i + 1).padStart(2, '0')}</span>
          <b className="font-display text-[18px] font-semibold tracking-[-0.04em]">{it.title}</b>
          <span className="text-[15px] leading-relaxed text-muted">{it.body}</span>
        </div>
      ))}
    </div>
  );
}

export function LinkRows({ items }: { items: { title: string; body: string; href: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((s, i) => (
        <Link key={s.title} href={s.href} className="id-svc">
          <span className="font-display text-sm font-semibold text-sage">{String(i + 1).padStart(2, '0')}</span>
          <span className="flex min-w-0 flex-col gap-1">
            <b className="font-display text-[clamp(20px,2.2vw,28px)] font-semibold tracking-[-0.05em]">{s.title}</b>
            <span className="text-[15px] text-muted">{s.body}</span>
          </span>
          <span className="id-go">
            <ArrowIcon />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function ExpertCta({ title, copy = 'Starting out or scaling up, a Claraverse lead replies within one working day.', cta = 'Let’s talk', source }: { title: string; copy?: string; cta?: string; source: string }) {
  return (
    <div className="flex flex-col items-center gap-[18px] rounded-panel bg-mint px-[clamp(20px,4vw,48px)] py-[clamp(36px,6vw,72px)] text-center">
      <p className={eyebrow}>TALK TO A SHOPIFY EXPERT</p>
      <h2 className="m-0 font-display text-[clamp(30px,4.4vw,52px)] leading-[1.02] font-semibold tracking-[-0.06em] text-balance">{title}</h2>
      <p className="m-0 text-base text-muted">{copy}</p>
      <StartProjectButton source={source} className="mt-1.5 inline-flex min-h-[54px] cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-[26px] text-[15px] font-semibold text-paper">
        {cta} <ArrowIcon className="text-lime" />
      </StartProjectButton>
    </div>
  );
}
