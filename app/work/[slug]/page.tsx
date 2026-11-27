import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowIcon } from '@/components/brand';
import { PageShell } from '@/components/site/page-shell';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { PROJECT_MOCKS } from '@/components/work/project-mocks';
import { supplementGallery, supplementHero } from '@/components/work/supplement-extras';
import { getProject, projectHref, projects } from '@/lib/projects';
import '@/components/work/work.css';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: p.seo.title, description: p.seo.description, alternates: { canonical: projectHref(p.slug) } };
}

const eyebrow = 'm-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest';
const h2 = 'm-0 font-display text-[clamp(26px,2.6vw,32px)] leading-[1.1] font-semibold tracking-[-0.055em] text-balance';
const body = 'm-0 text-[17px] leading-[1.7] text-muted';

export default async function CaseStudyPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const isSupplement = p.slug === 'indian-supplement-brand';
  const i = projects.indexOf(p);
  const more = [projects[(i + 1) % projects.length], projects[(i + 2) % projects.length]];

  return (
    <PageShell>
      <section className="gutter mx-auto flex max-w-page flex-col gap-[26px] pt-[clamp(40px,6vw,72px)]">
        <Link href="/work" className="inline-flex items-center gap-2 self-start text-sm font-semibold text-forest no-underline hover:text-ink">
          <ArrowIcon className="rotate-180" size={14} /> All work
        </Link>
        <div className="flex flex-col gap-[18px]">
          <p className={eyebrow}>
            {p.kind === 'concept' ? 'CONCEPT STORE' : 'CASE STUDY'} · {p.category.toUpperCase()}
          </p>
          <h1 className="m-0 font-display text-[clamp(34px,4.6vw,60px)] leading-[1.02] font-semibold tracking-[-0.06em]">
            {p.headline[0]} <br className="hidden md:block" />
            <span className="text-sage">{p.headline[1]}</span>
          </h1>
          <p className="m-0 max-w-[680px] text-lg leading-[1.65] text-muted">{p.intro}</p>
        </div>
        <dl className="cs-meta m-0">
          {p.meta.map((m) => (
            <div key={m.label} className="flex flex-col gap-1">
              <dt className="text-[12px] font-semibold tracking-[0.12em] text-sage">{m.label}</dt>
              <dd className="m-0 text-base font-semibold">{m.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-4 pt-[clamp(36px,5vw,56px)]">
        <div className="cs-hero" style={{ background: p.background }}>
          <div data-speed="0.12" className="flex w-full justify-center">{isSupplement ? supplementHero : PROJECT_MOCKS[p.slug]}</div>
        </div>
      </section>

      <section className="gutter cs-two mx-auto max-w-page pt-[clamp(64px,8vw,104px)]">
        <div className="flex flex-col gap-3.5">
          <p className={eyebrow}>SERVICES</p>
          <h2 className={h2}>{p.kind === 'concept' ? 'What the concept explores.' : 'What we do for them.'}</h2>
        </div>
        <ul className="m-0 list-none border-b border-line p-0">
          {p.services.map((s) => (
            <li key={s} className="flex items-baseline gap-3 border-t border-line py-3.5 text-base font-medium">
              <span className="size-[7px] shrink-0 -translate-y-0.5 rounded-full bg-leaf" />
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="gutter cs-two mx-auto max-w-page pt-[clamp(64px,8vw,104px)]">
        <div className="flex flex-col gap-3.5">
          <p className={eyebrow}>THE CHALLENGE</p>
          <h2 className={h2}>{p.challenge.title}</h2>
        </div>
        <div className="flex flex-col gap-4">
          {p.challenge.body.map((t) => (
            <p key={t} className={body}>{t}</p>
          ))}
        </div>
      </section>

      {isSupplement ? <section className="gutter mx-auto max-w-page pt-[clamp(48px,6vw,72px)]">{supplementGallery}</section> : null}

      <section className="gutter cs-two mx-auto max-w-page pt-[clamp(64px,8vw,104px)]">
        <div className="flex flex-col gap-3.5">
          <p className={eyebrow}>{p.kind === 'concept' ? 'THE IDEA' : 'THE SOLUTION'}</p>
          <h2 className={h2}>{p.solution.title}</h2>
        </div>
        <div className="cs-steps">
          {p.solution.steps.map((s, k) => (
            <div key={s.title} className="cs-step">
              <span>{String(k + 1).padStart(2, '0')}</span>
              <b>{s.title}</b>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="gutter cs-two mx-auto max-w-page pt-[clamp(64px,8vw,104px)]">
        <div className="flex flex-col gap-3.5">
          <p className={eyebrow}>{p.kind === 'concept' ? 'WHERE IT GOES' : 'THE RESULT'}</p>
          <h2 className={h2}>{p.result.title}</h2>
        </div>
        <div className="flex flex-col gap-4">
          {p.result.body.map((t) => (
            <p key={t} className={body}>{t}</p>
          ))}
        </div>
      </section>

      <section className="gutter mx-auto max-w-page pt-[clamp(72px,9vw,120px)]">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-panel bg-ink p-[clamp(32px,5vw,64px)] text-paper">
          <div className="flex max-w-[640px] flex-col gap-3">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">LOOKING FOR A SHOPIFY PARTNER?</p>
            <h2 className="m-0 font-display text-[clamp(28px,4vw,46px)] leading-[1.04] font-semibold tracking-[-0.055em]">Let’s build your store next.</h2>
          </div>
          <StartProjectButton source={`case-study-${p.slug}`} className="inline-flex min-h-14 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-lime px-7 text-[15px] font-bold text-ink">
            Start a project <ArrowIcon />
          </StartProjectButton>
        </div>
      </section>

      <section className="gutter mx-auto flex max-w-page flex-col gap-6 pt-[clamp(72px,9vw,120px)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={h2}>More work</h2>
          <Link href="/work" className="inline-flex items-center gap-2 font-semibold text-forest no-underline hover:text-ink">
            See all projects <ArrowIcon size={14} />
          </Link>
        </div>
        <div className="cs-related">
          {more.map((m) => (
            <Link key={m.slug} href={projectHref(m.slug)} className="cs-rel group">
              <div className="flex h-[220px] items-end rounded-[20px] p-5" style={{ background: m.background }}>
                <span className="rounded-chip bg-surface px-4 py-2 text-sm font-medium text-ink">{m.pill}</span>
              </div>
              <span className="text-[12px] font-semibold tracking-[0.1em] text-forest">{m.label}</span>
              <span className="font-display text-[20px] leading-[1.2] font-semibold tracking-[-0.045em] group-hover:text-forest">{m.cardTitle}</span>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
