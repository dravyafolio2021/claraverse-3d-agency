import Link from 'next/link';
import { ArrowIcon, Wordmark } from '@/components/brand';
import { contact, industries, industryHref, serviceHref, socials } from '@/lib/site-data';
import { SOCIAL_ICONS } from './social-icons';
import { StartProjectButton } from './lead-drawer';

const heading = 'm-0 mb-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#6b7766] uppercase';
const link = 'text-[14px] leading-snug text-muted no-underline transition-colors hover:text-ink';

/** Footer link columns: one heading each, short labels, five links or so. */
const COLUMNS: { title: string; items: [string, string][] }[] = [
  {
    title: 'Build',
    items: [
      ['3D Shopify stores', serviceHref('3d-shopify-stores')],
      ['Shopify Plus', serviceHref('shopify-plus')],
      ['Custom theme', serviceHref('store-design')],
      ['Custom apps', serviceHref('custom-apps')],
      ['Headless', serviceHref('headless-hydrogen')],
      ['Migrate to Shopify', serviceHref('migrate-to-shopify')],
    ],
  },
  {
    title: 'AI & systems',
    items: [
      ['AI agent team', serviceHref('ai-agents')],
      ['AI commerce', serviceHref('ai-commerce')],
      ['ERP integration', serviceHref('erp-integration')],
      ['CRM integration', serviceHref('crm-integration')],
    ],
  },
  {
    title: 'Grow',
    items: [
      ['Conversion', serviceHref('conversion-optimisation')],
      ['Shopify SEO', serviceHref('shopify-seo')],
      ['Performance ads', serviceHref('performance-marketing')],
      ['Speed', serviceHref('speed-optimisation')],
      ['Consulting', serviceHref('shopify-consulting')],
      ['Maintenance', serviceHref('store-maintenance')],
    ],
  },
  { title: 'Industries', items: industries.map((i) => [i.name, industryHref(i.slug)] as [string, string]) },
  {
    title: 'Company',
    items: [
      ['About', '/about'],
      ['Work', '/work'],
      ['Blog', '/blog'],
      ['Plan calculator', '/tools/shopify-plan-calculator'],
      ['Contact', '/contact'],
    ],
  },
];

export function SiteFooter({ cta = true }: { cta?: boolean }) {
  return (
    <footer className="relative mt-24 overflow-hidden bg-[linear-gradient(180deg,#f7f8f4_0%,#f2f6ea_55%,#e6f0d4_100%)] md:mt-40">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[10%] -bottom-40 h-90 bg-[radial-gradient(60%_100%_at_30%_100%,rgba(128,191,36,0.22),transparent_70%),radial-gradient(50%_90%_at_85%_100%,rgba(203,255,101,0.35),transparent_70%)]" />
      <div className="relative mx-auto flex max-w-(--container-page) flex-col gap-16 gutter pt-[clamp(56px,7vw,104px)] pb-7 md:gap-24">
        {cta && (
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
        )}

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.5fr)_repeat(5,minmax(0,1fr))]">
          <div className="col-span-2 flex min-w-0 flex-col items-start gap-4 sm:col-span-3 lg:col-span-1">
            <Wordmark className="text-[24px]" />
            <p className="m-0 max-w-[280px] text-[14px] leading-relaxed text-muted">3D Shopify stores and the AI team that runs them.</p>
            <a href={`mailto:${contact.email}`} className="text-[14px] font-semibold text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ink">
              {contact.email}
            </a>
            {socials.length > 0 && (
              <ul className="m-0 mt-2 flex list-none gap-2 p-0">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Claraverse on ${s.label}`} className="flex size-10 items-center justify-center rounded-full border border-ink/10 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-lime">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d={SOCIAL_ICONS[s.icon]} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* Phones: one collapsible group per column */}
          <div className="col-span-2 border-t border-ink/10 sm:hidden">
            {COLUMNS.map((c) => (
              <details key={c.title} className="group border-b border-ink/10">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
                  <span className="text-[12px] font-semibold tracking-[0.14em] text-[#6b7766] uppercase">{c.title}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" className="text-ink transition-transform duration-300 group-open:rotate-45">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <nav aria-label={c.title} className="flex flex-col gap-3 pb-5">
                  {c.items.map(([label, href]) => (
                    <Link key={href} href={href} className={link}>
                      {label}
                    </Link>
                  ))}
                </nav>
              </details>
            ))}
          </div>
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={c.title} className="hidden min-w-0 flex-col gap-2.5 sm:flex">
              <p className={heading}>{c.title}</p>
              {c.items.map(([label, href]) => (
                <Link key={href} href={href} className={link}>
                  {label}
                </Link>
              ))}
            </nav>
          ))}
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
