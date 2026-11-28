'use client';

import { useEffect, useState } from 'react';
import { ArrowIcon } from '@/components/brand';
import { Check } from '@/components/industries/industry-kit';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { cn } from '@/lib/utils';

/* Interactive tools, one per service page. Everything runs in the browser; nothing is sent anywhere. */

const frame = 'overflow-hidden rounded-panel border border-line bg-surface';
const label = 'text-[12px] font-bold tracking-[0.1em] text-forest uppercase';
const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={cn('cursor-pointer rounded-chip border px-4 py-2 text-[13.5px] font-semibold transition-colors', on ? 'border-ink bg-ink text-paper' : 'border-line bg-surface text-ink hover:border-ink/40')}>
      {children}
    </button>
  );
}

function Tabs({ items, a, set, label: l }: { items: string[]; a: number; set: (i: number) => void; label: string }) {
  return (
    <div className="flex gap-1 overflow-x-auto border-b border-line p-2 [scrollbar-width:none] lg:flex-col lg:border-r lg:border-b-0 lg:p-3" role="tablist" aria-label={l}>
      {items.map((x, i) => (
        <button key={x} type="button" role="tab" aria-selected={a === i} onClick={() => set(i)} className={cn('flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-[14px] border-0 px-4 py-3 text-left text-[14.5px] font-semibold transition-colors', a === i ? 'bg-ink text-paper' : 'bg-transparent text-ink hover:bg-paper')}>
          {x}
          <span className={cn('hidden lg:block', a === i ? 'text-lime' : 'text-sage')}>
            <ArrowIcon size={14} />
          </span>
        </button>
      ))}
    </div>
  );
}

function Num({ id, l, v, set, min, max, step = 1, pre, suf }: { id: string; l: string; v: number; set: (n: number) => void; min: number; max: number; step?: number; pre?: string; suf?: string }) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="flex items-baseline justify-between gap-3 text-[13.5px] font-semibold">
        {l}
        <b className="font-display text-[18px] tracking-[-0.04em]">
          {pre}
          {v.toLocaleString('en-IN')}
          {suf}
        </b>
      </span>
      <input id={id} type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="sv-range w-full" style={{ ['--f' as string]: `${((v - min) / (max - min)) * 100}%` }} />
    </label>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="m-0 mt-3 text-[12.5px] leading-snug text-sage">{children}</p>;
}

/* ---------- Migration: what moves and where it lands ---------- */

type MoveRow = { k: string; from: string; to: string; how: string };

function MoveMap({ source, rows }: { source: string; rows: MoveRow[] }) {
  const [a, setA] = useState(0);
  const r = rows[a];
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]')}>
      <Tabs items={rows.map((x) => x.k)} a={a} set={setA} label="Data to move" />
      <div className="flex flex-col gap-6 p-[clamp(20px,3.4vw,40px)]" role="tabpanel">
        <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="flex flex-col gap-1 rounded-[20px] border border-line bg-paper p-5">
            <span className={label}>{source}</span>
            <b className="font-display text-[20px] leading-tight tracking-[-0.045em]">{r.from}</b>
          </div>
          <span className="mx-auto flex size-10 rotate-90 items-center justify-center rounded-full bg-lime text-ink sm:rotate-0">
            <ArrowIcon size={16} />
          </span>
          <div className="flex flex-col gap-1 rounded-[20px] bg-ink p-5 text-paper">
            <span className="text-[12px] font-bold tracking-[0.1em] text-lime uppercase">Shopify</span>
            <b className="font-display text-[20px] leading-tight tracking-[-0.045em]">{r.to}</b>
          </div>
        </div>
        <p className="m-0 max-w-[600px] text-[15.5px] leading-relaxed text-muted">{r.how}</p>
        <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-forest">
          {rows.map((x, i) => (
            <span key={x.k} className={cn('flex size-2.5 rounded-full', i <= a ? 'bg-leaf' : 'bg-line')} />
          ))}
          <span className="ml-1">
            {a + 1} of {rows.length} checked on a test store before launch
          </span>
        </div>
      </div>
    </div>
  );
}

const WOO: MoveRow[] = [
  { k: 'Products and variations', from: 'Simple and variable products, attributes', to: 'Products, variants and options', how: 'Each variable product becomes one Shopify product with up to three options. Extra attributes such as material or care notes move into metafields, so they can still show on the product page and be used in filters.' },
  { k: 'Categories and tags', from: 'Product categories and tags', to: 'Collections and tags', how: 'Categories become collections, smart collections where a rule can keep them up to date. Tags carry across as they are, so your filters and automations keep working.' },
  { k: 'Customers', from: 'WordPress users and billing details', to: 'Customer profiles', how: 'Names, emails, addresses and marketing consent move across. Passwords are stored encrypted and can’t be moved by anyone, so customers set a new one the first time they sign in. We send a friendly invite to make that easy.' },
  { k: 'Order history', from: 'Past orders and their statuses', to: 'Orders, marked as historical', how: 'Past orders import with line items, totals and dates, so customers see their history and your reports start complete. Imported orders don’t trigger emails or charge anyone.' },
  { k: 'Reviews', from: 'WooCommerce product reviews', to: 'Your review app', how: 'Reviews export with ratings, names and dates and import into the review app you choose, matched to the right products.' },
  { k: 'Coupons and gift cards', from: 'Coupons and plugin gift cards', to: 'Discounts and gift cards', how: 'Active coupons are rebuilt as Shopify discounts with the same rules. Live gift card balances are recreated so nobody loses money they already paid.' },
  { k: 'Pages and blog posts', from: 'WordPress pages and posts', to: 'Pages and blog articles', how: 'Content, images and authors move across. We clean up shortcodes left by plugins so nothing broken shows on the new store.' },
  { k: 'URLs and SEO', from: 'Old product, category and post URLs', to: '301 redirects, titles and descriptions', how: 'Every old URL is mapped to its new home with a permanent redirect, and SEO titles, descriptions and alt text carry across. This is what protects your rankings on launch day.' },
];

/* ---------- Magento: is my version still supported? ---------- */

