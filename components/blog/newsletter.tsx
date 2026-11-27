'use client';

import { useId, useState } from 'react';
import { coraBrowser } from '@/lib/cora-browser';
import { cn } from '@/lib/utils';

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** Newsletter sign-up. Sends the address to Cora as a lead tagged "newsletter". */
export function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'bad' | 'sending' | 'done' | 'failed'>('idle');
  const id = useId();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) return setState('bad');
    setState('sending');
    try {
      await coraBrowser().leads.create({ email: email.trim(), name: email.trim().split('@')[0], source: 'newsletter', message: 'Newsletter sign-up from the blog' }, { page: window.location.pathname });
      setState('done');
    } catch {
      setState('failed');
    }
  }

  return (
    <div className="grid items-center gap-x-12 gap-y-6 rounded-panel bg-mint p-[clamp(28px,5vw,56px)] lg:grid-cols-2">
      <div className="flex flex-col gap-3">
        <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">THE CLARAVERSE LETTER</p>
        <h2 className="m-0 font-display text-[clamp(26px,2.8vw,34px)] leading-[1.08] font-semibold tracking-[-0.055em]">One useful idea for your store, every two weeks.</h2>
      </div>
      {state === 'done' ? (
        <p className="m-0 text-base font-semibold" role="status">
          You’re in. The next letter lands in your inbox soon.
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-2.5">
          <div className="flex flex-wrap gap-2">
            <label htmlFor={id} className="sr-only">
              Email address
            </label>
            <input
              id={id}
              type="email"
              autoComplete="email"
              placeholder="you@brand.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state === 'bad') setState('idle');
              }}
              className={cn('h-[54px] min-w-0 flex-[1_1_220px] rounded-chip border-[1.5px] bg-surface px-[18px] text-[15px] outline-none focus:border-leaf', state === 'bad' ? 'border-error' : 'border-line-strong')}
            />
            <button type="submit" disabled={state === 'sending'} className="min-h-[54px] cursor-pointer rounded-chip border-0 bg-ink px-6 font-semibold text-paper disabled:opacity-60">
              {state === 'sending' ? 'Subscribing…' : 'Subscribe'}
            </button>
          </div>
          <span className={cn('text-[13px]', state === 'bad' || state === 'failed' ? 'text-error' : 'text-muted')} aria-live="polite">
            {state === 'bad' ? 'Enter a valid email' : state === 'failed' ? 'That didn’t go through. Please try again.' : 'No spam. Unsubscribe any time.'}
          </span>
        </form>
      )}
    </div>
  );
}
