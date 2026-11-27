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
    <PageShell>
      <section className="gutter mx-auto grid max-w-page items-end gap-x-14 gap-y-5 pt-[clamp(56px,8vw,96px)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-[18px]">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">FREE TOOL</p>
          <h1 className="m-0 font-display text-[clamp(40px,5vw,64px)] leading-[0.98] font-semibold tracking-[-0.065em]">
            Shopify plan <br className="hidden sm:block" />
            <span className="text-sage">calculator.</span>
          </h1>
        </div>
        <p className="m-0 mb-2 text-[17px] leading-relaxed text-muted">Which plan pays off at your revenue: Basic, Grow, Advanced or Plus? Enter your numbers and see the real monthly cost, fees included.</p>
      </section>

      <section className="gutter mx-auto max-w-page pt-[clamp(36px,5vw,56px)]">
        <PlanCalculator />
      </section>

      <section className="gutter mx-auto max-w-page pt-[clamp(72px,9vw,112px)]">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-panel bg-mint p-[clamp(28px,5vw,56px)]">
          <div className="flex max-w-[640px] flex-col gap-3">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">NEED A SECOND OPINION?</p>
            <h2 className="m-0 font-display text-[clamp(26px,3.4vw,40px)] leading-[1.05] font-semibold tracking-[-0.055em]">We’ll pick the right plan and set it up properly.</h2>
          </div>
          <StartProjectButton source="plan-calculator" className="inline-flex min-h-14 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-7 text-[15px] font-semibold text-paper">
            Talk to us <ArrowIcon className="text-lime" />
          </StartProjectButton>
        </div>
      </section>
    </PageShell>
  );
}
