'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowIcon, Button, Wordmark } from '@/components/brand';
import { contact, industries, industryFocus, industryHref, resources, serviceHref, servicesIn, socials } from '@/lib/site-data';
import { SOCIAL_ICONS } from './social-icons';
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
    <header ref={ref} className="sticky top-0 z-50 gutter pt-2 lg:pt-3.5" onClickCapture={(e) => (e.target as HTMLElement).closest('a') && (setMenu(null), setMobile(false))}>
      <div className="relative mx-auto max-w-(--container-page)" onPointerEnter={(e) => e.pointerType === 'mouse' && cancelClose()} onPointerLeave={hoverClose}>
        <div className="flex items-center justify-between gap-3 rounded-chip border border-line bg-surface/85 py-1.5 pr-1.5 pl-4 backdrop-blur-md lg:gap-4 lg:py-2 lg:pr-2 lg:pl-5">
          <Link href="/" aria-label="Claraverse home" className="text-ink" onPointerEnter={hoverClose}>
            <Wordmark className="text-[16px] lg:text-[19px]" />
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
            <Button href="/contact" arrow className="hidden sm:inline-flex">
              Let’s talk
            </Button>
            <Button href="/contact" size="sm" className="min-h-9 px-3.5 sm:hidden">
              Let’s talk
            </Button>
            <button type="button" aria-label="Open menu" aria-expanded={mobile} aria-controls="site-drawer" onClick={() => setMobile(true)} className="flex size-9 items-center justify-center rounded-full bg-paper text-ink sm:size-11 lg:hidden">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 8h16M4 16h10" />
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

        <MobileDrawer open={mobile} onClose={() => setMobile(false)} />
      </div>
    </header>
  );
}

const DRAWER_GROUPS: { title: string; groups: { heading?: string; links: L[] }[] }[] = [
  {
    title: 'Shopify services',
    groups: [
      { heading: 'Build', links: toLinks(servicesIn('Build')) },
      { heading: 'AI & systems', links: toLinks(servicesIn('Automate', 'Integrate')) },
      { heading: 'Grow & care', links: toLinks(servicesIn('Grow & care')) },
      { heading: 'Migrate to Shopify', links: toLinks(servicesIn('Migrate')) },
    ],
  },
  { title: 'Industries', groups: [{ links: industries.map((i) => ({ name: i.name, href: industryHref(i.slug) })) }] },
  { title: 'Resources', groups: [{ links: [...resources.learn, ...resources.proof, ...resources.tools] }] },
];

/** Phones and tablets: a right-hand drawer with the full menu, grouped and collapsible. */
function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (open) {
      document.documentElement.style.overflow = 'hidden';
      lenis?.stop();
      panel.current?.querySelector<HTMLElement>('button')?.focus();
    } else {
      document.documentElement.style.overflow = '';
      lenis?.start();
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const row = 'flex w-full items-center justify-between py-4 font-display text-[22px] font-semibold tracking-[-0.045em] text-ink no-underline';
  return (
    <div className={cn('fixed inset-0 z-[70] lg:hidden', open ? '' : 'pointer-events-none')} aria-hidden={!open} inert={!open}>
      <div className={cn('absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0')} onClick={onClose} />
      <div
        ref={panel}
        id="site-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cn('absolute inset-y-0 right-0 flex w-[min(400px,88vw)] flex-col bg-surface shadow-[-24px_0_60px_rgba(7,16,9,0.18)] transition-transform duration-[400ms] ease-[cubic-bezier(.2,.7,.2,1)]', open ? 'translate-x-0' : 'translate-x-full')}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <Wordmark className="text-[16px]" />
          <button type="button" aria-label="Close menu" onClick={onClose} className="flex size-9 items-center justify-center rounded-full bg-paper text-ink">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-5">
          {DRAWER_GROUPS.map((d) => (
            <details key={d.title} className="group border-b border-line">
              <summary className={cn(row, 'cursor-pointer list-none [&::-webkit-details-marker]:hidden')}>
                {d.title}
                <span className="flex size-7 items-center justify-center rounded-full bg-paper transition-transform duration-200 group-open:rotate-45">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <div className="flex flex-col gap-5 pb-5">
                {d.groups.map((g, i) => (
                  <div key={g.heading || i} className="flex flex-col gap-1">
                    {g.heading ? <p className={cn(panelHeading, 'mb-1')}>{g.heading}</p> : null}
                    {g.links.map((l) => (
                      <Link key={l.href + l.name} href={l.href} className="py-1.5 text-[15px] font-medium text-muted no-underline hover:text-ink">
                        {l.name}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </details>
          ))}
          {[
            { name: 'Work', href: '/work' },
            { name: 'About', href: '/about' },
            { name: 'Journal', href: '/blog' },
            { name: 'Contact', href: '/contact' },
          ].map((l) => (
            <Link key={l.href} href={l.href} className={cn(row, 'border-b border-line')}>
              {l.name}
              <ArrowIcon size={16} className="text-forest" />
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-4 border-t border-line bg-paper px-5 pt-5 pb-[max(20px,env(safe-area-inset-bottom))]">
          <Button href="/contact" variant="lime" arrow className="w-full">
            Start a project
          </Button>
          <div className="flex items-center justify-between gap-3">
            <a href={`mailto:${contact.email}`} className="text-[14px] font-semibold text-ink no-underline">
              {contact.email}
            </a>
            <span className="flex gap-2">
              {socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Claraverse on ${s.label}`} className="flex size-9 items-center justify-center rounded-full border border-line bg-surface text-ink">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={SOCIAL_ICONS[s.icon]} /></svg>
                </a>
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