const MAGENTO: { v: string; os: string; ac: string; state: 'ended' | 'soon' | 'ok' }[] = [
  { v: 'Magento 1', os: 'Support ended 30 June 2020', ac: 'Support ended 30 June 2020', state: 'ended' },
  { v: '2.3.x', os: 'Support ended in 2022', ac: 'Support ended in 2022', state: 'ended' },
  { v: '2.4.0 – 2.4.3', os: 'Patches ended 28 Nov 2022', ac: 'Support has ended', state: 'ended' },
  { v: '2.4.4', os: 'Patches ended 25 Nov 2024', ac: 'Extended support ended 14 Apr 2026', state: 'ended' },
  { v: '2.4.5', os: 'Patches ended 25 Nov 2024', ac: 'Extended support ended 11 Aug 2026', state: 'ended' },
  { v: '2.4.6', os: 'Still receiving patches', ac: 'Extended support until 31 Aug 2027', state: 'soon' },
  { v: '2.4.7', os: 'Still receiving patches', ac: 'Extended support until 31 May 2028', state: 'ok' },
  { v: '2.4.8', os: 'Still receiving patches', ac: 'Extended support until 31 May 2028', state: 'ok' },
  { v: '2.4.9', os: 'Still receiving patches', ac: 'Extended support until 31 May 2029', state: 'ok' },
];

function MagentoCheck() {
  const [v, setV] = useState(4);
  const [ed, setEd] = useState<'os' | 'ac'>('os');
  const m = MAGENTO[v];
  const say = {
    ended: { t: 'No more security patches', d: 'Every month on this version adds risk. Moving now costs less than an emergency upgrade later.', c: 'bg-[#F6DD92]' },
    soon: { t: 'Supported, for now', d: 'Your next step is an upgrade project anyway. Compare its cost with moving to Shopify, where updates are included.', c: 'bg-mint' },
    ok: { t: 'Supported today', d: 'You have time to plan. Use it to compare the yearly cost of upgrades, hosting and extensions with Shopify.', c: 'bg-mint' },
  }[m.state];
  return (
    <div className={cn(frame, 'grid gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]')}>
      <div className="flex flex-col gap-5 p-[clamp(20px,3.4vw,40px)]">
        <span className={label}>1 · Your edition</span>
        <div className="flex flex-wrap gap-2">
          <Chip on={ed === 'os'} onClick={() => setEd('os')}>
            Magento Open Source
          </Chip>
          <Chip on={ed === 'ac'} onClick={() => setEd('ac')}>
            Adobe Commerce
          </Chip>
        </div>
        <span className={label}>2 · Your version</span>
        <div className="flex flex-wrap gap-2">
          {MAGENTO.map((x, i) => (
            <Chip key={x.v} on={v === i} onClick={() => setV(i)}>
              {x.v}
            </Chip>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between gap-6 bg-ink p-[clamp(20px,3.4vw,40px)] text-paper" aria-live="polite">
        <div className="flex flex-col gap-3">
          <span className="text-[12px] font-bold tracking-[0.1em] text-lime uppercase">
            {ed === 'os' ? 'Magento Open Source' : 'Adobe Commerce'} {m.v}
          </span>
          <b className="font-display text-[clamp(26px,3vw,38px)] leading-[1.05] tracking-[-0.055em]">{ed === 'os' ? m.os : m.ac}</b>
          <div className={cn('mt-2 flex flex-col gap-1 rounded-[18px] p-4 text-ink', say.c)}>
            <b className="text-[15px]">{say.t}</b>
            <span className="text-[14px] leading-snug">{say.d}</span>
          </div>
        </div>
        <span className="text-[12px] text-subtle">Dates from Adobe’s lifecycle policy, as listed on endoflife.date in November 2026. Always confirm with Adobe for your contract.</span>
      </div>
    </div>
  );
}

/* ---------- Any platform: what moving looks like ---------- */

const PLATFORMS = [
  { k: 'BigCommerce', easy: 'Products, variants, customers, orders and categories export cleanly.', care: 'Custom fields, B2B price lists and any checkout scripts.', level: 'Low to medium' },
  { k: 'Wix', easy: 'Products, collections and customers.', care: 'Order history and blog posts need a custom export, and Wix URLs need careful redirects.', level: 'Low to medium' },
  { k: 'Squarespace', easy: 'Products and customers through CSV.', care: 'Variants with many options, blog content and image galleries.', level: 'Low to medium' },
  { k: 'Shopware', easy: 'Products, customers and orders through the API.', care: 'Custom plugins, rule-based pricing and multi-language shops.', level: 'Medium to high' },
  { k: 'Custom build', easy: 'Anything we can read from your database or API.', care: 'Business rules hidden in code, and integrations that need rebuilding.', level: 'Depends on the build' },
  { k: 'Marketplaces only', easy: 'Product listings from Amazon or Flipkart exports.', care: 'Writing your own product pages, brand story and photography for D2C.', level: 'Low, plus content work' },
];

function PlatformPick() {
  const [a, setA] = useState(0);
  const p = PLATFORMS[a];
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]')}>
      <Tabs items={PLATFORMS.map((x) => x.k)} a={a} set={setA} label="Your platform" />
      <div className="flex flex-col gap-4 p-[clamp(20px,3.4vw,40px)]" role="tabpanel">
        <span className={label}>From {p.k} to Shopify</span>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-[20px] bg-mint p-5">
            <b className="text-[14px]">Moves easily</b>
            <span className="text-[14.5px] leading-relaxed text-muted">{p.easy}</span>
          </div>
          <div className="flex flex-col gap-2 rounded-[20px] border border-line bg-paper p-5">
            <b className="text-[14px]">Needs care</b>
            <span className="text-[14.5px] leading-relaxed text-muted">{p.care}</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] bg-ink px-5 py-4 text-paper">
          <span className="flex flex-col">
            <span className="text-[12px] font-bold tracking-[0.1em] text-lime uppercase">Typical complexity</span>
            <b className="font-display text-[22px] tracking-[-0.045em]">{p.level}</b>
          </span>
          <StartProjectButton source="tool-platform-pick" className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-chip border-0 bg-lime px-4 text-[13px] font-semibold text-ink">
            Get a fixed quote <ArrowIcon size={12} />
          </StartProjectButton>
        </div>
        <Note>Every move also covers redirects for your old URLs, SEO titles and a test store you check before launch.</Note>
      </div>
    </div>
  );
}

/* ---------- Store design: theme tuner ---------- */

const MOODS = [
  { k: 'Calm', bg: '#F3EFE6', ink: '#2B2A26', acc: '#8A6F4E', font: 'Georgia, serif', r: 6 },
  { k: 'Bold', bg: '#101410', ink: '#F7F8F4', acc: '#CBFF65', font: 'var(--font-display)', r: 18 },
  { k: 'Editorial', bg: '#FFFFFF', ink: '#111111', acc: '#C2410C', font: 'var(--font-display)', r: 0 },
  { k: 'Playful', bg: '#FFF1E8', ink: '#3A1F14', acc: '#E8743B', font: 'var(--font-display)', r: 26 },
];

