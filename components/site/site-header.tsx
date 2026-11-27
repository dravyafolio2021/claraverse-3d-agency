'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowIcon, Button, Wordmark } from '@/components/brand';
import { industries, industryFocus, industryHref, resources, serviceHref, servicesIn } from '@/lib/site-data';
import { cn } from '@/lib/utils';
import './cube.css';
import { ART } from '@/components/home/industries-grid';

type Menu = 'services' | 'industries' | 'resources' | null;

const panelHeading = 'm-0 text-[11px] font-semibold tracking-[0.14em] text-sage uppercase';

function Plus({ open }: { open: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" className={cn('transition-transform duration-200', open && 'rotate-45')}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

/** Line icons for menu groups (generic, drawn here). */
const ICONS: Record<string, React.ReactNode> = {
  build: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9" />,
  ai: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />,
  grow: <path d="M4 18l6-6 4 4 6-8M14 8h6v6" />,
  migrate: <path d="M4 8h13l-3-3M20 16H7l3 3" />,
  learn: <path d="M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4V5zM20 5h-4a2 2 0 0 0-2 2" />,
  proof: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  tools: <path d="M5 4h14v16H5zM8 8h8M8 12h3M13 12h3M8 16h3M13 16h3" />,
};

function Icon({ name }: { name: string }) {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-mint text-forest">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {ICONS[name]}
      </svg>
    </span>
  );
}

type L = { name: string; href: string };

function Group({ icon, title, links }: { icon: string; title: string; links: L[] }) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center gap-2.5">
        <Icon name={icon} />
        <p className="m-0 text-[13px] font-semibold text-ink">{title}</p>
      </div>
      <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
        {links.map((l) => (
          <li key={l.href + l.name}>
            <Link href={l.href} className="group/l -mx-2.5 flex items-center justify-between rounded-[10px] px-2.5 py-2 text-[14.5px] font-medium text-muted transition-colors hover:bg-paper hover:text-ink">
              {l.name}
              <span className="text-forest opacity-0 transition-[opacity,transform] duration-200 group-hover/l:translate-x-0.5 group-hover/l:opacity-100">
                <ArrowIcon size={14} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The dark highlight card on the right of a panel. */
function Feature({ eyebrow, title, copy, cta, href, visual }: { eyebrow: string; title: string; copy: string; cta: string; href: string; visual?: React.ReactNode }) {
  const tall = Boolean(visual);
  return (
    <Link href={href} className={cn('group/f relative flex flex-col', tall ? 'min-h-[300px]' : 'min-h-[200px]', ' justify-end gap-2 overflow-hidden rounded-[22px] p-6 text-paper no-underline')} style={{ background: 'radial-gradient(90% 70% at 70% 20%, #1E3A16, #071009 75%)' }}>
      {visual ? <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center">{visual}</div> : null}
      <p className="relative m-0 text-[11px] font-semibold tracking-[0.14em] text-lime uppercase">{eyebrow}</p>
      <p className="relative m-0 font-display text-[22px] leading-[1.12] font-semibold tracking-[-0.045em]">{title}</p>
      <p className="relative m-0 text-[13.5px] leading-[1.5] text-subtle">{copy}</p>
      <span className="relative mt-2 inline-flex items-center gap-2 self-start rounded-chip bg-lime px-4 py-2.5 text-[13px] font-bold text-ink transition-transform group-hover/f:translate-x-0.5">
        {cta} <ArrowIcon size={15} />
      </span>
    </Link>
  );
}

/** A slim row along the bottom of a panel: a lead-in on the left, quick links on the right. */
function Footer({ lead, links }: { lead: L; links: L[] }) {
  return (
    <div className="col-span-full mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 text-[13.5px]">
      <Link href={lead.href} className="inline-flex items-center gap-2 font-semibold text-ink no-underline hover:text-forest">
        {lead.name} <ArrowIcon size={14} />
      </Link>
      <span className="flex flex-wrap gap-6">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="font-medium text-muted no-underline hover:text-ink">
            {l.name}
          </Link>
        ))}
      </span>
    </div>
  );
}

const SHORT: Record<string, string> = {
  'shopify-plus': 'Shopify Plus',
  'store-design': 'Custom theme',
  'headless-hydrogen': 'Headless (Hydrogen)',
  'ai-commerce': 'AI commerce',
  'crm-integration': 'CRM integration',
  'conversion-optimisation': 'Conversion (CRO)',
  'speed-optimisation': 'Speed',
  'migrate-to-shopify': 'Any platform',
  'woocommerce-to-shopify': 'WooCommerce',
  'magento-to-shopify': 'Magento',
};
const toLinks = (items: { slug: string; name: string }[]) => items.map((s) => ({ name: SHORT[s.slug] ?? s.name, href: serviceHref(s.slug) }));

const cube = (
  <div className="scale-[.62]" aria-hidden="true">
    <div className="sx-cube">
      <i className="f1"><b>claraverse</b></i><i className="f2" /><i className="f3"><b>3D</b></i><i className="f4" /><i className="f5" /><i className="f6" />
    </div>
  </div>
);

function MenuPanel({ menu }: { menu: Exclude<Menu, null> }) {
  if (menu === 'services') {
    return (
      <div className="grid grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.25fr)] gap-x-8 gap-y-2">
        <Group icon="build" title="Build" links={toLinks(servicesIn('Build'))} />
        <Group icon="ai" title="AI & systems" links={toLinks(servicesIn('Automate', 'Integrate'))} />
        <Group icon="grow" title="Grow & care" links={toLinks(servicesIn('Grow & care'))} />
        <Group icon="migrate" title="Migrate to Shopify" links={toLinks(servicesIn('Migrate'))} />
        <Feature eyebrow="Flagship" title="3D Shopify stores" copy="Live in eight weeks, then run by your AI team." cta="See how" href={serviceHref('3d-shopify-stores')} visual={cube} />
        <Footer lead={{ name: 'All services', href: '/#services' }} links={[{ name: 'Plan calculator', href: '/tools/shopify-plan-calculator' }, { name: 'Our work', href: '/work' }, { name: 'Book a call', href: '/contact' }]} />
      </div>
    );
  }
  if (menu === 'industries') {
    return (
      <div className="grid grid-cols-4 gap-5">
        {industries.map((i) => (
          <Link key={i.slug} href={industryHref(i.slug)} className="group/i flex min-w-0 flex-col gap-3 text-ink no-underline">
            <span className="relative block aspect-[16/11] overflow-hidden rounded-[18px]" style={{ background: i.gradient }}>
              <svg viewBox="0 0 300 300" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" className="absolute right-0 bottom-0 h-[86%] w-[70%] transition-transform duration-500 group-hover/i:scale-105" style={{ transformOrigin: '100% 100%' }}>
                {ART[i.slug]}
              </svg>
              <span className="absolute bottom-3 left-3 flex flex-col items-start gap-1.5">
                {industryFocus[i.slug].map((f) => (
                  <span key={f} className="rounded-chip bg-white/85 px-2.5 py-1 text-[11.5px] font-semibold text-ink">
                    {f}
                  </span>
                ))}
              </span>
              <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-ink text-lime transition-transform duration-300 group-hover/i:rotate-[-45deg]">
                <ArrowIcon size={14} />
              </span>
            </span>
            <span className="flex flex-col gap-0.5 px-0.5">
              <span className="font-display text-[17px] font-semibold tracking-[-0.04em]">{i.name}</span>
              <span className="text-[13px] text-muted">{i.line}</span>
            </span>
          </Link>
        ))}
        <Footer lead={{ name: 'Not on the list? We build for any D2C brand', href: '/contact' }} links={[{ name: 'Our work', href: '/work' }, { name: 'Book a call', href: '/contact' }]} />
      </div>
    );
  }
  return (
    <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.25fr)] gap-x-8 gap-y-2">
      <Group icon="learn" title="Learn" links={resources.learn} />
      <Group icon="proof" title="Proof" links={resources.proof} />
      <Group icon="tools" title="Tools" links={resources.tools} />
      <Feature eyebrow="Free audit" title="Is your store leaving money on the table?" copy="A short call and a clear list of fixes." cta="Book an audit" href="/contact" />
      <Footer lead={{ name: 'Read the blog', href: '/blog' }} links={[{ name: 'Case studies', href: '/work' }, { name: 'Contact', href: '/contact' }]} />
    </div>
  );
}

