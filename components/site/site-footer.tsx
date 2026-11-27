import Link from 'next/link';
import { ArrowIcon, Wordmark } from '@/components/brand';
import { contact, industries, industryHref, serviceHref, services } from '@/lib/site-data';
import { StartProjectButton } from './lead-drawer';

const heading = 'm-0 text-[12px] font-semibold tracking-[0.14em] text-[#6b7766] uppercase';
const link = 'text-[16px] text-muted hover:text-ink';

const featured = ['3d-shopify-stores', 'ai-agents', 'conversion-optimisation', 'shopify-plus'];

export function SiteFooter() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-[linear-gradient(180deg,#f7f8f4_0%,#f2f6ea_55%,#e6f0d4_100%)] md:mt-36">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[10%] -bottom-40 h-90 bg-[radial-gradient(60%_100%_at_30%_100%,rgba(128,191,36,0.22),transparent_70%),radial-gradient(50%_90%_at_85%_100%,rgba(203,255,101,0.35),transparent_70%)]" />
      <div className="relative mx-auto flex max-w-(--container-page) flex-col gap-12 gutter pb-7 md:gap-20">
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

        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="flex min-w-0 flex-col gap-4">
            <Wordmark className="text-[26px]" />
            <p className="m-0 max-w-[360px] text-[15px] leading-relaxed text-muted">A 3D, agentic Shopify studio. We build immersive stores and the AI team that runs them, for brands in India, the US and Europe.</p>
            <div className="flex flex-wrap gap-2">
              <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center rounded-chip border border-line bg-surface px-4 text-sm font-semibold">
                {contact.email}
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-3.5">
            <p className={heading}>Services</p>
            {featured.map((slug) => {
              const s = services.find((x) => x.slug === slug)!;
              return (
                <Link key={slug} href={serviceHref(slug)} className={link}>
                  {s.name}
                </Link>
              );
            })}
          </div>
          <div className="flex flex-col gap-3.5">
            <p className={heading}>Built for</p>
            {industries.map((i) => (
              <Link key={i.slug} href={industryHref(i.slug)} className={link}>
                {i.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-3.5">
            <p className={heading}>Company</p>
            <Link href="/work" className={link}>
              Work
            </Link>
            <Link href="/about" className={link}>
              About
            </Link>
            <Link href="/insights" className={link}>
              Blog
            </Link>
            <Link href="/contact" className={link}>
              Contact
            </Link>
          </div>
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