function ThemeTuner() {
  const [m, setM] = useState(0);
  const [layout, setLayout] = useState<'grid' | 'story'>('grid');
  const [reviews, setReviews] = useState(true);
  const t = MOODS[m];
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]')}>
      <div className="flex flex-col gap-5 p-[clamp(20px,3.4vw,40px)]">
        <span className={label}>Brand mood</span>
        <div className="flex flex-wrap gap-2">
          {MOODS.map((x, i) => (
            <Chip key={x.k} on={m === i} onClick={() => setM(i)}>
              {x.k}
            </Chip>
          ))}
        </div>
        <span className={label}>Homepage layout</span>
        <div className="flex flex-wrap gap-2">
          <Chip on={layout === 'grid'} onClick={() => setLayout('grid')}>
            Product grid
          </Chip>
          <Chip on={layout === 'story'} onClick={() => setLayout('story')}>
            Story first
          </Chip>
        </div>
        <span className={label}>Sections</span>
        <div className="flex flex-wrap gap-2">
          <Chip on={reviews} onClick={() => setReviews(!reviews)}>
            Reviews on cards
          </Chip>
        </div>
        <Note>In a custom theme every one of these is a setting your team can change in the Shopify theme editor, without a developer.</Note>
      </div>
      <div className="flex items-center justify-center bg-paper p-[clamp(16px,3vw,36px)]" aria-hidden="true">
        <div className="w-full max-w-[460px] overflow-hidden border border-line shadow-[0_24px_60px_rgba(7,16,9,.12)] transition-all duration-500" style={{ background: t.bg, color: t.ink, borderRadius: t.r + 8 }}>
          <div className="flex items-center justify-between px-5 py-3 text-[12px]" style={{ borderBottom: `1px solid ${t.ink}1a` }}>
            <b style={{ fontFamily: t.font, fontSize: 16, letterSpacing: '-0.03em' }}>yourbrand</b>
            <span className="flex gap-3 opacity-70">
              <span>Shop</span>
              <span>Story</span>
              <span>Cart (1)</span>
            </span>
          </div>
          {layout === 'story' ? (
            <div className="flex flex-col gap-2 px-5 py-6">
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase" style={{ color: t.acc }}>
                New season
              </span>
              <b style={{ fontFamily: t.font, fontSize: 26, lineHeight: 1.05, letterSpacing: '-0.04em' }}>Made slowly, by hand.</b>
              <span className="h-20 w-full" style={{ background: `linear-gradient(120deg, ${t.acc}55, ${t.ink}14)`, borderRadius: t.r }} />
            </div>
          ) : null}
          <div className="grid grid-cols-3 gap-3 p-5">
            {['Linen shirt', 'Clay vase', 'Wool throw'].map((x, i) => (
              <div key={x} className="flex flex-col gap-1.5">
                <span className="aspect-[4/5] w-full" style={{ background: `linear-gradient(${140 + i * 30}deg, ${t.acc}${i === 0 ? '66' : '33'}, ${t.ink}12)`, borderRadius: t.r }} />
                <span className="text-[11.5px] font-semibold">{x}</span>
                {reviews ? <span className="text-[10.5px] opacity-70">4.8 · 120 reviews</span> : null}
                <span className="text-[11.5px]" style={{ color: t.acc }}>
                  ₹{[2490, 1890, 3990][i].toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
          <div className="px-5 pb-5">
            <span className="block py-2.5 text-center text-[12px] font-bold" style={{ background: t.acc, color: t.bg, borderRadius: t.r }}>
              Shop the collection
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Custom apps: which build do you need? ---------- */

const WHERE = ['At checkout', 'On the storefront', 'In the admin', 'Between systems'];

function BuildPicker() {
  const [w, setW] = useState(0);
  const [rules, setRules] = useState(true);
  const [exists, setExists] = useState(false);
  const pick = exists
    ? { t: 'Start with an existing app', d: 'If an app already does 80% of the job, configure it or extend it. Custom code is worth it only for the part that makes you different.', tag: 'App Store first' }
    : rules
      ? { t: 'A Shopify Function', d: 'Functions run Shopify’s own logic your way: discounts, delivery and payment options, cart and checkout rules. They are fast and upgrade-safe, and they replaced Shopify Scripts.', tag: w === 0 ? 'Function + checkout UI extension' : 'Shopify Function' }
      : [
          { t: 'A checkout UI extension', d: 'Adds fields, messages, upsells or a gift note to Shopify’s checkout, without touching its core code.', tag: 'Checkout UI extension' },
          { t: 'A theme app extension', d: 'App blocks your team can drag into any page in the theme editor, so the feature works with your theme and survives theme changes.', tag: 'Theme app extension' },
          { t: 'An embedded admin app', d: 'A screen inside Shopify admin for the job your team does by hand today, with its own buttons and reports.', tag: 'Admin app + admin extensions' },
          { t: 'A background integration app', d: 'Listens to Shopify webhooks and talks to your other systems through their APIs, with retries and alerts when something fails.', tag: 'Webhooks + APIs' },
        ][w];
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]')}>
      <div className="flex flex-col gap-5 p-[clamp(20px,3.4vw,40px)]">
        <span className={label}>1 · Where should it happen?</span>
        <div className="flex flex-wrap gap-2">
          {WHERE.map((x, i) => (
            <Chip key={x} on={w === i} onClick={() => setW(i)}>
              {x}
            </Chip>
          ))}
        </div>
        <span className={label}>2 · Does it change prices, discounts, delivery or payment options?</span>
        <div className="flex flex-wrap gap-2">
          <Chip on={rules} onClick={() => setRules(true)}>
            Yes
          </Chip>
          <Chip on={!rules} onClick={() => setRules(false)}>
            No
          </Chip>
        </div>
        <span className={label}>3 · Is there an app that nearly does it?</span>
        <div className="flex flex-wrap gap-2">
          <Chip on={exists} onClick={() => setExists(true)}>
            Yes, nearly
          </Chip>
          <Chip on={!exists} onClick={() => setExists(false)}>
            No
          </Chip>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-5 bg-ink p-[clamp(20px,3.4vw,40px)] text-paper" aria-live="polite">
        <div className="flex flex-col gap-3">
          <span className="text-[12px] font-bold tracking-[0.1em] text-lime uppercase">What we would build</span>
          <b className="font-display text-[clamp(26px,3vw,38px)] leading-[1.05] tracking-[-0.055em]">{pick.t}</b>
          <p className="m-0 text-[15px] leading-relaxed text-subtle">{pick.d}</p>
          <span className="self-start rounded-chip bg-white/10 px-3 py-1 text-[12px] font-semibold">{pick.tag}</span>
        </div>
        <StartProjectButton source="tool-build-picker" className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-chip border-0 bg-lime px-5 text-[13.5px] font-semibold text-ink">
          Scope this build <ArrowIcon size={14} />
        </StartProjectButton>
      </div>
    </div>
  );
}

/* ---------- Headless: theme or Hydrogen? ---------- */

const HEADLESS: [string, number][] = [
  ['Our design can’t be built with theme sections', 2],
  ['We publish a lot of content from a separate CMS', 2],
  ['We run one store front end across several brands or apps', 2],
  ['We have developers who will maintain a React app', 2],
  ['Our theme is slow even after removing apps', 1],
  ['Our team edits pages daily in the theme editor', -2],
];

function HeadlessScore() {
  const [on, setOn] = useState<number[]>([]);
  const s = on.reduce((a, i) => a + HEADLESS[i][1], 0);
  const v = s <= 1 ? { t: 'Stay on a theme', d: 'A well-built Online Store 2.0 theme gives you speed and editing freedom at a lower cost. Most brands are here.', c: 'bg-mint text-forest' } : s <= 4 ? { t: 'Worth a closer look', d: 'Some of your needs point to headless. A hybrid, such as a theme plus a headless landing area, may cover them for less.', c: 'bg-[#F6DD92] text-ink' } : { t: 'Headless will pay off', d: 'Your design, content and team are ready for Hydrogen. Let’s plan the architecture and the CMS.', c: 'bg-lime text-ink' };
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div className="flex flex-col gap-2">
        {HEADLESS.map(([x], i) => {
          const c = on.includes(i);
          return (
            <button key={x} type="button" aria-pressed={c} onClick={() => setOn((o) => (c ? o.filter((y) => y !== i) : [...o, i]))} className={cn('flex cursor-pointer items-center gap-4 rounded-[18px] border px-5 py-4 text-left text-[15.5px] font-semibold transition-colors', c ? 'border-ink bg-surface' : 'border-line bg-surface/60 hover:border-ink/40')}>
              <span className={cn('flex size-7 shrink-0 items-center justify-center rounded-[9px] border-2 transition-colors', c ? 'border-ink bg-ink text-lime' : 'border-line-strong bg-surface')}>{c ? <Check /> : null}</span>
              {x}
            </button>
          );
        })}
      </div>
      <div className={cn('flex flex-col gap-2 self-start rounded-panel p-7 transition-colors duration-300', v.c)} aria-live="polite">
        <span className="text-[12px] font-bold tracking-[0.1em] uppercase opacity-70">Our honest answer</span>
        <b className="font-display text-[clamp(26px,3vw,36px)] leading-[1.05] tracking-[-0.055em]">{v.t}</b>
        <span className="text-[15px] leading-relaxed">{v.d}</span>
      </div>
    </div>
  );
}

/* ---------- AI agents: an example run ---------- */

const AGENTS = [
  { k: 'Stock watcher', lines: ['Checked stock for 214 products', 'Linen shirt, size M: 6 days of stock left at current sales', 'Drafted a purchase order for 120 units from your usual supplier', 'Waiting for your approval before sending'], ask: 'Send purchase order?' },
  { k: 'Ad watcher', lines: ['Read yesterday’s Meta and Google results', 'One ad set spent 2x its usual cost per order', 'Recommended pausing it and moving budget to the best ad set', 'Waiting for your approval before changing spend'], ask: 'Pause the ad set?' },
  { k: 'Support agent', lines: ['New WhatsApp message: “Where is my order?”', 'Found the order and its courier tracking', 'Replied with the delivery date and tracking link', 'No approval needed: answer came from your order data'], ask: '' },
  { k: 'Morning report', lines: ['Pulled sales, traffic and ad spend', 'Sales up on returning customers, down on new ones', 'Flagged: product page for the best seller loads slowly on mobile', 'Sent a 5-line summary to your WhatsApp at 8 am'], ask: '' },
];

function AgentRun() {
  const [a, setA] = useState(0);
  const [shown, setShown] = useState(0);
  const [answer, setAnswer] = useState<'' | 'yes' | 'no'>('');
  const g = AGENTS[a];
  useEffect(() => {
    setShown(0);
    setAnswer('');
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= g.lines.length) window.clearInterval(id);
    }, 700);
    return () => window.clearInterval(id);
  }, [a, g.lines.length]);
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]')}>
      <Tabs items={AGENTS.map((x) => x.k)} a={a} set={setA} label="Agents" />
      <div className="flex flex-col gap-3 bg-ink p-[clamp(20px,3.4vw,40px)] text-paper" role="tabpanel" aria-live="polite">
        <span className="flex items-center gap-2 text-[12px] font-bold tracking-[0.1em] text-lime uppercase">
          <span className="size-2 animate-pulse rounded-full bg-lime" /> {g.k} · example run
        </span>
        <ol className="m-0 flex min-h-[200px] list-none flex-col gap-2 p-0 font-mono text-[13px]">
          {g.lines.slice(0, shown).map((l, i) => (
            <li key={l} className="flex gap-3 rounded-[12px] bg-white/5 px-3.5 py-2.5 leading-snug">
              <span className="text-sage">{String(i + 1).padStart(2, '0')}</span>
              {l}
            </li>
          ))}
        </ol>
        {g.ask && shown >= g.lines.length ? (
          answer ? (
            <span className="rounded-[14px] bg-lime px-4 py-3 text-[14px] font-semibold text-ink">{answer === 'yes' ? 'Approved. Done, and logged for your records.' : 'Held. The agent will check again tomorrow.'}</span>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[14px] font-semibold">{g.ask}</span>
              <button type="button" onClick={() => setAnswer('yes')} className="cursor-pointer rounded-chip border-0 bg-lime px-4 py-2 text-[13px] font-semibold text-ink">
                Approve
              </button>
              <button type="button" onClick={() => setAnswer('no')} className="cursor-pointer rounded-chip border border-white/20 bg-transparent px-4 py-2 text-[13px] font-semibold text-paper">
                Hold
              </button>
            </div>
          )
        ) : null}
      </div>
    </div>
  );
}

