import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowIcon } from '@/components/brand';
import { SERVICE_VISUALS } from '@/components/services/service-visuals';
import { LongformExperience } from '@/components/services/longform';
import { PlusExperience } from '@/components/services/plus-experience';
import { ThreeDExperience } from '@/components/services/three-d-experience';
import { FaqList } from '@/components/site/faq-list';
import { PageShell } from '@/components/site/page-shell';
import { ExpertCta, HeroActions, LaunchSteps, NumberedCards, SectionHead, eyebrow } from '@/components/site/sector-blocks';
import { getProject, projectHref } from '@/lib/projects';
import { SERVICE_LONGFORM } from '@/lib/service-longform';
import { getServicePage, servicePages } from '@/lib/service-pages';
import { serviceHref, services } from '@/lib/site-data';
import '@/components/site/cube.css';
import '@/components/site/sector.css';
import '@/components/work/work.css';

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getServicePage((await params).slug);
  if (!p) return {};
  return { title: `${p.title} | Claraverse`, description: p.intro, alternates: { canonical: serviceHref(p.slug) } };
}

const wrap = 'gutter mx-auto max-w-page';
const gap = 'pt-[clamp(64px,8vw,104px)]';

const STEPS = [
  { title: '01 Discover', body: 'A short audit and a scoped, fixed-price plan.' },
  { title: '02 Plan', body: 'Timeline, owners and success measures agreed.' },
  { title: '03 Deliver', body: 'Built and tested, with a weekly demo.' },
  { title: '04 Grow', body: 'Measured results and the next improvements.' },
];

const CLIENTS: { name: string; style: React.CSSProperties }[] = [
  { name: 'Lumiqour', style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, letterSpacing: '-0.06em' } },
  { name: 'IMPERIAL KNOTS', style: { fontFamily: 'Georgia, serif', fontSize: 18, letterSpacing: '0.14em' } },
  { name: 'Weavers2Buyers', style: { fontWeight: 700, fontStyle: 'italic', fontSize: 21, letterSpacing: '-0.04em' } },
  { name: 'Pet Stories', style: { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 24 } },
];

