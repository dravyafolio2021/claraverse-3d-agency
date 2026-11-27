import Link from 'next/link';
import { ArrowIcon } from '@/components/brand';
import type { IndustryPage } from '@/lib/industry-pages';
import { industryHref } from '@/lib/site-data';

/** One photo and one line per industry, so each card reads as its own shop floor. */
const LOOK: Record<string, { img: string; line: string; tags: [string, string, string] }> = {
  fashion: { img: '/work/photos/weaves.webp', line: 'Collections, sizes and drops that sell out.', tags: ['Lookbooks', 'Size guides', 'Drops'] },
  beauty: { img: '/work/photos/ritual.webp', line: 'Routines, shades and refills, online.', tags: ['Shade finder', 'Routines', 'Refills'] },
  supplements: { img: '/work/photos/supplements.webp', line: 'Daily habits, built on subscriptions.', tags: ['Subscriptions', 'Trust', 'Bundles'] },
  petcare: { img: '/work/photos/fetch.webp', line: 'Repeat orders that keep the bowl full.', tags: ['Autoship', 'Pet profiles', 'Treats'] },
};

/** Closing band on industry pages: the other sectors we build for, as photo cards. */
export function OtherIndustries({ current, others }: { current: string; others: IndustryPage[] }) {
  return (
    <section aria-label="Other industries" className="mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
      <div className="gutter mb-[clamp(24px,3.4vw,40px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-col gap-4">
          <p className="m-0 text-[12px] font-bold tracking-[0.16em] text-forest">OTHER INDUSTRIES</p>
          <h2 className="m-0 font-display text-[clamp(26px,3.2vw,42px)] leading-[1.04] font-semibold tracking-[-0.055em]">
            Built for more than {current.toLowerCase()}. <span className="text-sage">Same team, new counter.</span>
          </h2>
        </div>
        <Link href="/work" className="inline-flex items-center gap-2 text-[14px] font-semibold text-forest no-underline hover:text-ink">
          See all our work <ArrowIcon size={14} />
        </Link>
      </div>
      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:grid md:snap-none md:grid-cols-3 md:overflow-visible">
        {others.map((o, i) => {
          const look = LOOK[o.slug];
          return (
            <Link key={o.slug} href={industryHref(o.slug)} className="group relative flex aspect-[4/5] w-[78vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-panel bg-ink p-5 text-paper no-underline sm:w-[46vw] md:aspect-[5/6] md:w-auto lg:p-6">
              {look ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={look.img} alt="" width={900} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]" />
              ) : null}
              <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,16,9,.35)_0%,transparent_30%,transparent_45%,rgba(7,16,9,.88)_100%)]" />
              <span className="relative flex items-start justify-between gap-3">
                <span className="rounded-chip bg-surface/90 px-3 py-1.5 text-[12px] font-bold text-ink backdrop-blur">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex size-11 items-center justify-center rounded-full bg-surface/90 text-ink backdrop-blur transition-[background-color,rotate] duration-300 group-hover:-rotate-45 group-hover:bg-lime">
                  <ArrowIcon size={16} />
                </span>
              </span>
              <span className="relative flex flex-col gap-2.5">
                <b className="font-display text-[clamp(26px,2.6vw,36px)] leading-none font-semibold tracking-[-0.055em]">{o.name}</b>
                {look ? <span className="text-[14px] leading-snug text-paper/80">{look.line}</span> : null}
                {look ? (
                  <span className="flex flex-wrap gap-1.5 pt-1">
                    {look.tags.map((t) => (
                      <span key={t} className="rounded-chip border border-paper/25 px-2.5 py-1 text-[11.5px] font-semibold text-paper/90 transition-colors duration-300 group-hover:border-lime/60">{t}</span>
                    ))}
                  </span>
                ) : null}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
