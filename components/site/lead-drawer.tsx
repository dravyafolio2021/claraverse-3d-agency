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
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    panelRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close]);

  return (
    <LeadDrawerContext.Provider value={{ open }}>
      {children}
      {isOpen ? (
        <div className="fixed inset-0 z-[90]">
          <div className="absolute inset-0 animate-in bg-ink/40 backdrop-blur-[3px] fade-in" onClick={close} aria-hidden="true" />
          <div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Start a project"
            className="absolute inset-y-0 right-0 flex w-full max-w-[520px] animate-in flex-col overflow-hidden bg-paper shadow-float outline-none duration-500 ease-brand slide-in-from-right sm:rounded-l-panel"
          >
            <div className="flex items-center justify-between gap-3 px-6 pt-6">
              <span className="font-display text-[17px] font-semibold tracking-[-0.04em]">Start a project</span>
              <button type="button" onClick={close} aria-label="Close" className="flex size-10 items-center justify-center rounded-full border border-line bg-surface hover:border-line-strong">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 pt-6 pb-8">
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
