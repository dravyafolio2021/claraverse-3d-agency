import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowIcon } from '@/components/brand';
import { PageShell } from '@/components/site/page-shell';
import { StartProjectButton } from '@/components/site/lead-drawer';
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
const h2 = 'm-0 font-display text-[clamp(26px,3.2vw,42px)] leading-[1.05] font-semibold tracking-[-0.055em] text-balance';
const body = 'm-0 text-[17px] leading-[1.7] text-muted';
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

      {/* 01 What we do */}
      <section aria-label="What we do" className={`${section} grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16`}>
        <div className="flex flex-col gap-4">
          <p className={eyebrow}>{n(1, concept ? 'WHAT IT EXPLORES' : 'WHAT WE DO')}</p>
          <h2 className={h2}>{concept ? 'What the concept explores.' : 'What we do for them.'}</h2>
        </div>
        <ul className="m-0 flex list-none flex-wrap content-start gap-2.5 p-0 lg:pt-10">
          {p.services.map((s) => (
            <li key={s} className="rounded-chip border border-line bg-surface px-4 py-2.5 text-[14px] font-medium md:px-5 md:py-3 md:text-[15px]">{s}</li>
          ))}
        </ul>
      </section>

      {/* 02 Challenge */}
      <section aria-label="The challenge" className={`${section} grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16`}>
        <div className="flex flex-col gap-4">
          <p className={eyebrow}>{n(2, concept ? 'THE GAP' : 'THE CHALLENGE')}</p>
          <h2 className={h2}>{p.challenge.title}</h2>
        </div>
        <div className="flex flex-col gap-5 lg:pt-10">
          {p.challenge.body.map((t) => (
            <p key={t} className={body}>{t}</p>
          ))}
        </div>
      </section>

      {/* 03 Solution */}
      <section aria-label="The solution" className={section}>
        <div className="flex max-w-[720px] flex-col gap-4">
          <p className={eyebrow}>{n(3, concept ? 'THE IDEA' : 'THE SOLUTION')}</p>
          <h2 className={h2}>{p.solution.title}</h2>
        </div>
        <ol className="m-0 mt-[clamp(32px,4vw,56px)] grid list-none gap-4 p-0 md:grid-cols-2">
          {p.solution.steps.map((s, k) => (
            <li key={s.title} className={`flex flex-col gap-4 rounded-[24px] p-[clamp(24px,3vw,36px)] ${k === 0 ? 'bg-ink text-paper' : 'border border-line bg-surface'}`} data-reveal>
              <span className={`font-display text-[13px] font-semibold tracking-[0.1em] ${k === 0 ? 'text-lime' : 'text-sage'}`}>{String(k + 1).padStart(2, '0')}</span>
              <b className="font-display text-[clamp(19px,1.7vw,23px)] leading-tight font-semibold tracking-[-0.04em]">{s.title}</b>
              <p className={`m-0 text-[15px] leading-relaxed ${k === 0 ? 'text-paper/70' : 'text-muted'}`}>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 04 Result */}
      <section aria-label="The result" className={`${section} grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16`}>
        <div className="flex flex-col gap-4">
          <p className={eyebrow}>{n(4, concept ? 'WHERE IT GOES' : 'THE RESULT')}</p>
          <h2 className={h2}>{p.result.title}</h2>
        </div>
        <div className="flex flex-col gap-5 lg:pt-10">
          {p.result.body.map((t) => (
            <p key={t} className={body}>{t}</p>
          ))}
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
