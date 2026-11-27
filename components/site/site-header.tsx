'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowIcon, Button, Wordmark } from '@/components/brand';
import { industries, industryFocus, industryHref, resources, serviceHref, servicesIn } from '@/lib/site-data';
import { cn } from '@/lib/utils';

type Menu = 'services' | 'industries' | 'resources' | null;

const panelHeading = 'm-0 text-[11px] font-semibold tracking-[0.14em] text-sage uppercase';
const panelLink = 'text-[15px] font-medium text-ink hover:text-forest';

function Plus({ open }: { open: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" className={cn('transition-transform duration-200', open && 'rotate-45')}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function SideCard({ eyebrow, title, copy, cta, href }: { eyebrow: string; title: string; copy?: string; cta: string; href: string }) {
  return (
    <div className="flex flex-col gap-3 self-start rounded-tile bg-ink p-5.5 text-paper">
      <p className={cn(panelHeading, 'text-lime')}>{eyebrow}</p>
      <p className="m-0 font-display text-[19px] leading-[1.2] font-semibold tracking-[-0.04em]">{title}</p>
      {copy ? <p className="m-0 text-[13.5px] leading-[1.55] text-subtle">{copy}</p> : null}
      <Link href={href} className="mt-1 inline-flex items-center gap-2 self-start rounded-chip bg-lime px-4 py-2.5 text-[13px] font-bold text-ink">
        {cta} <ArrowIcon direction="up-right" size={15} />
      </Link>
    </div>
  );
}

function Column({ title, links }: { title: string; links: { name: string; href: string }[] }) {
  return (
    <div className="flex min-w-0 flex-col gap-3.5">
      <p className={panelHeading}>{title}</p>
      {links.map((l) => (
        <Link key={l.href + l.name} href={l.href} className={panelLink}>
          {l.name}
        </Link>
      ))}
    </div>
  );
}

function Intro({ eyebrow, title, copy, cta, href }: { eyebrow: string; title: string; copy: string; cta?: string; href?: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-3.5">
      <p className={panelHeading}>{eyebrow}</p>
      <p className="m-0 font-display text-[22px] leading-[1.15] font-semibold tracking-[-0.045em] text-ink">{title}</p>
      <p className="m-0 text-sm leading-relaxed text-muted">{copy}</p>
      {cta && href ? (
        <Link href={href} className="mt-1 inline-flex items-center gap-2 self-start rounded-chip border-[1.5px] border-ink px-4 py-2.5 text-[13px] font-bold">
          {cta} <ArrowIcon direction="up-right" size={15} />
        </Link>
      ) : null}
    </div>
  );
}

const toLinks = (items: { slug: string; name: string }[]) => items.map((s) => ({ name: s.name, href: serviceHref(s.slug) }));

function MenuPanel({ menu }: { menu: Exclude<Menu, null> }) {
  if (menu === 'services') {
    return (
      <div className="grid gap-7 lg:grid-cols-[1.3fr_repeat(4,1fr)_1.2fr]">
        <Intro eyebrow="Shopify services" title="Migrate, build, automate and grow on Shopify" copy="3D stores, AI agents and ongoing care for D2C brands in India, the US and Europe." cta="All services" href="/#services" />
        <Column title="Migrate" links={toLinks(servicesIn('Migrate'))} />
        <Column title="Build" links={toLinks(servicesIn('Build'))} />
        <Column title="Automate & integrate" links={toLinks(servicesIn('Automate', 'Integrate'))} />
        <Column title="Grow & care" links={toLinks(servicesIn('Grow & care'))} />
        <SideCard eyebrow="Tool" title="Shopify plan calculator" copy="Which plan pays off at your revenue: Basic, Grow, Advanced or Plus." cta="Calculate" href="/tools/shopify-plan-calculator" />
      </div>
    );
  }
  if (menu === 'industries') {
    return (
      <div className="grid gap-7 lg:grid-cols-[1.4fr_repeat(4,1fr)_1.3fr]">
        <Intro eyebrow="Industries" title="Shopify, built for your category" copy="We know what makes each category sell online, from routines to reorders." />
        {industries.map((i) => (
          <div key={i.slug} className="flex min-w-0 flex-col gap-3.5">
            <Link href={industryHref(i.slug)} className={cn(panelHeading, 'hover:text-forest')}>
              {i.name}
            </Link>
            {industryFocus[i.slug].map((f) => (
              <Link key={f} href={industryHref(i.slug)} className={panelLink}>
                {f}
              </Link>
            ))}
          </div>
        ))}
        <SideCard eyebrow="Your category" title="Not on the list?" copy="We build for any D2C brand selling on Shopify. Tell us about yours." cta="Talk to us" href="/contact" />
      </div>
    );
  }
  return (
    <div className="grid gap-7 lg:grid-cols-[1.4fr_repeat(3,1fr)_1.3fr]">
      <Intro eyebrow="Resources" title="Learn how stores grow on Shopify" copy="Playbooks, case studies and tools from the work we do every day." />
      <Column title="Learn" links={resources.learn} />
      <Column title="Proof" links={resources.proof} />
      <Column title="Tools" links={resources.tools} />
      <SideCard eyebrow="Store audit" title="Is your store leaving money on the table?" cta="Book an audit" href="/contact" />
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
              <div className="max-h-[calc(100vh-110px)] animate-in overflow-auto rounded-panel border border-line bg-surface p-9 shadow-float duration-300 fade-in slide-in-from-top-2">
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
