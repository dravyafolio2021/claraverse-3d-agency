import type { Metadata } from 'next';
import { ArrowIcon } from '@/components/brand';
import { PageShell } from '@/components/site/page-shell';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { WorkGrid } from '@/components/work/work-grid';
import { projects } from '@/lib/projects';

const clients = String(projects.filter((p) => p.kind === 'client').length);
const concepts = String(projects.filter((p) => p.kind === 'concept').length);
import '@/components/work/work.css';

export const metadata: Metadata = {
  title: 'Our work | Shopify stores by Claraverse',
  description: 'Shopify stores Claraverse has built and grown for D2C brands, plus the concept stores where we test new ideas.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <PageShell footerCta={false}>
      <section aria-label="Our work" className="gutter mx-auto grid max-w-page items-end gap-8 pt-[clamp(56px,7vw,96px)] lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col gap-5">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">OUR WORK</p>
          <h1 className="m-0 font-display text-[clamp(40px,5vw,68px)] leading-[0.98] font-semibold tracking-[-0.065em]">
            Stores we’ve built <br className="hidden sm:block" />
            <span className="text-sage">and grown.</span>
          </h1>
        </div>
        <div className="flex flex-col gap-5 pb-2">
          <p className="m-0 text-[17px] leading-relaxed text-muted">Real client stores we design, build and run, and the concept stores where we test new ideas first.</p>
          <div className="flex flex-wrap gap-2">
            {[[clients, 'client stores'], [concepts, 'concept stores'], ['5', 'categories']].map(([n, l]) => (
              <span key={l} className="inline-flex items-baseline gap-1.5 rounded-chip border border-line bg-surface px-4 py-2 text-[13px] text-muted">
                <b className="font-display text-[18px] tracking-[-0.04em] text-ink">{n}</b> {l}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Client work" className="gutter mx-auto max-w-page pt-[clamp(56px,7vw,96px)]">
        <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div className="flex flex-col gap-4">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">01 · CLIENT WORK</p>
            <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
              Brands we build for. <span className="text-sage">And keep growing.</span>
            </h2>
          </div>
        </div>
        <WorkGrid kind="client" />
      </section>

      <section aria-label="Concept stores" className="gutter mx-auto max-w-page pt-[clamp(96px,12vw,160px)]">
        <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div className="flex flex-col gap-4">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">02 · CONCEPT STORES</p>
            <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
              Where we try ideas <span className="text-sage">before clients need them.</span>
            </h2>
          </div>
          <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-muted">Our own stores for each category we serve. Not client work, and labelled that way.</p>
        </div>
        <WorkGrid kind="concept" />
      </section>

      <section aria-label="Start a project" className="gutter mx-auto max-w-page pt-[clamp(96px,12vw,160px)]">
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