/* ---------- AI commerce: what an AI assistant can say about you ---------- */

const ASKS = [
  {
    q: 'A gift for my dad under ₹2,000',
    thin: 'I found a few products from this store, but I can’t tell their prices, sizes or who they suit. You may want to check the site.',
    full: [
      ['Leather card wallet', '₹1,490', 'Price, material and “gift box included” are in the product data'],
      ['Cotton kurta, men’s', '₹1,890', 'Size guide and fabric details let the assistant match his size'],
    ],
  },
  {
    q: 'Vegan protein with no added sugar',
    thin: 'This brand sells protein powders, but I couldn’t confirm the ingredients or sugar content.',
    full: [
      ['Plant protein, unflavoured', '₹2,199', 'Ingredients, “vegan” and “0 g added sugar” are structured fields'],
      ['Pea protein, cocoa', '₹2,399', 'Lab test report linked on the product page'],
    ],
  },
  {
    q: 'A washable rug for a small living room',
    thin: 'I see rugs on this site, but sizes and care details aren’t listed in a way I can read.',
    full: [
      ['Flatweave rug, 4 × 6 ft', '₹6,900', 'Size, “machine washable” and room fit are in metafields'],
      ['Cotton dhurrie, 5 × 7 ft', '₹8,400', 'Care instructions and reviews mention small spaces'],
    ],
  },
];

