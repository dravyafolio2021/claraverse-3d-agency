'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Eyebrow } from '@/components/about/about-experience';
import { ArrowIcon } from '@/components/brand';
import { Audit, Check, Questions } from '@/components/industries/industry-kit';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { WorkCard } from '@/components/work/work-grid';
import type { Project } from '@/lib/projects';
import { serviceHref } from '@/lib/site-data';
import { cn } from '@/lib/utils';
import '@/components/about/about-exp.css';
import '@/components/industries/industry-exp.css';

const wrap = 'gutter mx-auto max-w-page';
const gap = 'pt-[clamp(80px,10vw,128px)]';
const H2 = 'm-0 font-display text-[clamp(26px,3.2vw,44px)] leading-[1.03] font-semibold tracking-[-0.055em] text-balance';

/* ---------- Hero ---------- */

const JUMPS = [
  ['#overview', 'Overview'],
  ['#benefits', 'Benefits'],
  ['#why-us', 'Why us'],
  ['#services', 'Services'],
  ['#pricing', 'Pricing'],
  ['#compare', 'Compare'],
  ['#faq', 'FAQ'],
];

function PlusConsole() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]" aria-hidden="true">
      <div className="xp-float rounded-panel bg-ink p-5 text-paper shadow-[0_40px_90px_rgba(7,16,9,.25)] sm:mr-10 sm:mb-28">
        <div className="mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-[10px] bg-lime font-display text-[15px] font-bold text-ink">Y</span>
            <span className="flex flex-col leading-tight">
              <b className="text-[14px]">Your brand</b>
              <span className="text-[11px] text-subtle">Organisation · Shopify Plus</span>
            </span>
          </span>
          <span className="rounded-chip bg-white/10 px-2.5 py-1 text-[11px] font-semibold">4 stores</span>
        </div>
        <div className="flex flex-col gap-1.5">
          {[
            ['India', '₹ INR · English, Hindi', 'D2C'],
            ['United States', '$ USD · English', 'D2C'],
            ['Europe', '€ EUR · 4 languages', 'D2C'],
            ['Wholesale', 'Company pricing · Net 30', 'B2B'],
          ].map(([n, d, t]) => (
            <span key={n} className="flex items-center gap-3 rounded-[14px] bg-white/5 px-3.5 py-2.5">
              <span className="size-2 rounded-full bg-lime" />
              <span className="flex min-w-0 flex-1 flex-col leading-tight">
                <b className="text-[13.5px]">{n}</b>
                <span className="truncate text-[11.5px] text-subtle">{d}</span>
              </span>
              <span className={cn('rounded-chip px-2 py-0.5 text-[10.5px] font-bold', t === 'B2B' ? 'bg-[#F6DD92] text-ink' : 'bg-white/10 text-paper/80')}>{t}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="xp-float absolute right-0 bottom-0 hidden w-[230px] flex-col gap-2 rounded-[20px] border border-line bg-surface p-4 shadow-[0_24px_60px_rgba(7,16,9,.14)] sm:flex" style={{ animationDelay: '-2s' }}>
        <b className="text-[12px] tracking-[0.1em] text-muted">CHECKOUT</b>
        {['Gift note field', 'Pay by UPI or COD', 'Free delivery over ₹999'].map((x) => (
          <span key={x} className="flex items-center gap-2 text-[12.5px]"><span className="flex size-4 items-center justify-center rounded-full bg-mint text-forest"><Check /></span>{x}</span>
        ))}
        <span className="mt-1 rounded-chip bg-mint px-2 py-0.5 text-[10.5px] font-bold text-forest self-start">Built with Functions</span>
      </div>
      <div className="xp-float absolute -top-6 -right-4 hidden items-center gap-2 rounded-chip border border-line bg-surface px-3.5 py-2 text-[12px] font-semibold shadow-[0_14px_34px_rgba(7,16,9,.12)] sm:flex" style={{ animationDelay: '-1s' }}>
        <span className="size-2 animate-pulse rounded-full bg-leaf" /> Sale day · checkout holding steady
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section aria-label="Shopify Plus development" className={`${wrap} pt-[clamp(40px,6vw,80px)]`}>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="flex min-w-0 flex-col gap-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-sage">
            <Link href="/#services" className="text-forest no-underline hover:text-ink">Services</Link>
            <span aria-hidden="true">/</span>
            <span>Build</span>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Shopify Plus</span>
          </nav>
          <h1 className="m-0 font-display text-[clamp(36px,5.4vw,72px)] leading-[0.98] font-semibold tracking-[-0.065em] text-balance">
            Shopify Plus development, <span className="text-sage">done properly.</span>
          </h1>
          <p className="m-0 max-w-[540px] text-[clamp(15px,1.5vw,18px)] leading-relaxed text-muted">For brands that have outgrown the standard plans. We set up, migrate and build on Shopify Plus: custom checkout, B2B, stores for every market, and automation that saves your team hours.</p>
          <div className="flex flex-wrap gap-2.5">
            <StartProjectButton source="service-shopify-plus-hero" className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[14px] font-semibold text-paper">
              Book a Plus call <ArrowIcon className="text-lime" />
            </StartProjectButton>
            <a href="#signals" className="inline-flex min-h-12 items-center rounded-chip border border-ink/15 bg-surface px-5 text-[14px] font-semibold text-ink no-underline hover:border-ink">
              Do I need Plus?
            </a>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {JUMPS.map(([h, l]) => (
              <a key={h} href={h} className="sv-anc">{l}</a>
            ))}
          </div>
        </div>
        <PlusConsole />
      </div>
    </section>
  );
}

/* ---------- They trusted us ---------- */

const CLIENTS: { name: string; style: React.CSSProperties }[] = [
  { name: 'IMPERIAL KNOTS', style: { fontFamily: 'Georgia, serif', fontSize: 18, letterSpacing: '0.14em' } },
  { name: 'Weavers2Buyers', style: { fontWeight: 700, fontStyle: 'italic', fontSize: 21, letterSpacing: '-0.04em' } },
  { name: 'Pet Stories', style: { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 24 } },
];

function Trusted() {
  return (
    <section aria-label="Clients" className={`${wrap} pt-[clamp(72px,8vw,104px)]`}>
      <div className="flex flex-wrap items-center gap-x-12 gap-y-4 border-y border-line py-[22px] text-[#5B6457]">
        <span className="text-[12px] font-semibold tracking-[0.14em] text-sage">THEY TRUSTED US</span>
        {CLIENTS.map((c) => <span key={c.name} style={c.style}>{c.name}</span>)}
        <span className="text-[14px] font-semibold">and an Indian supplement brand</span>
      </div>
    </section>
  );
}

/* ---------- 01 Overview ---------- */

function Overview() {
  return (
    <section id="overview" aria-label="What is Shopify Plus" className={`${wrap} ${gap} scroll-mt-24`}>
      <div className="mb-8 flex flex-col gap-4">
        <Eyebrow>01 · WHAT IS SHOPIFY PLUS</Eyebrow>
        <h2 className={H2}>Shopify’s enterprise plan, <span className="text-sage">without the enterprise headaches.</span></h2>
      </div>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div className="flex flex-col gap-5">
          <div className="grid gap-4 text-[16px] leading-[1.7] text-muted md:grid-cols-2 md:gap-10">
            <p className="m-0">Shopify Plus is the plan for high-volume and complex brands. It runs on the same platform as every Shopify store, with more control where large brands need it: the checkout, B2B selling, extra stores and markets, automation and API access.</p>
            <p className="m-0">It is still hosted and updated by Shopify, so there are no servers to run and no upgrade projects. Your team spends its time selling, and we build the parts that make your store yours.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 self-end">
          {[
            ['Up to 9', 'free expansion stores for new regions or brands'],
            ['Unlimited', 'staff accounts, with custom roles'],
            ['Up to 10x', 'API limits on select APIs for heavy integrations'],
            ['Up to 25', 'headless storefronts on Hydrogen or your own stack'],
          ].map(([n, l], i) => (
            <div key={n} className={cn('flex flex-col gap-2 rounded-card p-5', i === 0 ? 'bg-lime' : 'border border-line bg-surface')}>
              <b className="font-display text-[clamp(21px,3vw,38px)] leading-none tracking-[-0.06em]">{n}</b>
              <span className="text-[13.5px] leading-snug text-muted">{l}</span>
            </div>
          ))}
          <span className="col-span-2 text-[12px] text-sage">From Shopify’s Plus plan details, 2026.</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- 02 Benefits ---------- */

const BENEFITS = [
  { t: 'A checkout you control', d: 'Checkout extensibility and Shopify Functions let you add fields, upsells and your own payment, delivery and discount rules, without touching core code.' },
  { t: 'Sell to businesses too', d: 'Wholesale on the same store: company accounts, a catalog and price list for each customer, payment terms, deposits and partial payments.' },
  { t: 'A store for every market', d: 'Expansion stores for each region or brand, each with its own currency, language, catalogue, checkout and theme, run from one organisation.' },
  { t: 'Ready for sale day', d: 'A checkout built for high volume, bot protection for drops, and higher API limits so apps and integrations keep up when traffic spikes.' },
];

function Benefits() {
  return (
    <section id="benefits" aria-label="Benefits" className={`${wrap} ${gap} scroll-mt-24`}>
      <div className="mb-8 flex flex-col gap-4">
        <Eyebrow>02 · WHY YOU NEED IT</Eyebrow>
        <h2 className={H2}>What Plus gives you <span className="text-sage">that other plans don’t.</span></h2>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {BENEFITS.map((b, i) => (
          <article key={b.t} className="group flex gap-5 rounded-card border border-line bg-surface p-6 transition-colors hover:border-ink">
            <span className="font-display text-[34px] sm:text-[44px] leading-none font-semibold tracking-[-0.06em] text-[#D7E3CB] transition-colors group-hover:text-leaf">{String(i + 1).padStart(2, '0')}</span>
            <span className="flex flex-col gap-2">
              <b className="font-display text-[21px] leading-tight tracking-[-0.045em]">{b.t}</b>
              <span className="text-[15px] leading-relaxed text-muted">{b.d}</span>
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 03 Why us ---------- */

function WhyUs() {
  return (
    <section id="why-us" aria-label="Why work with us" className={`scroll-mt-24 px-4 ${gap}`}>
      <div className="mx-auto flex max-w-wide flex-col gap-10 rounded-panel bg-ink p-[clamp(28px,5vw,56px)] text-paper">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <div className="flex flex-col gap-4">
            <Eyebrow light>03 · WHY CLARAVERSE</Eyebrow>
            <h2 className={H2}>One team for the store, <span className="text-lime">the growth and the AI.</span></h2>
          </div>
          <div className="flex flex-col gap-4 lg:justify-self-end">
            <p className="m-0 max-w-[420px] text-[15px] leading-relaxed text-subtle">Plus projects touch design, development, integrations and operations at once. We cover all of it, so nothing falls between agencies.</p>
            <StartProjectButton source="service-shopify-plus-why" className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-chip border-0 bg-lime px-5 text-[13.5px] font-semibold text-ink">
              Talk to a Plus lead <ArrowIcon size={14} />
            </StartProjectButton>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ['End to end', 'Design, build, integrations, migration and growth in one team.'],
            ['Fixed price', 'Scope, timeline and price agreed before any work starts.'],
            ['AI on day one', 'Agents for support, stock and reporting, running on your Plus store.'],
          ].map(([t, d]) => (
            <div key={t} className="flex flex-col gap-2 rounded-[22px] bg-white/5 p-5">
              <span className="flex size-8 items-center justify-center rounded-full bg-lime text-ink"><Check /></span>
              <b className="font-display text-[20px] tracking-[-0.045em]">{t}</b>
              <span className="text-[13.5px] leading-relaxed text-subtle">{d}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 Services ---------- */

const SERVICES = [
  { t: 'Upgrade or migrate to Plus', d: 'Move up from another Shopify plan, or migrate from WooCommerce, Magento or a custom platform, with products, customers, orders, redirects and SEO carried across.', href: serviceHref('migrate-to-shopify') },
  { t: 'Checkout extensibility and Functions', d: 'Custom checkout blocks, discount, delivery and payment rules. Shopify Scripts stopped running on 30 June 2026, so we rebuild their logic as Functions.' },
  { t: 'B2B and wholesale', d: 'Company accounts, catalogs, price lists, volume pricing, net terms, deposits and a wholesale experience on the same store.' },
  { t: 'Expansion stores and Markets', d: 'Stores for new countries or brands, local currencies, languages, payment methods and duties, all managed from one organisation.' },
  { t: 'Headless with Hydrogen', d: 'A custom front end on Shopify’s headless stack when your design or content needs go beyond a theme.', href: serviceHref('headless-hydrogen') },
  { t: 'ERP, CRM and warehouse integrations', d: 'Stock, orders, customers and invoices synced with the systems your business already runs on.', href: serviceHref('erp-integration') },
  { t: 'Flow and Launchpad automation', d: 'Automated tagging, fraud checks, stock alerts and reorders, plus scheduled sales and launches that go live on their own.' },
  { t: 'Speed and conversion', d: 'A fast theme, lean apps and monthly tests on product pages and checkout, so the extra traffic turns into orders.', href: serviceHref('conversion-optimisation') },
];

function Services() {
  return (
    <section id="services" aria-label="Services and technologies" className={`${wrap} ${gap} scroll-mt-24`}>
      <div className="mb-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
        <div className="flex flex-col gap-4">
          <Eyebrow>04 · SERVICES & TECHNOLOGIES</Eyebrow>
          <h2 className={H2}>Every part of Plus, <span className="text-sage">one team.</span></h2>
        </div>
        <p className="m-0 max-w-[460px] text-[15px] leading-relaxed text-muted lg:justify-self-end">Pick one, or let us plan the whole move. After launch we stay on for monitoring, fixes and new features through <Link href={serviceHref('store-maintenance')} className="font-semibold text-forest">store care</Link>.</p>
      </div>
      <ol className="m-0 grid list-none gap-x-10 border-t border-line p-0 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <li key={s.t} className="grid grid-cols-[44px_minmax(0,1fr)] gap-4 border-b border-line py-6">
            <span className="pt-1 font-display text-sm font-semibold text-sage">{String(i + 1).padStart(2, '0')}</span>
            <span className="flex flex-col gap-1.5">
              <b className="font-display text-[clamp(18px,1.9vw,21px)] tracking-[-0.045em]">{s.t}</b>
              <span className="text-[14.5px] leading-relaxed text-muted">{s.d}</span>
              {s.href ? (
                <Link href={s.href} className="mt-1 inline-flex items-center gap-1.5 self-start text-[13px] font-semibold text-forest no-underline hover:text-ink">Learn more <ArrowIcon size={12} /></Link>
              ) : null}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- 05 Work + lead ---------- */

function Work({ projects }: { projects: Project[] }) {
  return (
    <section aria-label="Our work" className={`${wrap} ${gap}`}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-between gap-6 rounded-panel bg-mint p-6">
          <div className="flex flex-col gap-3">
            <Eyebrow>05 · TALK TO A LEAD</Eyebrow>
            <b className="font-display text-[26px] leading-tight tracking-[-0.05em]">Not sure Plus is worth it yet?</b>
            <span className="text-[14.5px] leading-relaxed text-muted">Send us your store. A Claraverse lead looks at your volumes, apps and plans, and tells you honestly whether Plus pays off.</span>
          </div>
          <StartProjectButton source="service-shopify-plus-lead" className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-chip border-0 bg-ink px-5 text-[13.5px] font-semibold text-paper">
            Get a straight answer <ArrowIcon size={14} className="text-lime" />
          </StartProjectButton>
        </div>
        {projects.map((p) => <WorkCard key={p.slug} p={p} />)}
      </div>
    </section>
  );
}

/* ---------- 06 Signals: do you need Plus? ---------- */

const SIGNALS = [
  'Sale days push the store, or its apps, to their limits',
  'You need a checkout with your own fields, rules or payment logic',
  'You sell to businesses with their own prices and terms',
  'You run, or plan, stores for other countries or brands',
  'Your team needs more staff accounts or custom roles',
  'Your integrations keep hitting API limits',
];

function Signals() {
  const [on, setOn] = useState<number[]>([]);
  const n = on.length;
  const verdict = n <= 1 ? { t: 'Advanced probably covers you', d: 'Stay on your current plan for now and revisit as you grow.', c: 'bg-mint text-forest' } : n <= 3 ? { t: 'Worth comparing the numbers', d: 'Plus may pay off. Run your figures through our plan calculator.', c: 'bg-[#F6DD92] text-ink' } : { t: 'Plus will likely pay for itself', d: 'You are using workarounds Plus solves natively. Let’s plan the move.', c: 'bg-lime text-ink' };
  return (
    <section id="signals" aria-label="When to move to Shopify Plus" className={`${wrap} ${gap} scroll-mt-24`}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14">
        <div className="flex flex-col gap-5 lg:col-start-1 lg:row-start-1">
          <Eyebrow>06 · WHEN TO MOVE</Eyebrow>
          <h2 className={H2}>When is it time <span className="text-sage">for Shopify Plus?</span></h2>
          <p className="m-0 max-w-[440px] text-[15px] leading-relaxed text-muted">Plus is not about size alone. It is about the moment your store needs control the standard plans can’t give. Tick what sounds like you.</p>
        </div>
        <div className={cn('flex flex-col gap-1 self-start rounded-[22px] p-5 transition-colors duration-300 lg:col-start-1 lg:row-start-2 max-lg:order-1', verdict.c)} aria-live="polite">
            <span className="text-[12px] font-bold tracking-[0.1em] uppercase opacity-70">{n} of {SIGNALS.length} signals</span>
            <b className="font-display text-[24px] leading-tight tracking-[-0.045em]">{verdict.t}</b>
            <span className="text-[14px]">{verdict.d}</span>
            <Link href="/tools/shopify-plan-calculator" className="mt-2 inline-flex items-center gap-1.5 self-start text-[13px] font-bold text-ink no-underline">Open the plan calculator <ArrowIcon size={12} /></Link>
        </div>
        <div className="flex flex-col gap-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {SIGNALS.map((s, i) => {
            const c = on.includes(i);
            return (
              <button key={s} type="button" aria-pressed={c} onClick={() => setOn((o) => (c ? o.filter((x) => x !== i) : [...o, i]))} className={cn('flex cursor-pointer items-center gap-4 rounded-[18px] border px-5 py-4 text-left text-[15.5px] font-semibold transition-colors', c ? 'border-ink bg-surface' : 'border-line bg-surface/60 hover:border-ink/40')}>
                <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-[9px] border-2 transition-colors', c ? 'border-ink bg-ink text-lime' : 'border-line-strong bg-surface')}>{c ? <Check /> : null}</span>
                {s}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 07 Features worth knowing ---------- */

const FEATURES = [
  { k: 'Checkout and Functions', p: 'Plus brands can customise the checkout with checkout extensibility: add content and fields, change the layout within Shopify’s rules, and plug in their own logic through Shopify Functions. Functions also replaced Shopify Scripts, which stopped running on 30 June 2026.', b: ['Custom fields, banners and upsells in checkout', 'Discount, delivery and payment rules as Functions', 'A faster, upgrade-safe checkout'] },
  { k: 'Flow and Launchpad', p: 'Shopify Flow automates the routine: tag customers, hold risky orders, alert the team on low stock, or trigger messages. Launchpad schedules sales and launches, switching themes, prices and products on and off at set times.', b: ['Automations without custom code', 'Sales and drops that go live on their own', 'Less manual work on peak days'] },
  { k: 'B2B on Shopify', p: 'Since April 2026, core B2B tools are on every Shopify plan. Plus keeps the deeper features wholesale teams rely on, on the same store as your D2C business.', b: ['Unlimited catalogs for customer-specific pricing', 'Catalogs assigned to companies and locations', 'Partial payments and deposits'] },
  { k: 'Expansion stores and Markets', p: 'Plus includes up to 9 free expansion stores for new regions, brands or wholesale, all in one organisation with shared staff and settings. Each can have its own theme, catalogue, currency and language.', b: ['Separate stores per region or brand', 'Local currencies, languages and payments', 'One organisation, one team login'] },
  { k: 'Support and Plus apps', p: 'Plus merchants get priority 24/7 support, access to Plus Certified apps and the chance to test new Shopify features before launch, plus higher API limits for custom apps.', b: ['Priority 24/7 phone support', 'Plus Certified apps', 'Up to 25 headless storefronts'] },
];

function Features() {
  const [a, setA] = useState(0);
  return (
    <section aria-label="Shopify Plus features" className={`${wrap} ${gap}`}>
      <div className="mb-8 flex flex-col gap-4">
        <Eyebrow>07 · FEATURES WORTH KNOWING</Eyebrow>
        <h2 className={H2}>The Plus features <span className="text-sage">we use most.</span></h2>
      </div>
      <div className="grid overflow-hidden rounded-panel border border-line bg-surface lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
        <div className="flex gap-1 overflow-x-auto border-b border-line p-2 [scrollbar-width:none] lg:flex-col lg:border-r lg:border-b-0 lg:p-3" role="tablist" aria-label="Features">
          {FEATURES.map((f, i) => (
            <button key={f.k} type="button" role="tab" aria-selected={a === i} onClick={() => setA(i)} className={cn('flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-[14px] border-0 px-4 py-3 text-left text-[14.5px] font-semibold transition-colors', a === i ? 'bg-ink text-paper' : 'bg-transparent text-ink hover:bg-paper')}>
              {f.k}
              <span className={cn('hidden lg:block', a === i ? 'text-lime' : 'text-sage')}><ArrowIcon size={14} /></span>
            </button>
          ))}
        </div>
        {FEATURES.map((f, i) => (
          <div key={f.k} role="tabpanel" hidden={a !== i} className="bx-chat p-[clamp(20px,3.4vw,40px)]">
            <h3 className="m-0 font-display text-[clamp(22px,2.4vw,30px)] tracking-[-0.05em]">{f.k}</h3>
            <p className="m-0 mt-3 max-w-[600px] text-[15.5px] leading-relaxed text-muted">{f.p}</p>
            <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0">
              {f.b.map((x) => (
                <li key={x} className="flex items-start gap-3 text-[15px]">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-mint text-forest"><Check /></span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 08 Getting started ---------- */

const START = [
  { t: 'Review', d: 'We look at your store, volumes, apps and plans, and tell you if Plus is the right move.' },
  { t: 'Pricing', d: 'Plus is sold on a 1-year or 3-year term. We help you compare terms and costs before you sign with Shopify.' },
  { t: 'Plan', d: 'Upgrades keep your store live. We plan checkout, B2B, markets and integrations, with a fixed price.' },
  { t: 'Launch and grow', d: 'We build, test and launch, then keep improving with monthly releases.' },
];

function Start() {
  return (
    <section aria-label="How to get started" className={`${wrap} ${gap}`}>
      <div className="mb-8 flex flex-col gap-4">
        <Eyebrow>08 · GETTING STARTED</Eyebrow>
        <h2 className={H2}>From first call <span className="text-sage">to live on Plus.</span></h2>
      </div>
      <ol className="relative m-0 grid list-none gap-6 p-0 md:grid-cols-4">
        <span className="absolute top-[18px] right-0 left-0 hidden h-[2px] bg-line md:block" aria-hidden="true" />
        {START.map((s, i) => (
          <li key={s.t} className="relative flex flex-col gap-3">
            <span className={cn('relative z-[1] flex size-9 items-center justify-center rounded-full text-[13px] font-bold', i === 0 ? 'bg-lime text-ink' : 'border-2 border-line bg-paper text-ink')}>{i + 1}</span>
            <b className="font-display text-[20px] tracking-[-0.045em]">{s.t}</b>
            <span className="text-[14.5px] leading-relaxed text-muted">{s.d}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- 09 Pricing ---------- */

const VS = [
  ['Checkout customisation', 'Limited', 'Full checkout extensibility'],
  ['B2B', 'Core B2B tools', 'Unlimited catalogs, deposits, partial payments'],
  ['Extra stores', 'One store', 'Up to 9 free expansion stores'],
  ['Staff accounts', 'Up to 15', 'Unlimited, with custom roles'],
  ['API limits', 'Standard', 'Up to 10x on select APIs'],
  ['Support', 'Standard support', 'Priority 24/7 phone support'],
];

function Pricing() {
  return (
    <section id="pricing" aria-label="Shopify Plus pricing" className={`${wrap} ${gap} scroll-mt-24`}>
      <div className="mb-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
        <div className="flex flex-col gap-4">
          <Eyebrow>09 · PRICING</Eyebrow>
          <h2 className={H2}>What Shopify Plus <span className="text-sage">costs.</span></h2>
        </div>
        <p className="m-0 max-w-[460px] text-[15px] leading-relaxed text-muted lg:justify-self-end">Plus is priced on a term contract. Here is what Shopify lists in the US in 2026. Prices differ by region, and higher-volume brands can pay a variable fee, so always confirm your terms with Shopify.</p>
      </div>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col gap-3">
          {[
            { t: '3-year term', p: '$2,300', n: 'a month, the lowest monthly price', on: true },
            { t: '1-year term', p: '$2,500', n: 'a month, more flexibility' },
          ].map((x) => (
            <div key={x.t} className={cn('flex items-center justify-between gap-4 rounded-card p-6', x.on ? 'bg-ink text-paper' : 'border border-line bg-surface')}>
              <span className="flex flex-col gap-1">
                <span className={cn('text-[12px] font-bold tracking-[0.1em] uppercase', x.on ? 'text-lime' : 'text-forest')}>{x.t}</span>
                <span className={cn('text-[13.5px]', x.on ? 'text-subtle' : 'text-muted')}>from {x.n}</span>
              </span>
              <b className="font-display text-[clamp(34px,4vw,48px)] leading-none tracking-[-0.06em]">{x.p}</b>
            </div>
          ))}
          <ul className="m-0 flex list-none flex-col gap-2 rounded-card border border-line bg-surface p-5">
            {['Higher-volume brands may pay a variable platform fee, agreed in their contract.', 'Using a payment provider other than Shopify Payments adds 0.20% per transaction.', 'Card rates vary by country and contract.'].map((x) => (
              <li key={x} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-muted">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sage" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-card border border-line bg-surface">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.1fr)] bg-paper px-5 py-3 text-[12px] font-bold tracking-[0.06em] text-muted uppercase">
            <span>Feature</span><span>Advanced</span><span className="text-forest">Plus</span>
          </div>
          {VS.map(([f, a, p]) => (
            <div key={f} className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.1fr)] items-center gap-3 border-t border-line px-5 py-3.5 text-[13.5px]">
              <b>{f}</b>
              <span className="text-muted">{a}</span>
              <span className="flex items-start gap-2"><span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-lime text-ink"><Check /></span>{p}</span>
            </div>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-mint px-5 py-4">
            <span className="text-[14px] font-semibold">Compare the cost at your volume</span>
            <Link href="/tools/shopify-plan-calculator" className="inline-flex items-center gap-1.5 rounded-chip bg-ink px-4 py-2 text-[13px] font-semibold text-paper no-underline">Plan calculator <ArrowIcon size={12} className="text-lime" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10 Compare platforms ---------- */

const PLATFORMS = ['Shopify Plus', 'Adobe Commerce', 'BigCommerce Enterprise'];
const ROWS: [string, string, string, string][] = [
  ['Hosting and updates', 'Hosted and updated by Shopify', 'Self-managed or cloud plan, with upgrade projects', 'Hosted and updated by BigCommerce'],
  ['Time to launch', 'Fast, with themes and apps', 'Longer, more custom development', 'Fast, with themes and apps'],
  ['Running cost', 'Monthly term fee, few hidden costs', 'Licence plus hosting and developers', 'Fee tied to sales volume'],
  ['Checkout', 'Extensible, built for high volume', 'Fully custom, you maintain it', 'Customisable'],
  ['B2B', 'Native, on the same store', 'Strong native B2B', 'Native B2B Edition'],
  ['Apps and talent', 'Largest app store and developer pool', 'Large, specialist developers', 'Smaller ecosystem'],
  ['Best for', 'Fast-growing D2C and B2B brands', 'Complex catalogues with in-house tech teams', 'Brands wanting open APIs on a SaaS base'],
];

function Compare() {
  return (
    <section id="compare" aria-label="Shopify Plus compared" className={`${wrap} ${gap} scroll-mt-24`}>
      <div className="mb-8 flex flex-col gap-4">
        <Eyebrow>10 · COMPARE</Eyebrow>
        <h2 className={H2}>Shopify Plus, Adobe Commerce <span className="text-sage">or BigCommerce?</span></h2>
        <p className="m-0 max-w-[620px] text-[15px] leading-relaxed text-muted">All three run large stores well. The difference is how much of the platform you want to own. For most D2C and B2B brands we work with, Shopify Plus gives the best balance of control, speed and running cost.</p>
      </div>
      <div className="overflow-x-auto rounded-card border border-line bg-surface">
        <table className="w-full min-w-[720px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="bg-paper">
              <th className="px-5 py-3.5 text-[12px] font-bold tracking-[0.06em] text-muted uppercase" scope="col"> </th>
              {PLATFORMS.map((p, i) => (
                <th key={p} scope="col" className={cn('px-5 py-3.5 font-display text-[16px] font-semibold tracking-[-0.03em]', i === 0 && 'bg-ink text-lime')}>{p}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([r, ...v]) => (
              <tr key={r} className="border-t border-line">
                <th scope="row" className="px-5 py-3.5 font-semibold">{r}</th>
                {v.map((x, i) => <td key={i} className={cn('px-5 py-3.5 align-top', i === 0 ? 'bg-mint/60 font-semibold' : 'text-muted')}>{x}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const AUDIT = ['Whether Plus pays off at your volumes', 'The checkout, B2B and market features you could unlock', 'Apps, Scripts and integrations to move or rebuild', 'A fixed quote and timeline'];
const CHALLENGES = ['Outgrowing our plan', 'Need a custom checkout', 'Starting B2B', 'Going international'];

export function PlusExperience({ faqs, projects }: { faqs: { q: string; a: string }[]; projects: Project[] }) {
  return (
    <>
      <Hero />
      <Trusted />
      <Overview />
      <Benefits />
      <WhyUs />
      <Services />
      <Work projects={projects} />
      <Signals />
      <Features />
      <Start />
      <Pricing />
      <Compare />
      <div id="faq" className="scroll-mt-24">
        <Questions industry="shopify-plus" n="11" title={['Shopify Plus questions,', 'answered.']} items={faqs} />
      </div>
      <Audit industry="shopify-plus" label="Shopify Plus" n="12" bullets={AUDIT} challenges={CHALLENGES} tint="#E6EEDC" accent="#2F5A24" />
    </>
  );
}
