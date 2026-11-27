import type { Metadata } from 'next';
import { ArrowIcon } from '@/components/brand';
import { PageShell } from '@/components/site/page-shell';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { WorkGrid } from '@/components/work/work-grid';
import '@/components/work/work.css';

export const metadata: Metadata = {
  title: 'Our work | Shopify stores by Claraverse',
  description: 'Shopify stores Claraverse has built and grown for D2C brands, plus the concept stores where we test new ideas.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <PageShell>
      <section className="gutter mx-auto flex max-w-page flex-col gap-5 pt-[clamp(56px,8vw,104px)]">
        <div className="flex flex-col gap-[18px]">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">OUR WORK</p>
          <h1 className="m-0 font-display text-[clamp(40px,6vw,76px)] leading-[0.98] font-semibold tracking-[-0.065em]">
            Stores we’ve built{' '}
            <span className="text-sage">and grown.</span>
          </h1>
        </div>
        <p className="m-0 max-w-[620px] text-[17px] leading-relaxed text-muted">Delightful design, precise development and AI that keeps the store working. Client projects and the concept stores where we test new ideas.</p>
      </section>

      <section className="gutter mx-auto max-w-page pt-[clamp(36px,5vw,56px)]">
        <WorkGrid />
      </section>

      <section className="gutter mx-auto max-w-page pt-[clamp(72px,9vw,120px)]">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-panel bg-ink p-[clamp(32px,5vw,64px)] text-paper">
          <div className="flex max-w-[640px] flex-col gap-3">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">YOUR STORE NEXT</p>
            <h2 className="m-0 font-display text-[clamp(28px,4vw,46px)] leading-[1.04] font-semibold tracking-[-0.055em]">Let’s talk about your next project.</h2>
          </div>
          <StartProjectButton source="work" className="inline-flex min-h-14 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-lime px-7 text-[15px] font-bold text-ink">
            Start a project <ArrowIcon />
          </StartProjectButton>
        </div>
      </section>
    </PageShell>
  );
}