function AskStore() {
  const [q, setQ] = useState(0);
  const [full, setFull] = useState(true);
  const a = ASKS[q];
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]')}>
      <div className="flex flex-col gap-5 p-[clamp(20px,3.4vw,40px)]">
        <span className={label}>A shopper asks an AI assistant</span>
        <div className="flex flex-col gap-2">
          {ASKS.map((x, i) => (
            <button key={x.q} type="button" aria-pressed={q === i} onClick={() => setQ(i)} className={cn('cursor-pointer rounded-[16px] border px-4 py-3 text-left text-[14.5px] font-semibold transition-colors', q === i ? 'border-ink bg-ink text-paper' : 'border-line bg-paper hover:border-ink/40')}>
              “{x.q}”
            </button>
          ))}
        </div>
        <span className={label}>Your product data</span>
        <div className="flex flex-wrap gap-2">
          <Chip on={!full} onClick={() => setFull(false)}>
            Basic
          </Chip>
          <Chip on={full} onClick={() => setFull(true)}>
            Complete
          </Chip>
        </div>
      </div>
      <div className="flex flex-col gap-3 bg-paper p-[clamp(20px,3.4vw,40px)]" aria-live="polite">
        <span className="self-end rounded-[18px] rounded-br-[6px] bg-ink px-4 py-2.5 text-[14px] text-paper">{a.q}</span>
        {full ? (
          <div className="flex flex-col gap-2 rounded-[18px] rounded-bl-[6px] border border-line bg-surface p-4">
            <span className="text-[14px]">Here are two good options from this store:</span>
            {a.full.map(([n, p, why]) => (
              <span key={n} className="flex flex-col gap-1 rounded-[14px] bg-paper p-3">
                <span className="flex items-baseline justify-between gap-3">
                  <b className="text-[14px]">{n}</b>
                  <b className="text-[14px] text-forest">{p}</b>
                </span>
                <span className="text-[12.5px] text-muted">{why}</span>
              </span>
            ))}
          </div>
        ) : (
          <div className="rounded-[18px] rounded-bl-[6px] border border-line bg-surface p-4 text-[14px] text-muted">{a.thin}</div>
        )}
        <Note>An example with made-up products. AI assistants recommend what they can read and trust, so complete product data is where the work starts.</Note>
      </div>
    </div>
  );
}

/* ---------- ERP: follow one event through the systems ---------- */

const EVENTS = [
  { k: 'New order', steps: [['Shopify', 'Order #1042 paid'], ['Connector', 'Maps SKUs, tax and customer'], ['ERP', 'Sales order and invoice created'], ['ERP', 'Warehouse picks and ships'], ['Shopify', 'Marked fulfilled, tracking sent']] },
  { k: 'Stock update', steps: [['ERP', 'Goods received: 120 units'], ['Connector', 'Matches SKUs and locations'], ['Shopify', 'Stock updated in every location'], ['Shopify', 'Back-in-stock alerts go out']] },
  { k: 'Price change', steps: [['ERP', 'New price list approved'], ['Connector', 'Checks for errors and missing SKUs'], ['Shopify', 'Prices and B2B catalogs updated'], ['Connector', 'Change logged for finance']] },
  { k: 'Refund', steps: [['Shopify', 'Return approved, refund issued'], ['Connector', 'Links the refund to the invoice'], ['ERP', 'Credit note created'], ['ERP', 'Stock returned to the right warehouse']] },
];

function SyncFlow() {
  const [a, setA] = useState(0);
  const [s, setS] = useState(0);
  const ev = EVENTS[a];
  useEffect(() => {
    setS(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setS(i);
      if (i >= ev.steps.length) window.clearInterval(id);
    }, 750);
    return () => window.clearInterval(id);
  }, [a, ev.steps.length]);
  const lanes = ['Shopify', 'Connector', 'ERP'];
  return (
    <div className={cn(frame, 'flex flex-col')}>
      <div className="flex flex-wrap gap-2 border-b border-line p-4">
        {EVENTS.map((x, i) => (
          <Chip key={x.k} on={a === i} onClick={() => setA(i)}>
            {x.k}
          </Chip>
        ))}
      </div>
      <div className="grid gap-3 p-[clamp(16px,3vw,32px)] md:grid-cols-3" aria-live="polite">
        {lanes.map((l) => (
          <div key={l} className={cn('flex flex-col gap-2 rounded-[22px] p-4', l === 'Connector' ? 'bg-ink text-paper' : 'bg-paper')}>
            <span className={cn('text-[12px] font-bold tracking-[0.1em] uppercase', l === 'Connector' ? 'text-lime' : 'text-forest')}>{l}</span>
            {ev.steps.map(([who, t], i) =>
              who === l ? (
                <span key={t} className={cn('flex items-center gap-2.5 rounded-[14px] px-3.5 py-3 text-[13.5px] font-semibold transition-all duration-500', i < s ? 'opacity-100' : 'opacity-25', l === 'Connector' ? 'bg-white/10' : 'border border-line bg-surface')}>
                  <span className={cn('flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold', i < s ? 'bg-lime text-ink' : 'bg-line text-muted')}>{i + 1}</span>
                  {t}
                </span>
              ) : null,
            )}
          </div>
        ))}
      </div>
      <Note>
        <span className="block px-[clamp(16px,3vw,32px)] pb-5">An example flow. Each step is logged, retried if a system is down, and flagged to your team if it still fails.</span>
      </Note>
    </div>
  );
}

/* ---------- CRM: one customer, every channel ---------- */

const SOURCES = ['Shopify orders', 'WhatsApp', 'Email', 'Support desk'];
const EVENTS_C: [number, string, string][] = [
  [0, '12 Aug', 'First order: vitamin C serum, ₹1,250'],
  [2, '20 Aug', 'Opened “How to layer your serum” email'],
  [1, '02 Sep', 'Asked on WhatsApp if the serum suits oily skin'],
  [3, '03 Sep', 'Support ticket: delivery delayed, resolved in 4 hours'],
  [0, '18 Sep', 'Second order: serum + sunscreen, ₹2,180'],
  [2, '01 Oct', 'Clicked the refill reminder email'],
];

