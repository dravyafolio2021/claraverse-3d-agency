import { LeadDrawerProvider } from './lead-drawer';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { SmoothScroll } from './smooth-scroll';

/** Header, footer and the project drawer around every page on the new site. */
export function PageShell({ children, footerCta = true }: { children: React.ReactNode; footerCta?: boolean }) {
  return (
    <LeadDrawerProvider>
      <div className="min-h-svh bg-paper font-sans text-ink">
        <SmoothScroll />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter cta={footerCta} />
      </div>
    </LeadDrawerProvider>
  );
}