export default async function ServicePageRoute({ params }: Props) {
  const p = getServicePage((await params).slug);
  if (!p) notFound();
  const link = services.find((s) => s.slug === p.slug)!;
  const more = services.filter((s) => s.group === link.group && s.slug !== p.slug);
  const cases = ['indian-supplement-brand', 'weavers2buyers'].map((s) => getProject(s)!);

  const lf = SERVICE_LONGFORM[p.slug];
  if (p.slug === '3d-shopify-stores' || p.slug === 'shopify-plus' || lf) {
    const faqs = lf ? [...p.faqs, ...lf.faqs] : p.faqs;
    const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
    return (
      <PageShell footerCta={false}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        {lf ? (
          <LongformExperience slug={p.slug} d={lf} faqs={faqs} projects={lf.projects.map((s) => getProject(s)).filter((x) => x !== undefined)} />
        ) : p.slug === 'shopify-plus' ? (
          <PlusExperience faqs={p.faqs} projects={cases} />
        ) : (
          <ThreeDExperience included={p.included} faqs={p.faqs} />
        )}
        {more.length ? (
          <section className={`${wrap} pt-[clamp(88px,11vw,144px)] flex flex-col gap-[18px]`}>
            <p className={eyebrow}>MORE IN {link.group.toUpperCase()}</p>
            <div className="id-others">
              {more.map((m) => (
                <Link key={m.slug} href={serviceHref(m.slug)} className="id-other">
                  <span className="font-display text-[18px] font-semibold tracking-[-0.045em]">{m.name}</span>
                  <span className="id-go">
                    <ArrowIcon />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </PageShell>
    );
  }

  return (
    <PageShell>
      <section className={`${wrap} id-hero pt-[clamp(40px,6vw,80px)]`}>
        <div className="flex min-w-0 flex-col gap-[18px]">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-sage">
            <Link href="/#services" className="text-forest no-underline hover:text-ink">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span>{link.group}</span>
          </nav>
          <h1 className="m-0 font-display text-[clamp(30px,2.8vw,38px)] leading-[1.1] font-semibold tracking-[-0.06em] text-balance">{p.title}</h1>
          <p className="m-0 max-w-[540px] text-[17px] leading-[1.65] text-muted">{p.intro}</p>
          <div className="flex flex-wrap gap-2">
            {[
              ['#benefits', 'Why it matters'],
              ['#included', 'What’s included'],
              ['#process', 'How it works'],
              ['#faq', 'FAQ'],
            ].map(([h, l]) => (
              <a key={h} href={h} className="sv-anc">
                {l}
              </a>
            ))}
          </div>
          <HeroActions source={`service-${p.slug}`} />
        </div>
        {SERVICE_VISUALS[p.slug]}
      </section>

      <section className={`${wrap} pt-[clamp(48px,6vw,72px)]`}>
        <div className="flex flex-wrap items-center gap-x-12 gap-y-4 border-y border-line py-[22px] text-[#5B6457]">
          <span className="text-[12px] font-semibold tracking-[0.14em] text-sage">THEY TRUSTED US</span>
          {CLIENTS.map((c) => (
            <span key={c.name} style={c.style}>
              {c.name}
            </span>
          ))}
        </div>
      </section>

      <section className={`${wrap} ${gap} flex flex-col gap-6`}>
        <SectionHead label={p.eyebrow} title={p.heading} />
        <div className="grid gap-4 text-[17px] leading-[1.7] text-muted md:grid-cols-2 md:gap-16">
          {p.body.map((t) => (
            <p key={t} className="m-0">
              {t}
            </p>
          ))}
        </div>
      </section>

      <section id="benefits" className={`${wrap} ${gap} flex scroll-mt-24 flex-col gap-7`}>
        <SectionHead label="WHY IT MATTERS" title="Why do you need it?" />
        <NumberedCards items={p.benefits} />
      </section>

      <section className={`px-4 ${gap}`}>
        <div className="mx-auto flex max-w-wide flex-col gap-8 rounded-panel bg-ink p-[clamp(28px,5vw,56px)] text-paper">
          <SectionHead label="WHY WORK WITH US" title="One team for the store, the growth and the AI." onDark />
          <div className="grid max-w-[720px] grid-cols-3 gap-4">
            {[
              ['24', '+', 'Projects'],
              ['92', '%', 'Client satisfaction'],
              ['4', '', 'Years on Shopify'],
            ].map(([n, s, l]) => (
              <div key={l}>
                <p className="id-n text-paper">
                  {n}
                  {s ? <span>{s}</span> : null}
                </p>
                <p className="id-l text-subtle">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="included" className={`${wrap} ${gap} flex scroll-mt-24 flex-col gap-[22px]`}>
        <SectionHead label="WHAT’S INCLUDED" title="Services and technologies we use." />
        <ol className="m-0 list-none border-t border-line p-0">
          {p.included.map((it, i) => (
            <li key={it.title} className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-4 border-b border-line px-1 py-6">
              <span className="pt-1 font-display text-sm font-semibold text-sage">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex flex-col gap-1">
                <b className="font-display text-[clamp(18px,2vw,22px)] font-semibold tracking-[-0.045em]">{it.title}</b>
                <span className="text-[15px] text-muted">{it.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section id="process" className={`${wrap} ${gap} flex scroll-mt-24 flex-col gap-8`}>
        <SectionHead label="HOW IT WORKS" title="A clear plan" muted="and a fixed price." />
        <LaunchSteps steps={STEPS} />
      </section>

      <section className={`${wrap} ${gap} flex flex-col gap-6`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="m-0 font-display text-[clamp(28px,3.6vw,44px)] leading-[1.05] font-semibold tracking-[-0.055em]">Case studies</h2>
          <Link href="/work" className="inline-flex items-center gap-2 font-semibold text-forest no-underline hover:text-ink">
            All work <ArrowIcon size={14} />
          </Link>
        </div>
        <div className="cs-related">
          {cases.map((c) => (
            <Link key={c.slug} href={projectHref(c.slug)} className="cs-rel group">
              <div className="flex h-[220px] items-end rounded-[20px] p-5" style={{ background: c.background }}>
                <span className="rounded-chip bg-surface px-4 py-2 text-sm font-medium text-ink">{c.pill}</span>
              </div>
              <span className="text-[12px] font-semibold tracking-[0.1em] text-forest">{c.category.toUpperCase()}</span>
              <b className="font-display text-[20px] leading-[1.2] tracking-[-0.045em] group-hover:text-forest">{c.cardTitle}</b>
            </Link>
          ))}
        </div>
      </section>

      <section id="faq" className={`${wrap} ${gap} grid scroll-mt-24 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16`}>
        <SectionHead label="FAQ" title="Frequently asked questions." small />
        <FaqList items={p.faqs} />
      </section>

      {more.length ? (
        <section className={`${wrap} ${gap} flex flex-col gap-[18px]`}>
          <p className={eyebrow}>MORE IN {link.group.toUpperCase()}</p>
          <div className="id-others">
            {more.map((m) => (
              <Link key={m.slug} href={serviceHref(m.slug)} className="id-other">
                <span className="font-display text-[18px] font-semibold tracking-[-0.045em]">{m.name}</span>
                <span className="id-go">
                  <ArrowIcon />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className={`${wrap} ${gap}`}>
        <ExpertCta title="Get a plan and a fixed price." copy="A Claraverse lead replies within one working day." cta="Get a quote" source={`service-${p.slug}-cta`} />
      </section>
    </PageShell>
  );
}
