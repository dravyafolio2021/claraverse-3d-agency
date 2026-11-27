import Link from 'next/link';
import { ArrowIcon, Wordmark } from '@/components/brand';
import { contact, industries, industryHref, serviceHref, servicesIn, type ServiceGroup } from '@/lib/site-data';
import { StartProjectButton } from './lead-drawer';

const heading = 'm-0 mb-1 text-[11px] font-semibold tracking-[0.14em] text-[#6b7766] uppercase';
const link = 'text-[14px] leading-snug text-muted no-underline transition-colors hover:text-ink';

type Item = { label: string; href: string };
const svc = (g: ServiceGroup): Item[] => servicesIn(g).map((s) => ({ label: s.name, href: serviceHref(s.slug) }));

/** Footer link columns. Each column stacks one or more groups. */
const COLUMNS: { title: string; items: Item[] }[][] = [
  [
    { title: 'Build', items: svc('Build') },
    { title: 'Migrate', items: svc('Migrate') },
  ],
  [
    { title: 'AI & automation', items: svc('Automate') },
    { title: 'Integrations', items: svc('Integrate') },
  ],
  [{ title: 'Grow & care', items: svc('Grow & care') }],
  [
    { title: 'Industries', items: industries.map((i) => ({ label: i.name, href: industryHref(i.slug) })) },
    {
      title: 'Company',
      items: [
        { label: 'About', href: '/about' },
        { label: 'Work', href: '/work' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Resources',
      items: [
        { label: 'Blog', href: '/blog' },
        { label: 'Shopify plan calculator', href: '/tools/shopify-plan-calculator' },
      ],
    },
  ],
];

const EXPERTISE = ['3D & WebGL', 'Agentic commerce', 'Shopify Plus', 'Headless', 'CRO', 'Performance ads'];

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-[linear-gradient(180deg,#f7f8f4_0%,#f2f6ea_55%,#e6f0d4_100%)] md:mt-40">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[10%] -bottom-40 h-90 bg-[radial-gradient(60%_100%_at_30%_100%,rgba(128,191,36,0.22),transparent_70%),radial-gradient(50%_90%_at_85%_100%,rgba(203,255,101,0.35),transparent_70%)]" />
      <div className="relative mx-auto flex max-w-(--container-page) flex-col gap-16 gutter pt-[clamp(56px,7vw,104px)] pb-7 md:gap-24">
        <div className="flex flex-col items-center gap-4.5 text-center">
          <h2 className="m-0 font-display text-[clamp(32px,5vw,60px)] leading-[1.02] font-semibold tracking-[-0.06em]">
            Built in 3D.
            <br />
            <span className="text-[#3f7a2c]">Run by your AI team.</span>
          </h2>
          <p className="m-0 text-[clamp(16px,1.8vw,19px)] text-muted">One team for your store, your growth and your agents.</p>
          <div className="mt-1.5 flex flex-wrap justify-center gap-3">
            <StartProjectButton source="footer" className="inline-flex min-h-13.5 items-center gap-2.5 rounded-tile bg-ink px-6.5 text-base font-semibold text-paper">
              Start a project <ArrowIcon className="text-lime" />
            </StartProjectButton>
            <Link href="/contact" className="inline-flex min-h-13.5 items-center gap-2.5 rounded-tile border border-line bg-surface px-6 text-base font-semibold">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#244A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
                <path d="M3.5 10h17M8 3v4M16 3v4" />
              </svg>
              Book a call
            </Link>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)] lg:gap-16">
          <div className="flex min-w-0 flex-col gap-4">
            <Wordmark className="text-[26px]" />
            <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-muted">A 3D, agentic Shopify studio. We build immersive stores and the AI team that runs them.</p>
            <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center self-start rounded-chip border border-line bg-surface px-4 text-sm font-semibold no-underline">
              {contact.email}
            </a>
            <div className="mt-3 flex flex-col gap-2">
              <p className={heading}>Expertise</p>
              <ul className="m-0 flex max-w-[340px] list-none flex-wrap gap-1.5 p-0">
                {EXPERTISE.map((e) => (
                  <li key={e} className="rounded-chip border border-ink/10 px-2.5 py-1 text-[12px] font-semibold text-forest">
                    {e}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-1 flex flex-col gap-1.5">
              <p className={heading}>Where we work</p>
              <p className="m-0 text-[14px] text-muted">India · United States · Europe</p>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {COLUMNS.map((col, i) => (
              <div key={i} className="flex min-w-0 flex-col gap-8">
                {col.map((g) => (
                  <div key={g.title} className="flex flex-col gap-2">
                    <p className={heading}>{g.title}</p>
                    {g.items.map((it) => (
                      <Link key={it.href} href={it.href} className={link}>
                        {it.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-ink/10 pt-5.5 text-sm text-[#6b7766]">
          <span>© {new Date().getFullYear()} Claraverse · Made in India</span>
          <span className="flex gap-5.5">
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