const NAV: { label: string; menu?: Exclude<Menu, null>; href?: string }[] = [
  { label: 'Shopify Services', menu: 'services' },
  { label: 'Industries', menu: 'industries' },
  { label: 'Work', href: '/work' },
  { label: 'Resources', menu: 'resources' },
  { label: 'About', href: '/about' },
];

export function SiteHeader() {
  const [menu, setMenu] = useState<Menu>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const pointer = useRef<string>('mouse');

  // Desktop menus open on hover; a short delay lets the pointer cross the gap between the bar and the panel.
  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const hoverOpen = (m: Menu, e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    cancelClose();
    setMenu(m);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    cancelClose();
    closeTimer.current = window.setTimeout(() => setMenu(null), 160);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (setMenu(null), setMobile(false));
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      window.clearTimeout(closeTimer.current);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <header ref={ref} className="sticky top-0 z-50 gutter pt-3.5" onClickCapture={(e) => (e.target as HTMLElement).closest('a') && (setMenu(null), setMobile(false))}>
      <div className="relative mx-auto max-w-(--container-page)" onPointerEnter={(e) => e.pointerType === 'mouse' && cancelClose()} onPointerLeave={hoverClose}>
        <div className="flex items-center justify-between gap-4 rounded-chip border border-line bg-surface/85 py-2 pr-2 pl-5 backdrop-blur-md">
          <Link href="/" aria-label="Claraverse home" className="text-ink" onPointerEnter={hoverClose}>
            <Wordmark />
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-6.5 text-sm font-medium lg:flex">
            {NAV.map((n) =>
              n.menu ? (
                <button
                  key={n.label}
                  type="button"
                  aria-expanded={menu === n.menu}
                  onPointerEnter={(e) => hoverOpen(n.menu!, e)}
                  onPointerDown={(e) => (pointer.current = e.pointerType)}
                  onClick={() => {
                    // With a mouse, hover already opened it, so a click keeps it open; touch and keyboard toggle.
                    if (pointer.current === 'mouse' && menu === n.menu) return;
                    setMenu(menu === n.menu ? null : n.menu!);
                  }}
                  onKeyDown={() => (pointer.current = 'keyboard')}
                  className={cn('inline-flex items-center gap-1.5 transition-colors', menu === n.menu ? 'text-ink' : 'text-muted hover:text-ink')}
                >
                  {n.label} <Plus open={menu === n.menu} />
                </button>
              ) : (
                <Link key={n.label} href={n.href!} onPointerEnter={hoverClose} className="text-muted transition-colors hover:text-ink">
                  {n.label}
                </Link>
              ),
            )}
          </nav>
          <div className="flex items-center gap-1.5" onPointerEnter={hoverClose}>
            <Button href="/contact" arrow>
              Let’s talk
            </Button>
            <button type="button" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} onClick={() => setMobile(!mobile)} className="flex size-11 items-center justify-center rounded-full border border-line bg-surface lg:hidden">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {mobile ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>

        {menu ? (
          <>
            <div className="fixed inset-x-0 top-[84px] bottom-0 -z-10 hidden animate-in bg-ink/15 fade-in lg:block" onClick={() => setMenu(null)} onPointerEnter={hoverClose} aria-hidden="true" />
            {/* pt-2 bridges the gap under the bar so the pointer never leaves the menu on its way down. */}
            <div className="absolute inset-x-0 top-full hidden pt-2 lg:block" onPointerEnter={(e) => e.pointerType === 'mouse' && cancelClose()}>
              <div className="max-h-[calc(100vh-110px)] animate-in overflow-auto rounded-panel border border-line bg-surface p-7 shadow-float duration-300 fade-in slide-in-from-top-2">
                <MenuPanel menu={menu} />
              </div>
            </div>
          </>
        ) : null}

        {mobile ? (
          <div className="mt-2 max-h-[calc(100vh-100px)] animate-in overflow-auto rounded-card border border-line bg-surface p-2 shadow-float fade-in lg:hidden">
            <MobileGroup title="Shopify Services">
              {(['Migrate', 'Build', 'Automate', 'Integrate', 'Grow & care'] as const).map((g) => (
                <div key={g} className="flex flex-col gap-2 py-2">
                  <p className={panelHeading}>{g}</p>
                  {servicesIn(g).map((s) => (
                    <Link key={s.slug} href={serviceHref(s.slug)} className="text-[15px] font-medium">
                      {s.name}
                    </Link>
                  ))}
                </div>
              ))}
            </MobileGroup>
            <MobileGroup title="Industries">
              {industries.map((i) => (
                <Link key={i.slug} href={industryHref(i.slug)} className="py-1.5 text-[15px] font-medium">
                  {i.name}
                </Link>
              ))}
            </MobileGroup>
            <Link href="/work" className="block px-4 py-3.5 font-medium">
              Work
            </Link>
            <MobileGroup title="Resources">
              {[...resources.learn, ...resources.proof, ...resources.tools].map((r) => (
                <Link key={r.name} href={r.href} className="py-1.5 text-[15px] font-medium">
                  {r.name}
                </Link>
              ))}
            </MobileGroup>
            <Link href="/about" className="block px-4 py-3.5 font-medium">
              About
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}

function MobileGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-line last:border-0">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3.5 font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <Plus open={false} />
      </summary>
      <div className="flex flex-col px-4 pb-4">{children}</div>
    </details>
  );
}