function OneCustomer() {
  const [on, setOn] = useState<number[]>([0]);
  const has = (i: number) => on.includes(i);
  const seg = [has(0) && 'Repeat buyer', has(2) && 'Engaged by email', has(1) && 'Prefers WhatsApp', has(3) && 'Had a delivery issue'].filter(Boolean) as string[];
  const next = has(1) && has(0) ? 'Send the refill reminder on WhatsApp in mid-October, with a sunscreen bundle.' : has(0) && has(2) ? 'Email a refill reminder before day 45.' : has(0) ? 'Send a generic “come back” email. Connect more channels to do better.' : 'Not enough data yet.';
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]')}>
      <div className="flex flex-col gap-5 p-[clamp(20px,3.4vw,40px)]">
        <span className={label}>Connect a source</span>
        <div className="flex flex-col gap-2">
          {SOURCES.map((x, i) => {
            const c = has(i);
            return (
              <button key={x} type="button" aria-pressed={c} onClick={() => setOn((o) => (c ? o.filter((y) => y !== i) : [...o, i]))} className={cn('flex cursor-pointer items-center justify-between gap-3 rounded-[16px] border px-4 py-3 text-left text-[14.5px] font-semibold transition-colors', c ? 'border-ink bg-surface' : 'border-line bg-paper hover:border-ink/40')}>
                {x}
                <span className={cn('relative h-6 w-11 shrink-0 rounded-chip transition-colors', c ? 'bg-leaf' : 'bg-line')}>
                  <span className={cn('absolute top-1 size-4 rounded-full bg-white transition-all', c ? 'left-6' : 'left-1')} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex flex-col gap-4 bg-paper p-[clamp(20px,3.4vw,40px)]" aria-live="polite">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full bg-ink font-display text-[16px] font-bold text-lime">A</span>
          <span className="flex flex-col leading-tight">
            <b className="text-[15px]">Ananya, Pune</b>
            <span className="text-[12.5px] text-muted">Example customer profile</span>
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {seg.map((x) => (
            <span key={x} className="rounded-chip bg-mint px-2.5 py-1 text-[12px] font-semibold text-forest">
              {x}
            </span>
          ))}
        </div>
        <ol className="m-0 flex list-none flex-col gap-1.5 p-0">
          {EVENTS_C.filter(([s]) => has(s)).map(([s, d, t]) => (
            <li key={t} className="flex gap-3 rounded-[12px] border border-line bg-surface px-3.5 py-2.5 text-[13.5px]">
              <span className="w-12 shrink-0 font-semibold text-sage">{d}</span>
              <span className="min-w-0 flex-1">{t}</span>
              <span className="hidden shrink-0 text-[11.5px] text-muted sm:block">{SOURCES[s]}</span>
            </li>
          ))}
        </ol>
        <div className="rounded-[16px] bg-ink p-4 text-paper">
          <span className="text-[12px] font-bold tracking-[0.1em] text-lime uppercase">Next best message</span>
          <p className="m-0 mt-1 text-[14.5px]">{next}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Consulting: a 90-day plan ---------- */

const GOALS = [
  { k: 'More sales from the same traffic', plan: ['Audit product pages, cart and checkout on mobile', 'Fix the three biggest drop-off points', 'Start monthly A/B tests on the best sellers'] },
  { k: 'More traffic', plan: ['Fix technical SEO and site structure', 'Write collection and buying-guide content for your top searches', 'Set up ads around your margins, not clicks'] },
  { k: 'Less manual work', plan: ['Map the tasks your team repeats each week', 'Automate them with Flow, apps or an AI agent', 'Connect Shopify to your accounting or ERP'] },
  { k: 'Launch a new market or B2B', plan: ['Decide between Markets, an expansion store or B2B on one store', 'Set prices, payments, duties and delivery for the new market', 'Launch with local content and a test campaign'] },
];
const STAGES = ['Under 300 orders a month', '300 to 3,000', 'Over 3,000'];

function ConsultPlan() {
  const [g, setG] = useState(0);
  const [st, setSt] = useState(1);
  const add = ['Keep apps lean and use built-in Shopify features first.', 'Start reporting weekly on conversion, AOV and repeat rate.', 'Check whether Shopify Plus would pay for itself at your volume.'][st];
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]')}>
      <div className="flex flex-col gap-5 p-[clamp(20px,3.4vw,40px)]">
        <span className={label}>1 · Your main goal</span>
        <div className="flex flex-col gap-2">
          {GOALS.map((x, i) => (
            <button key={x.k} type="button" aria-pressed={g === i} onClick={() => setG(i)} className={cn('cursor-pointer rounded-[16px] border px-4 py-3 text-left text-[14.5px] font-semibold transition-colors', g === i ? 'border-ink bg-ink text-paper' : 'border-line bg-paper hover:border-ink/40')}>
              {x.k}
            </button>
          ))}
        </div>
        <span className={label}>2 · Your size</span>
        <div className="flex flex-wrap gap-2">
          {STAGES.map((x, i) => (
            <Chip key={x} on={st === i} onClick={() => setSt(i)}>
              {x}
            </Chip>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 bg-ink p-[clamp(20px,3.4vw,40px)] text-paper" aria-live="polite">
        <span className="text-[12px] font-bold tracking-[0.1em] text-lime uppercase">A first 90 days</span>
        <ol className="m-0 flex list-none flex-col gap-2 p-0">
          {[...GOALS[g].plan, add].map((x, i) => (
            <li key={x} className="flex gap-4 rounded-[16px] bg-white/5 p-4">
              <span className="font-display text-[15px] font-semibold text-lime">{i < 3 ? `Month ${i + 1}` : 'Always'}</span>
              <span className="text-[14.5px] leading-snug">{x}</span>
            </li>
          ))}
        </ol>
        <Note>A starting point. Your real plan comes from an audit of your store and numbers.</Note>
      </div>
    </div>
  );
}

/* ---------- CRO: what a better conversion rate is worth ---------- */

function UpliftCalc() {
  const [sessions, setSessions] = useState(40000);
  const [cr, setCr] = useState(1.6);
  const [aov, setAov] = useState(1800);
  const [lift, setLift] = useState(15);
  const now = sessions * (cr / 100) * aov;
  const then = sessions * ((cr * (1 + lift / 100)) / 100) * aov;
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]')}>
      <div className="flex flex-col gap-6 p-[clamp(20px,3.4vw,40px)]">
        <Num id="cro-s" l="Sessions a month" v={sessions} set={setSessions} min={5000} max={300000} step={5000} />
        <Num id="cro-c" l="Conversion rate" v={cr} set={setCr} min={0.4} max={5} step={0.1} suf="%" />
        <Num id="cro-a" l="Average order value" v={aov} set={setAov} min={300} max={10000} step={100} pre="₹" />
        <Num id="cro-l" l="Improvement in conversion rate" v={lift} set={setLift} min={5} max={40} step={5} suf="%" />
      </div>
      <div className="flex flex-col justify-between gap-5 bg-ink p-[clamp(20px,3.4vw,40px)] text-paper" aria-live="polite">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1 rounded-[18px] bg-white/5 p-4">
            <span className="text-[12px] text-subtle">Revenue today</span>
            <b className="font-display text-[22px] tracking-[-0.045em]">{inr(now)}</b>
          </div>
          <div className="flex flex-col gap-1 rounded-[18px] bg-white/5 p-4">
            <span className="text-[12px] text-subtle">At {(cr * (1 + lift / 100)).toFixed(2)}%</span>
            <b className="font-display text-[22px] tracking-[-0.045em]">{inr(then)}</b>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-bold tracking-[0.1em] text-lime uppercase">Extra revenue, same ad spend</span>
          <b className="font-display text-[clamp(34px,4.4vw,56px)] leading-none tracking-[-0.06em] text-lime">{inr(then - now)}</b>
          <span className="text-[14px] text-subtle">a month, or {inr((then - now) * 12)} a year</span>
        </div>
        <span className="text-[12px] text-subtle">Your numbers, simple maths. Results depend on your store, traffic and what testing finds.</span>
      </div>
    </div>
  );
}

/* ---------- SEO: search result preview ---------- */

function SerpPreview() {
  const [title, setTitle] = useState('Handwoven Wool Rugs | Free Delivery in India | Yourbrand');
  const [desc, setDesc] = useState('Shop handwoven wool rugs in 40+ sizes. Made in Bhadohi, washable options, free delivery and 30-day returns.');
  const [slug, setSlug] = useState('collections/wool-rugs');
  const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);
  const bar = (len: number, max: number) => (
    <span className="flex items-center gap-2 text-[12px] font-semibold">
      <span className="h-1.5 w-28 overflow-hidden rounded-full bg-line">
        <span className={cn('block h-full rounded-full', len > max ? 'bg-[#E8743B]' : 'bg-leaf')} style={{ width: `${Math.min(100, (len / max) * 100)}%` }} />
      </span>
      <span className={len > max ? 'text-[#B4501E]' : 'text-forest'}>
        {len}/{max}
      </span>
    </span>
  );
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]')}>
      <div className="flex flex-col gap-4 p-[clamp(20px,3.4vw,40px)]">
        <label className="flex flex-col gap-2 text-[13.5px] font-semibold">
          <span className="flex items-center justify-between">SEO title {bar(title.length, 60)}</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="rounded-field border border-line-strong bg-paper px-4 py-3 text-[14.5px] font-normal" />
        </label>
        <label className="flex flex-col gap-2 text-[13.5px] font-semibold">
          <span className="flex items-center justify-between">Meta description {bar(desc.length, 155)}</span>
          <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={3} className="resize-none rounded-field border border-line-strong bg-paper px-4 py-3 text-[14.5px] font-normal" />
        </label>
        <label className="flex flex-col gap-2 text-[13.5px] font-semibold">
          URL handle
          <input value={slug} onChange={(e) => setSlug(e.target.value.replace(/\s+/g, '-').toLowerCase())} className="rounded-field border border-line-strong bg-paper px-4 py-3 text-[14.5px] font-normal" />
        </label>
      </div>
      <div className="flex flex-col gap-4 bg-paper p-[clamp(20px,3.4vw,40px)]" aria-live="polite">
        <span className={label}>How it could look in search</span>
        <div className="flex flex-col gap-1 rounded-[18px] border border-line bg-white p-5 text-[#202124]">
          <span className="text-[12.5px] text-[#4d5156]">yourstore.com › {slug.split('/').join(' › ')}</span>
          <span className="text-[19px] leading-snug text-[#1a0dab]">{cut(title, 60)}</span>
          <span className="text-[13.5px] leading-relaxed text-[#4d5156]">{cut(desc, 155)}</span>
        </div>
        <div className="flex flex-col gap-2 rounded-[18px] bg-ink p-5 text-paper">
          <span className="text-[12px] font-bold tracking-[0.1em] text-lime uppercase">And in an AI answer</span>
          <span className="text-[14px] leading-relaxed text-subtle">AI search quotes clear facts from your page, such as sizes, materials, delivery and returns, and links the source. The more of those you state plainly, the more often you get cited.</span>
        </div>
        <Note>Search engines may rewrite titles and snippets. Lengths shown are common guidance, not hard limits.</Note>
      </div>
    </div>
  );
}

