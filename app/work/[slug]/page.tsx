import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowIcon } from '@/components/brand';
import { PageShell } from '@/components/site/page-shell';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { STEP_VISUALS } from '@/components/work/step-visuals';
import { PROJECT_PHOTOS, WorkCard } from '@/components/work/work-grid';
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
const h2 = 'm-0 font-display text-[clamp(26px,2.8vw,38px)] leading-[1.06] font-semibold tracking-[-0.055em] text-balance';
const section = 'gutter mx-auto max-w-page pt-[clamp(80px,10vw,136px)]';

function Photo({ src, className = '' }: { src: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[24px] bg-mint md:rounded-[28px] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={900} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const concept = p.kind === 'concept';
  const i = projects.indexOf(p);
  const more = [projects[(i + 1) % projects.length], projects[(i + 2) % projects.length]];
  const n = (k: number, t: string) => `${String(k).padStart(2, '0')} · ${t}`;

  return (
    <PageShell footerCta={false}>
      {/* Hero: full-width headline and facts, then a strip of three photos */}
      <section aria-label={p.cardTitle} className="gutter mx-auto flex max-w-page flex-col gap-[clamp(28px,3.5vw,44px)] pt-[clamp(40px,6vw,88px)]">
        <div className="flex flex-col gap-5">
          <Link href="/work" className="inline-flex items-center gap-2 self-start text-sm font-semibold text-forest no-underline hover:text-ink">
            <ArrowIcon className="rotate-180" size={14} /> All work
          </Link>
          <p className={eyebrow}>
            {concept ? 'CONCEPT STORE' : 'CASE STUDY'} · {p.category.toUpperCase()}
          </p>
          <h1 className="m-0 max-w-[1100px] font-display text-[clamp(30px,4.8vw,66px)] leading-[1] font-semibold tracking-[-0.06em] text-balance">
            {p.headline[0]} <span className="text-sage">{p.headline[1]}</span>
          </h1>
        </div>
        <div className="grid gap-x-16 gap-y-8 border-t border-line pt-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <p className="m-0 max-w-[560px] text-[clamp(16px,1.3vw,18px)] leading-relaxed text-muted">{p.intro}</p>
          <dl className="m-0 grid grid-cols-2 content-start gap-x-6 gap-y-5 sm:grid-cols-4">
            {p.meta.map((m) => (
              <div key={m.label} className="flex flex-col gap-1.5">
                <dt className="text-[11px] font-semibold tracking-[0.12em] text-sage">{m.label}</dt>
                <dd className="m-0 text-[15px] font-semibold">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-label="Project photos" className="gutter mx-auto max-w-page pt-[clamp(36px,4.5vw,64px)]">
        <div className="grid grid-cols-2 gap-3 md:h-[clamp(320px,36vw,500px)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)_minmax(0,1fr)] md:gap-4">
          <Photo src={`/work/photos/${p.slug}-1.webp`} className="aspect-[4/5] md:aspect-auto" />
          <Photo src={PROJECT_PHOTOS[p.slug]} className="order-first col-span-2 aspect-[4/3] md:order-none md:col-span-1 md:aspect-auto" />
          <Photo src={`/work/photos/${p.slug}-2.webp`} className="aspect-[4/5] md:aspect-auto" />
        </div>
      </section>

      {/* 01 Scope */}
      <section aria-label="Scope" className={section}>
        <div className="grid gap-8 rounded-panel border border-line bg-surface p-[clamp(24px,4vw,56px)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-16">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>{n(1, 'SCOPE')}</p>
            <h2 className={h2}>{concept ? 'What the concept explores.' : 'What we do for them.'}</h2>
          </div>
          <ul className="m-0 grid list-none content-center gap-x-8 gap-y-4 p-0 sm:grid-cols-2 xl:grid-cols-3">
            {p.services.map((s) => (
              <li key={s} className="flex items-start gap-3 text-[15px] leading-snug font-medium">
                <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 02 How we did it: one visual per step */}
      <section aria-label="How we did it" className={section}>
        <div className="flex max-w-[760px] flex-col gap-4">
          <p className={eyebrow}>{n(2, concept ? 'THE IDEA' : 'HOW WE DID IT')}</p>
          <h2 className={h2}>{p.solution.title}</h2>
        </div>
        <ol className="m-0 mt-[clamp(32px,4vw,56px)] grid list-none gap-4 p-0 md:grid-cols-2">
          {p.solution.steps.map((s, k) => (
            <li key={s.title} className="flex flex-col overflow-hidden rounded-[28px] border border-line bg-surface" data-reveal>
              <div className="flex h-[260px] items-center justify-center bg-[radial-gradient(120%_100%_at_50%_0%,#EEF4E6,#E3EBD9)] px-6">{STEP_VISUALS[p.slug]?.[k]}</div>
              <div className="flex flex-col gap-2 p-[clamp(22px,2.6vw,32px)]">
                <span className="font-display text-[12px] font-semibold tracking-[0.12em] text-sage">STEP {String(k + 1).padStart(2, '0')}</span>
                <b className="font-display text-[clamp(19px,1.7vw,23px)] leading-tight font-semibold tracking-[-0.04em]">{s.title}</b>
                <p className="m-0 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 03 Before and after */}
      <section aria-label="Before and after" className={section}>
        <div className="mb-[clamp(28px,4vw,48px)] flex flex-col gap-4">
          <p className={eyebrow}>{n(3, concept ? 'THE GAP AND THE FIX' : 'BEFORE AND AFTER')}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="flex flex-col gap-5 rounded-panel border border-line bg-surface p-[clamp(26px,4vw,52px)]" data-reveal>
            <span className="self-start rounded-chip bg-[#EEF1EA] px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] text-muted uppercase">{concept ? 'The gap' : 'Before'}</span>
            <h3 className="m-0 font-display text-[clamp(22px,2.3vw,30px)] leading-[1.1] font-semibold tracking-[-0.05em] text-balance">{p.challenge.title}</h3>
            <p className="m-0 text-[15.5px] leading-relaxed text-muted">{p.challenge.body[0]}</p>
          </article>
          <article className="flex flex-col gap-5 rounded-panel bg-ink p-[clamp(26px,4vw,52px)] text-paper" data-reveal>
            <span className="self-start rounded-chip bg-lime px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] text-ink uppercase">{concept ? 'Where it goes' : 'After'}</span>
            <h3 className="m-0 font-display text-[clamp(22px,2.3vw,30px)] leading-[1.1] font-semibold tracking-[-0.05em] text-balance">{p.result.title}</h3>
            <p className="m-0 text-[15.5px] leading-relaxed text-paper/70">{p.result.body[0]}</p>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section aria-label="Start a project" className={section}>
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

      {/* More work */}
      <section aria-label="More work" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,152px)]">
        <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-4">
            <p className={eyebrow}>MORE WORK</p>
            <h2 className={h2}>Keep looking around.</h2>
          </div>
          <Link href="/work" className="inline-flex items-center gap-2 font-semibold text-forest no-underline hover:text-ink">
            See all projects <ArrowIcon size={14} />
          </Link>
        </div>
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {more.map((m) => (
            <WorkCard key={m.slug} p={m} wide />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
