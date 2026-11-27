import type { Metadata } from 'next';
import { ArrowIcon } from '@/components/brand';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { PageShell } from '@/components/site/page-shell';
import { PlanCalculator } from '@/components/tools/plan-calculator';

export const metadata: Metadata = {
  title: 'Shopify plan calculator: Basic, Grow, Advanced or Plus | Claraverse',
  description: 'Enter your revenue and order value to see the real monthly cost of each Shopify plan, fees included, in INR, USD or EUR.',
  alternates: { canonical: '/tools/shopify-plan-calculator' },
};

export default function CalculatorPage() {
  return (
    <PageShell footerCta={false}>
      <section className="gutter mx-auto flex max-w-page flex-wrap items-end justify-between gap-x-12 gap-y-3 pt-[clamp(32px,5vw,64px)]">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">FREE TOOL</p>
          <h1 className="m-0 font-display text-[clamp(30px,3.6vw,48px)] leading-[1] font-semibold tracking-[-0.06em]">
            Shopify plan <span className="text-sage">calculator.</span>
          </h1>
        </div>
        <p className="m-0 max-w-[440px] text-[15px] leading-relaxed text-muted">Basic, Grow, Advanced or Plus? See the real monthly cost at your revenue, fees included.</p>
      </section>

      <section className="gutter mx-auto max-w-page pt-[clamp(24px,3vw,40px)]">
        <PlanCalculator />
      </section>

      <section className="gutter mx-auto max-w-page pt-[clamp(56px,7vw,96px)]">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-card bg-mint px-[clamp(20px,3vw,36px)] py-[clamp(20px,2.5vw,28px)]">
          <div className="flex flex-col gap-1">
            <p className="m-0 font-display text-[clamp(19px,2vw,24px)] leading-tight font-semibold tracking-[-0.045em]">Not sure which plan fits?</p>
            <p className="m-0 text-[14px] text-muted">We’ll pick the right one and set it up properly.</p>
          </div>
          <StartProjectButton source="plan-calculator" className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[14px] font-semibold text-paper">
            Talk to us <ArrowIcon className="text-lime" />
          </StartProjectButton>
        </div>
      </section>
    </PageShell>
  );
}
