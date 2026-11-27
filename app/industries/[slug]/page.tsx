import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowIcon } from '@/components/brand';
import { FaqList } from '@/components/site/faq-list';
import { PageShell } from '@/components/site/page-shell';
import { ExpertCta, FeaturedProject, HeroActions, LaunchSteps, LinkRows, NumberedCards, Reasons, SectionHead, eyebrow } from '@/components/site/sector-blocks';
import { PROJECT_MOCKS } from '@/components/work/project-mocks';
import { BeautyCta, BeautyExperience } from '@/components/industries/beauty-experience';
import { WorkCard } from '@/components/work/work-grid';
import { getProject } from '@/lib/projects';
import { getIndustryPage, industryPages } from '@/lib/industry-pages';
import { industryHref } from '@/lib/site-data';
import '@/components/site/sector.css';
import '@/components/work/work.css';

export function generateStaticParams() {
  return industryPages.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getIndustryPage((await params).slug);
  if (!p) return {};
  return {
    title: `${p.headline[0]} ${p.headline[1]} | Claraverse`,
    description: p.intro,
    alternates: { canonical: industryHref(p.slug) },
  };
}

const wrap = 'gutter mx-auto max-w-page';
const gap = 'pt-[clamp(64px,8vw,104px)]';

export default async function IndustryPageRoute({ params }: Props) {
  const p = getIndustryPage((await params).slug);
  if (!p) notFound();
  const others = industryPages.filter((o) => o.slug !== p.slug);
  if (p.slug === 'beauty') return <BeautyPage p={p} others={others} />;

  return (
    <PageShell>
      <section className={`${wrap} id-hero pt-[clamp(48px,7vw,88px)]`}>
        <div className="flex min-w-0 flex-col gap-[18px]">
          <p className={eyebrow}>INDUSTRIES · {p.name.toUpperCase()}</p>
          <h1 className="m-0 font-display text-[clamp(32px,3.2vw,42px)] leading-[1.05] font-semibold tracking-[-0.06em]">
            {p.headline[0]} <br className="hidden lg:block" />
            <span className="text-sage">{p.headline[1]}</span>
          </h1>
          <p className="m-0 max-w-[540px] text-[17px] leading-[1.65] text-muted">{p.intro}</p>
          <HeroActions source={`industry-${p.slug}`} />
        </div>
        <div className="id-stage" style={{ background: 'radial-gradient(80% 80% at 50% 40%, #1E3A16, #071009 85%)' }}>
          {PROJECT_MOCKS[p.heroMock]}
        </div>
      </section>

      <section className={`${wrap} pt-[clamp(56px,7vw,88px)]`}>
        <FeaturedProject slug={p.featured} />
      </section>

      <section className={`${wrap} ${gap} flex flex-col gap-7`}>
        <SectionHead label="WHY CLARAVERSE" title={p.whyHeading[0]} muted={p.whyHeading[1]} />
        <div className="id-stats">
          {[
            ['24', '+', 'Projects completed'],
            ['6–8', '', 'Weeks to launch'],
            ['4', '', 'Years on Shopify'],
          ].map(([n, s, l]) => (
            <div key={l}>
              <p className="id-n">
                {n}
                {s ? <span>{s}</span> : null}
              </p>
              <p className="id-l">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`${wrap} ${gap} flex flex-col gap-7`}>
        <SectionHead label="WHY IT MATTERS" title={p.needsHeading} />
        <NumberedCards items={p.needs} />
      </section>

      <section className={`${wrap} ${gap} flex flex-col gap-[22px]`}>
        <SectionHead label="SERVICES" title={p.servicesHeading} />
        <LinkRows items={p.services} />
      </section>

      <section className={`px-4 ${gap}`}>
        <div className="mx-auto flex max-w-wide flex-col gap-8 rounded-panel bg-ink p-[clamp(28px,5vw,64px)] text-paper">
          <SectionHead label="SHOPIFY FEATURES" title={p.featuresHeading} onDark />
          <div className="id-grid4">
            {p.features.map((f) => (
              <div key={f.title} className="id-ft">
                <b className="font-display text-[18px] font-semibold tracking-[-0.04em]">{f.title}</b>
                <span className="text-[15px] leading-relaxed text-subtle">{f.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} ${gap} flex flex-col gap-8`}>
        <SectionHead label="HOW IT WORKS" title="From first call to launch" muted="in eight weeks." />
        <LaunchSteps />
      </section>

      <section className={`${wrap} ${gap} flex flex-col gap-7`}>
        <SectionHead label="WHY BRANDS CHOOSE US" title={p.chooseHeading} />
        <Reasons />
      </section>

      <section className={`${wrap} ${gap} grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16`}>
        <SectionHead label="FAQ" title="Questions we hear most." small />
        <FaqList items={p.faqs} />
      </section>

      <section className={`${wrap} ${gap} flex flex-col gap-[18px]`}>
        <p className={eyebrow}>OTHER INDUSTRIES</p>
        <div className="id-others">
          {others.map((o) => (
            <Link key={o.slug} href={industryHref(o.slug)} className="id-other">
              <b className="font-display text-[20px] font-semibold tracking-[-0.045em]">{o.name}</b>
              <span className="id-go">
                <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${wrap} ${gap}`}>
        <ExpertCta title={p.ctaHeading} source={`industry-${p.slug}-cta`} />
      </section>
    </PageShell>
  );
}

/** Beauty & personal care: the scroll-led industry experience, then the essentials. */
function BeautyPage({ p, others }: { p: NonNullable<ReturnType<typeof getIndustryPage>>; others: typeof industryPages }) {
  const concept = getProject('ritual');
  return (
    <PageShell footerCta={false}>
      <BeautyExperience />

      <section aria-label="What we do for beauty brands" className={`${wrap} pt-[clamp(88px,11vw,144px)]`}>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
          <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
            <p className={eyebrow}>05 · WHAT WE DO</p>
            <h2 className="m-0 font-display text-[clamp(26px,3.2vw,42px)] leading-[1.04] font-semibold tracking-[-0.055em]">
              One partner for the store, <span className="text-sage">the growth and the running.</span>
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {p.services.map((s, i) => (
              <Link key={s.href} href={s.href} className="group flex min-h-[180px] flex-col justify-between gap-6 rounded-card border border-line bg-surface p-6 text-ink no-underline transition-colors hover:border-ink">
                <span className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-sage">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex size-9 items-center justify-center rounded-full bg-mint text-forest transition-transform duration-300 group-hover:-rotate-45 group-hover:bg-ink group-hover:text-lime">
                    <ArrowIcon size={14} />
                  </span>
                </span>
                <span className="flex flex-col gap-1.5">
                  <b className="font-display text-[19px] leading-tight font-semibold tracking-[-0.04em]">{s.title.replace(' for beauty', '')}</b>
                  <span className="text-[14px] leading-relaxed text-muted">{s.body}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {concept ? (
        <section aria-label="Our beauty concept store" className={`${wrap} pt-[clamp(88px,11vw,144px)]`}>
          <div className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="flex flex-col gap-4">
              <p className={eyebrow}>06 · SEE IT IN A STORE</p>
              <h2 className="m-0 font-display text-[clamp(26px,3.2vw,42px)] leading-[1.04] font-semibold tracking-[-0.055em]">
                ritual, <span className="text-sage">our beauty concept store.</span>
              </h2>
              <p className="m-0 max-w-[460px] text-[16px] leading-relaxed text-muted">Where we test routine builders, refills and mobile-first product pages before we bring them to client stores. It is our own concept, not client work.</p>
            </div>
            <WorkCard p={concept} wide />
          </div>
        </section>
      ) : null}

      <section aria-label="Questions" className={`${wrap} pt-[clamp(88px,11vw,144px)] grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16`}>
        <div className="flex flex-col gap-4">
          <p className={eyebrow}>07 · QUESTIONS</p>
          <h2 className="m-0 font-display text-[clamp(24px,2.8vw,36px)] leading-[1.06] font-semibold tracking-[-0.05em]">What beauty founders ask us.</h2>
        </div>
        <FaqList items={p.faqs} />
      </section>

      <section aria-label="Start a project" className={`${wrap} pt-[clamp(88px,11vw,144px)]`}>
        <BeautyCta />
      </section>

      <section aria-label="Other industries" className={`${wrap} pt-[clamp(56px,7vw,88px)] flex flex-col gap-[18px]`}>
        <p className={eyebrow}>OTHER INDUSTRIES</p>
        <div className="id-others">
          {others.map((o) => (
            <Link key={o.slug} href={industryHref(o.slug)} className="id-other">
              <b className="font-display text-[20px] font-semibold tracking-[-0.045em]">{o.name}</b>
              <span className="id-go">
                <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
