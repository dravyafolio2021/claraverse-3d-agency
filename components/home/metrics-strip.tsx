import Link from 'next/link';
import { getArticles, getGuides } from '@/lib/cora-server';
import { industries } from '@/lib/site-data';

/** Original mint metrics band, populated from public workspace records and the site's actual industry/market navigation.
 *  Do not expose internal CRM data or invent client performance figures. */
export async function MetricsStrip() {
  const [articles, guides] = await Promise.all([getArticles(), getGuides()]);
  const metrics = [
    { value: articles.length, label: 'Published insights', href: '/blog' },
    { value: industries.length, label: 'Industry specialisms', href: '#industries' },
    { value: guides.length, label: 'Published playbooks', href: '/resources/guides' },
    { value: 3, label: 'Core markets', href: '#markets' },
  ];
  return (
    <section aria-label="Explore our expertise" className="gutter mx-auto mt-[clamp(40px,6vw,72px)] max-w-page">
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-[28px] bg-[#EEF5E2] px-[clamp(20px,3vw,40px)] py-[clamp(24px,3.5vw,36px)] md:grid-cols-4 md:gap-6">
        {metrics.map(metric => (
          <Link key={metric.label} href={metric.href} className="group flex min-w-0 flex-col gap-1.5 border-l border-[#C9D9B0] py-1 pl-3 text-ink no-underline sm:pl-5">
            <span className="font-display text-[clamp(30px,4.4vw,56px)] leading-none font-medium tracking-[-0.06em] group-hover:text-forest">{metric.value}</span>
            <span className="text-[12px] leading-snug font-medium text-[#4F5B4B] sm:text-[13px]">{metric.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
