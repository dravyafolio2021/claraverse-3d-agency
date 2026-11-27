import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site/page-shell';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { ArrowIcon } from '@/components/brand';
import { AboutExperience, MarketSplit } from '@/components/about/about-experience';
import { clients } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'About Claraverse | A 3D, agentic Shopify studio',
  description: 'Claraverse is a 3D, agentic Shopify studio. Design, engineering, growth and AI under one roof for D2C brands in India, the US and Europe.',
  alternates: { canonical: '/about' },
};

const MODELS = [
  { t: 'Fixed-price project', w: 'New stores, redesigns, migrations', d: 'One scope and one price, agreed before we start. You see the store every week until launch.' },
  { t: 'Growth retainer', w: 'Conversion, ads, email, SEO', d: 'A monthly team working on your numbers, with a review against them every month.' },
  { t: 'Agentic operations', w: 'Your AI agent team, run by us', d: 'Agents for catalogue, support, stock and reports, set up and supervised by our team.' },
];

export default function AboutPage() {
  return (
    <PageShell footerCta={false}>
      <AboutExperience />

      <section aria-label="Team" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,152px)]">
        <div className="flex flex-col gap-4">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">THE TEAM</p>
          <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            People who own the result. <span className="text-sage">Agents who do the busywork.</span>
          </h2>
        </div>
        <div className="mt-[clamp(28px,4vw,48px)] grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <article className="relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[24px] p-5 text-paper lg:col-span-2" style={{ background: 'radial-gradient(90% 80% at 70% 20%, #1E3A16, #071009 75%)' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team-dravya.webp" alt="Dravya Bansal" width={1000} height={1350} className="absolute right-0 bottom-0 h-[105%] w-auto max-w-none [mask-image:linear-gradient(#000_70%,transparent)]" />
            <div className="relative flex max-w-[55%] flex-col gap-1">
              <b className="font-display text-[24px] font-semibold tracking-[-0.05em]">Dravya Bansal</b>
              <span className="text-[11px] font-semibold tracking-[0.16em] text-lime uppercase">Founder</span>
              <p className="m-0 mt-2 text-[14px] leading-relaxed text-subtle">Started Claraverse in Mumbai in 2023.</p>
            </div>
          </article>
          <article className="flex min-h-[340px] flex-col justify-between rounded-[24px] border border-line bg-surface p-5">
            <span className="flex size-16 items-center justify-center rounded-full bg-lime font-display text-[22px] font-semibold text-ink">S</span>
            <div className="flex flex-col gap-1">
              <b className="font-display text-[22px] font-semibold tracking-[-0.05em]">Shruti</b>
              <span className="text-[11px] font-semibold tracking-[0.16em] text-forest uppercase">Co-founder</span>
            </div>
          </article>
          <article className="flex min-h-[340px] flex-col justify-between gap-6 rounded-[24px] border border-line bg-mint p-5">
            <span className="flex -space-x-3">
              {['cmo', 'coo', 'cxo', 'cfo', 'cto'].map((id) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={id} src={`/agents/${id}.jpg`} alt="" width={48} height={48} className="size-12 rounded-full border-2 border-mint object-cover" />
              ))}
            </span>
            <div className="flex flex-col gap-1.5">
              <b className="font-display text-[22px] font-semibold tracking-[-0.05em]">Specialists + AI agents</b>
              <p className="m-0 text-[14px] leading-relaxed text-muted">Designers and Shopify engineers in-house, growth specialists from trusted partners, and five AI agents for the daily running.</p>
            </div>
          </article>
        </div>
      </section>

      <section aria-label="Where we work" className="gutter mx-auto grid max-w-page gap-12 pt-[clamp(88px,11vw,152px)] lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-4">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">04 · BUILT IN INDIA, FOR THE WORLD</p>
          <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
            One studio. <span className="text-sage">Brands on three continents.</span>
          </h2>
          <p className="m-0 max-w-[460px] text-[16px] leading-relaxed text-muted">Design, engineering, growth and AI under one roof, working on your time zone.</p>
        </div>
        <MarketSplit />
      </section>

      <section aria-label="Clients" className="gutter mx-auto max-w-page pt-[clamp(72px,9vw,120px)]">
        <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">THEY TRUSTED US</p>
        <ul className="m-0 mt-6 grid list-none grid-cols-2 p-0 lg:grid-cols-4">
          {clients.map((c) => (
            <li key={c.name} className={`flex h-28 items-center justify-center border-t border-line text-[#5B6457] ${c.style}`}>
              {c.name}
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Ways to work with us" className="gutter mx-auto max-w-page pt-[clamp(72px,9vw,120px)]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="flex flex-col gap-4">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">WAYS TO WORK WITH US</p>
            <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
              Clear on time and budget. <span className="text-sage">From day one.</span>
            </h2>
          </div>
          <div className="border-t border-line">
            {MODELS.map((m, i) => (
              <details key={m.t} className="group border-b border-line" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center gap-5 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-[13px] font-semibold text-sage">0{i + 1}</span>
                  <span className="flex flex-1 flex-col gap-1">
                    <b className="font-display text-[clamp(19px,2vw,24px)] font-semibold tracking-[-0.045em]">{m.t}</b>
                    <span className="text-[14px] text-muted">{m.w}</span>
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line transition-[transform,background] duration-300 group-open:rotate-45 group-open:bg-lime">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </summary>
                <p className="m-0 max-w-[520px] pb-6 pl-[38px] text-[15px] leading-relaxed text-muted">{m.d}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Start a project" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,152px)]">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">YOUR STORE, NEXT</p>
          <h2 className="m-0 font-display text-[clamp(30px,4.6vw,60px)] leading-[1.02] font-semibold tracking-[-0.06em]">
            Tell us about your store. <br className="hidden md:block" />
            <span className="text-sage">We will show you what it can become.</span>
          </h2>
          <p className="m-0 text-[16px] text-muted">A Claraverse lead replies within one working day.</p>
          <div className="mt-1 flex flex-wrap justify-center gap-2.5">
            <StartProjectButton source="about" className="inline-flex min-h-[54px] cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-[26px] text-[15px] font-semibold text-paper">
              Start a project <ArrowIcon className="text-lime" />
            </StartProjectButton>
            <Link href="/work" className="inline-flex min-h-[54px] items-center rounded-chip border border-line bg-surface px-6 text-[15px] font-semibold text-ink no-underline hover:border-ink">
              See our work
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
