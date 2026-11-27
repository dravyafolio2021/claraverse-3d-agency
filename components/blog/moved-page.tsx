import Link from 'next/link';
import { ArrowIcon } from '@/components/brand';
import { PageShell } from '@/components/site/page-shell';

/** A page that has moved into the journal: forwards straight away, with a link in case it doesn't. */
export function MovedPage({ to, title }: { to: string; title: string }) {
  return (
    <PageShell footerCta={false}>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <section className="gutter mx-auto flex max-w-page flex-col items-start gap-4 py-[clamp(64px,10vw,140px)]">
        <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">THIS GUIDE HAS MOVED</p>
        <h1 className="m-0 font-display text-[clamp(28px,3.4vw,44px)] leading-[1.05] font-semibold tracking-[-0.055em]">{title}</h1>
        <Link href={to} className="inline-flex items-center gap-2 font-semibold text-forest no-underline hover:text-ink">
          Read it in the journal <ArrowIcon size={14} />
        </Link>
      </section>
    </PageShell>
  );
}
