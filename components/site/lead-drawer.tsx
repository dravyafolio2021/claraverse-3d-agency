'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { LeadForm } from './lead-form';

type Ctx = { open: (source?: string) => void };
const LeadDrawerContext = createContext<Ctx>({ open: () => {} });

/** Opens the "Start a project" drawer from any button on the page. */
export function useLeadDrawer() {
  return useContext(LeadDrawerContext);
}

export function LeadDrawerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [source, setSource] = useState('website');
  const [key, setKey] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((src = 'website') => {
    lastFocus.current = document.activeElement as HTMLElement;
    setSource(src);
    setKey((k) => k + 1);
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    panelRef.current?.focus();
    return () => {
      html.style.overflow = prev;
      lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close]);

  // Phones: drag the sheet down by its handle to close it.
  const drag = useRef<{ y: number; dy: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    drag.current = { y: e.clientY, dy: 0 };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || !panelRef.current) return;
    drag.current.dy = Math.max(0, e.clientY - drag.current.y);
    panelRef.current.style.transform = `translateY(${drag.current.dy}px)`;
  };
  const onUp = () => {
    if (!drag.current || !panelRef.current) return;
    const far = drag.current.dy > 110;
    panelRef.current.style.transition = 'transform .25s ease';
    panelRef.current.style.transform = '';
    const el = panelRef.current;
    window.setTimeout(() => (el.style.transition = ''), 260);
    drag.current = null;
    if (far) close();
  };

  return (
    <LeadDrawerContext.Provider value={{ open }}>
      {children}
      {isOpen ? (
        <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
          <div className="absolute inset-0 animate-in bg-ink/45 backdrop-blur-[3px] fade-in" onClick={close} aria-hidden="true" />
          <div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-title"
            className="relative flex max-h-[92svh] w-full animate-in flex-col overflow-hidden rounded-t-[28px] bg-paper shadow-float outline-none duration-300 ease-brand max-sm:slide-in-from-bottom sm:max-h-[min(720px,90vh)] sm:max-w-[620px] sm:rounded-panel sm:fade-in sm:zoom-in-95"
          >
            {/* Grab handle (phones) */}
            <div className="flex cursor-grab touch-none justify-center pt-2.5 pb-1 sm:hidden" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} aria-hidden="true">
              <span className="h-1.5 w-10 rounded-full bg-line-strong" />
            </div>
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 pt-2 pb-4 sm:px-7 sm:pt-6">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/team-dravya-portrait.webp" alt="" width={40} height={40} className="size-10 rounded-full bg-mint object-cover object-top" />
                <div className="flex flex-col">
                  <span id="lead-title" className="font-display text-[17px] leading-tight font-semibold tracking-[-0.04em]">Start a project</span>
                  <span className="flex items-center gap-1.5 text-[12px] text-muted">
                    <span className="size-1.5 rounded-full bg-leaf" /> Free plan · reply within one working day
                  </span>
                </div>
              </div>
              <button type="button" onClick={close} aria-label="Close" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink hover:bg-mint">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-[max(24px,env(safe-area-inset-bottom))] sm:px-7 sm:pt-6 sm:pb-7">
              <LeadForm key={key} source={source} onDone={close} />
            </div>
          </div>
        </div>
      ) : null}
    </LeadDrawerContext.Provider>
  );
}

/** A button that opens the project drawer. Styled like the brand Button. */
export function StartProjectButton({ children = 'Start a project', className, source }: { children?: React.ReactNode; className?: string; source?: string }) {
  const { open } = useLeadDrawer();
  return (
    <button type="button" onClick={() => open(source)} className={className}>
      {children}
    </button>
  );
}
