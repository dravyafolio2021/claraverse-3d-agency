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
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="flex flex-col gap-4">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">04 · THE TEAM</p>
            <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
              People who own the result. <br className="hidden md:block" />
              <span className="text-sage">Agents who do the busywork.</span>
            </h2>
          </div>
          <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-muted">Designers and Shopify engineers in-house, growth specialists from trusted partners, and five AI agents for the daily running.</p>
        </div>

        <div className="mt-[clamp(28px,4vw,48px)] grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          {/* founder */}
          <article className="relative min-h-[460px] overflow-hidden rounded-[28px] text-paper lg:min-h-[560px]" style={{ background: 'radial-gradient(80% 70% at 62% 30%, #2A4A1E, #0A160C 70%)' }}>
            <span aria-hidden="true" className="pointer-events-none absolute -top-6 left-6 font-display text-[clamp(120px,18vw,260px)] leading-none font-semibold tracking-[-0.08em] text-paper/[0.05] select-none">2023</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/team-dravya-portrait.webp" alt="Dravya Bansal" width={900} height={1031} className="absolute right-[-4%] bottom-0 h-[92%] w-auto max-w-none [mask-image:linear-gradient(#000_75%,transparent)]" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-[#071009] via-[#071009]/70 to-transparent p-[clamp(20px,3vw,36px)] pt-24">
              <span className="self-start rounded-chip bg-lime px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] text-ink uppercase">Founder</span>
              <b className="font-display text-[clamp(28px,3.4vw,44px)] leading-none font-semibold tracking-[-0.055em]">Dravya Bansal</b>
              <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-subtle">Started Claraverse in Mumbai in 2023.</p>
            </div>
          </article>

          <div className="grid gap-4">
            {/* co-founder */}
            <article className="flex min-h-[200px] items-end justify-between gap-4 rounded-[28px] border border-line bg-surface p-[clamp(20px,2.4vw,28px)]">
              <div className="flex flex-col gap-1.5">
                <span className="self-start rounded-chip bg-mint px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] text-forest uppercase">Co-founder</span>
                <b className="font-display text-[clamp(24px,2.6vw,32px)] leading-none font-semibold tracking-[-0.05em]">Shruti</b>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/team-shruti.webp" alt="Shruti" width={700} height={875} className="size-[clamp(72px,7vw,96px)] shrink-0 rounded-full bg-mint object-cover object-top ring-4 ring-mint" />
            </article>

            {/* AI team */}
            <article className="flex flex-col gap-5 rounded-[28px] bg-ink p-[clamp(20px,2.4vw,28px)] text-paper">
              <div className="flex items-baseline justify-between gap-3">
                <b className="font-display text-[clamp(22px,2.4vw,28px)] leading-none font-semibold tracking-[-0.05em]">The AI team</b>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-lime"><span className="size-1.5 rounded-full bg-lime" /> Always on</span>
              </div>
              <ul className="m-0 grid list-none grid-cols-5 gap-2 p-0">
                {[['cmo', 'CMO', 'Ads'], ['coo', 'COO', 'Stock'], ['cxo', 'CXO', 'Support'], ['cfo', 'CFO', 'Margin'], ['cto', 'CTO', 'Speed']].map(([id, role, job]) => (
                  <li key={id} className="flex flex-col items-center gap-1.5 text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/agents/${id}.jpg?v=2`} alt="" width={96} height={96} className="aspect-square w-full max-w-[84px] rounded-[18px] object-cover" />
                    <b className="text-[12px]">AI {role}</b>
                    <span className="text-[11px] text-subtle">{job}</span>
                  </li>
                ))}
              </ul>
              <p className="m-0 text-[14px] leading-relaxed text-subtle">They work around the clock and ask before anything that matters.</p>
            </article>
          </div>
        </div>
      </section>

      <section aria-label="Where we work" className="gutter mx-auto flex max-w-page flex-col gap-[clamp(36px,5vw,64px)] pt-[clamp(96px,12vw,168px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="flex flex-col gap-4">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">05 · BUILT IN INDIA, FOR THE WORLD</p>
            <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.04] font-semibold tracking-[-0.055em]">
              One studio. <span className="text-sage">Clients on three continents.</span>
            </h2>
          </div>
          <p className="m-0 max-w-[320px] text-[15px] leading-relaxed text-muted">Design, engineering, growth and AI under one roof.</p>
        </div>
        <MarketSplit />
      </section>

      <section aria-label="Clients" className="gutter mx-auto max-w-page pt-[clamp(88px,11vw,144px)]">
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
