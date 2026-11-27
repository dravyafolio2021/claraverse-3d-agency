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
      <section aria-label="Our work" className="gutter mx-auto max-w-page pt-[clamp(12px,2vw,24px)]">
        <div className="relative isolate overflow-hidden rounded-panel bg-[#071208] text-paper">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/work/photos/hero.webp" alt="" width={1600} height={900} fetchPriority="high" className="absolute inset-x-0 top-0 -z-10 h-[62%] w-full object-cover object-[78%_60%] md:inset-0 md:h-full" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#071208_40%,rgba(7,18,8,.6)_56%,transparent_72%)] md:bg-[linear-gradient(to_right,rgba(7,18,8,.92)_26%,rgba(7,18,8,.6)_48%,transparent_68%)]" />
          <div className="flex min-h-[clamp(560px,78svh,680px)] flex-col justify-end gap-[clamp(28px,4vw,48px)] p-[clamp(22px,4.5vw,64px)] md:min-h-[clamp(480px,64svh,620px)] md:justify-center">
            <div className="flex max-w-[700px] flex-col gap-5">
              <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">OUR WORK</p>
              <h1 className="m-0 font-display text-[clamp(38px,4.2vw,58px)] leading-[0.98] font-semibold tracking-[-0.065em]">
                Stores we’ve built <br className="hidden md:block" />
                <span className="text-[#A8C79A]">and grown.</span>
              </h1>
              <p className="m-0 max-w-[460px] text-[clamp(15px,1.3vw,17px)] leading-relaxed text-paper/75">Real client stores we design, build and run, and the concept stores where we test new ideas first.</p>
            </div>
            <dl className="m-0 grid max-w-[520px] grid-cols-3 border-t border-white/15 pt-5">
              {[[clients, 'Client stores'], [concepts, 'Concept stores'], ['5', 'Categories']].map(([n, l], i) => (
                <div key={l} className={`flex flex-col gap-1 ${i ? 'border-l border-white/15 pl-[clamp(14px,2.5vw,28px)]' : ''}`}>
                  <dt className="order-2 text-[12px] text-paper/60">{l}</dt>
                  <dd className="m-0 font-display text-[clamp(28px,3vw,40px)] leading-none font-semibold tracking-[-0.05em] text-lime">{n}</dd>
                </div>
              ))}
            </dl>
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
