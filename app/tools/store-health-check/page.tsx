import type { Metadata } from 'next';
import { PageShell } from '@/components/site/page-shell';
import { HealthCheck } from '@/components/tools/health-check';

export const metadata: Metadata = {
  title: 'E-commerce health check: score your D2C business | Claraverse',
  description: 'An interactive checklist for running a D2C business in India or the US: store, checkout, shipping, marketing, support, operations, compliance and numbers. Score yourself and see your top fixes.',
  alternates: { canonical: '/tools/store-health-check' },
};

export default function HealthCheckPage() {
  return (
    <PageShell footerCta={false}>
      <section className="gutter mx-auto flex max-w-page flex-wrap items-end justify-between gap-x-12 gap-y-3 pt-[clamp(32px,5vw,64px)]">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">FREE TOOL</p>
          <h1 className="m-0 font-display text-[clamp(30px,3.6vw,48px)] leading-[1] font-semibold tracking-[-0.06em]">
            E-commerce <span className="text-sage">health check.</span>
          </h1>
        </div>
        <p className="m-0 max-w-[460px] text-[15px] leading-relaxed text-muted">Tick off what your business already does well. Your score, level and top fixes update as you go, for India or the US.</p>
      </section>
      <section className="gutter mx-auto max-w-page pt-[clamp(24px,3vw,40px)] pb-[clamp(40px,5vw,72px)]">
        <HealthCheck />
      </section>
    </PageShell>
  );
}