/* ---------- Speed: what loads first ---------- */

const LOADS: { k: string; b: [number, number]; a: [number, number] | null; note: string }[] = [
  { k: 'Page HTML', b: [0, 6], a: [0, 5], note: '' },
  { k: 'Theme CSS', b: [6, 14], a: [5, 10], note: 'Unused styles removed' },
  { k: 'Hero image', b: [22, 40], a: [8, 20], note: 'Right-sized, preloaded' },
  { k: 'Reviews app', b: [12, 30], a: [26, 36], note: 'Loads after the fold' },
  { k: 'Chat widget', b: [14, 34], a: [40, 48], note: 'Loads on first tap' },
  { k: 'Upsell app', b: [16, 38], a: null, note: 'Replaced by theme code' },
  { k: 'Tracking tags', b: [10, 28], a: [30, 40], note: 'Moved to Customer events' },
];

function LoadOrder() {
  const [after, setAfter] = useState(false);
  const lcp = after ? 20 : 40;
  return (
    <div className={cn(frame, 'flex flex-col')}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
        <div className="flex gap-2">
          <Chip on={!after} onClick={() => setAfter(false)}>
            Before
          </Chip>
          <Chip on={after} onClick={() => setAfter(true)}>
            After
          </Chip>
        </div>
        <span className="flex items-center gap-2 text-[13px] font-semibold">
          <span className="size-2.5 rounded-full bg-[#E8743B]" /> Main image visible (LCP) at <b className="font-display text-[18px]">{(lcp / 10).toFixed(1)}s</b>
        </span>
      </div>
      <div className="relative flex flex-col gap-2 p-[clamp(16px,3vw,32px)]" aria-live="polite">
        {LOADS.map((r) => {
          const span = after ? r.a : r.b;
          return (
            <div key={r.k} className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[130px_minmax(0,1fr)_170px]">
              <span className="text-[13px] font-semibold">{r.k}</span>
              <span className="relative h-7 rounded-[8px] bg-paper">
                {span ? <span className={cn('absolute top-1 bottom-1 rounded-[6px] transition-all duration-700', r.k === 'Hero image' ? 'bg-[#E8743B]' : after ? 'bg-leaf' : 'bg-ink/70')} style={{ left: `${span[0] * 2}%`, width: `${(span[1] - span[0]) * 2}%` }} /> : <span className="absolute inset-0 flex items-center px-3 text-[12px] font-semibold text-sage">Removed</span>}
              </span>
              <span className="hidden text-[12px] text-muted sm:block">{after ? r.note : ''}</span>
            </div>
          );
        })}
        <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-3 text-[11px] text-sage sm:grid-cols-[130px_minmax(0,1fr)_170px]">
          <span />
          <span className="flex justify-between">
            <span>0s</span>
            <span>1s</span>
            <span>2s</span>
            <span>3s</span>
            <span>4s</span>
            <span>5s</span>
          </span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line p-4 text-[12.5px]">
        {[
          ['LCP', 'good at 2.5s or less'],
          ['INP', 'good at 200 ms or less'],
          ['CLS', 'good at 0.1 or less'],
        ].map(([k, v]) => (
          <span key={k} className="rounded-chip bg-mint px-3 py-1.5 font-semibold text-forest">
            {k} {v}
          </span>
        ))}
        <span className="self-center text-sage">Google’s Core Web Vitals thresholds. Example store, illustrative timings.</span>
      </div>
    </div>
  );
}

/* ---------- Performance marketing: break-even ROAS ---------- */

function BreakEven() {
  const [aov, setAov] = useState(1800);
  const [margin, setMargin] = useState(60);
  const [cost, setCost] = useState(180);
  const [orders, setOrders] = useState(1);
  const contrib = (aov * margin) / 100 - cost;
  const ok = contrib > 0;
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]')}>
      <div className="flex flex-col gap-6 p-[clamp(20px,3.4vw,40px)]">
        <Num id="be-a" l="Average order value" v={aov} set={setAov} min={300} max={10000} step={100} pre="₹" />
        <Num id="be-m" l="Gross margin" v={margin} set={setMargin} min={10} max={90} step={5} suf="%" />
        <Num id="be-c" l="Shipping, packing and payment fees per order" v={cost} set={setCost} min={0} max={800} step={10} pre="₹" />
        <Num id="be-o" l="Orders per customer in a year" v={orders} set={setOrders} min={1} max={5} />
      </div>
      <div className="flex flex-col justify-between gap-5 bg-ink p-[clamp(20px,3.4vw,40px)] text-paper" aria-live="polite">
        {ok ? (
          <>
            <div className="flex flex-col gap-1">
              <span className="text-[12px] font-bold tracking-[0.1em] text-lime uppercase">Break-even ROAS, first order</span>
              <b className="font-display text-[clamp(40px,5vw,64px)] leading-none tracking-[-0.06em] text-lime">{(aov / contrib).toFixed(2)}x</b>
              <span className="text-[14px] text-subtle">Below this, each first order loses money on ads.</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1 rounded-[18px] bg-white/5 p-4">
                <span className="text-[12px] text-subtle">Most you can pay per order</span>
                <b className="font-display text-[22px] tracking-[-0.045em]">{inr(contrib)}</b>
              </div>
              <div className="flex flex-col gap-1 rounded-[18px] bg-white/5 p-4">
                <span className="text-[12px] text-subtle">Per customer over a year</span>
                <b className="font-display text-[22px] tracking-[-0.045em]">{inr(contrib * orders)}</b>
              </div>
            </div>
          </>
        ) : (
          <b className="font-display text-[28px] leading-tight tracking-[-0.05em]">Each order loses money before ads. Fix pricing or costs first.</b>
        )}
        <span className="text-[12px] text-subtle">ROAS = revenue ÷ ad spend. Your numbers, simple maths, before overheads.</span>
      </div>
    </div>
  );
}

/* ---------- Maintenance: a month of care ---------- */

const WEEKS = [
  { k: 'Week 1', t: ['Theme and app updates tested on a copy first', 'Backup of theme and key settings', 'Broken links and 404s fixed'] },
  { k: 'Week 2', t: ['Speed check on home, collection and product pages', 'Checkout and payment test orders', 'Small requests from your team'] },
  { k: 'Week 3', t: ['Security and access review: staff, apps and permissions', 'Mobile check on new Android and iPhone versions', 'Small features shipped'] },
  { k: 'Week 4', t: ['Monthly report: what we fixed, what we found', 'Plan for next month', 'Unused apps flagged for removal'] },
];

function CareMonth() {
  const [w, setW] = useState(0);
  return (
    <div className={cn(frame, 'grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]')}>
      <div className="flex flex-col gap-4 p-[clamp(20px,3.4vw,40px)]">
        <div className="flex flex-wrap gap-2">
          {WEEKS.map((x, i) => (
            <Chip key={x.k} on={w === i} onClick={() => setW(i)}>
              {x.k}
            </Chip>
          ))}
        </div>
        <ol className="m-0 flex list-none flex-col gap-2 p-0" aria-live="polite">
          {WEEKS[w].t.map((x) => (
            <li key={x} className="flex items-center gap-3 rounded-[16px] border border-line bg-paper px-4 py-3.5 text-[15px] font-semibold">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-mint text-forest">
                <Check />
              </span>
              {x}
            </li>
          ))}
        </ol>
      </div>
      <div className="flex flex-col gap-3 bg-ink p-[clamp(20px,3.4vw,40px)] text-paper">
        <span className="text-[12px] font-bold tracking-[0.1em] text-lime uppercase">Running all month</span>
        {['Uptime and checkout monitoring', 'Alerts when sales or traffic drop sharply', 'Urgent fixes, same working day', 'One shared board for every request'].map((x) => (
          <span key={x} className="flex items-center gap-3 rounded-[14px] bg-white/5 px-4 py-3 text-[14px]">
            <span className="size-2 shrink-0 animate-pulse rounded-full bg-lime" />
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

export const SERVICE_TOOLS: Record<string, () => React.ReactNode> = {
  'woo-map': () => <MoveMap source="WooCommerce" rows={WOO} />,
  'magento-check': MagentoCheck,
  'platform-pick': PlatformPick,
  'theme-tuner': ThemeTuner,
  'build-picker': BuildPicker,
  'headless-score': HeadlessScore,
  'agent-run': AgentRun,
  'ask-store': AskStore,
  'sync-flow': SyncFlow,
  'one-customer': OneCustomer,
  'consult-plan': ConsultPlan,
  'uplift-calc': UpliftCalc,
  'serp-preview': SerpPreview,
  'load-order': LoadOrder,
  'break-even': BreakEven,
  'care-month': CareMonth,
};
