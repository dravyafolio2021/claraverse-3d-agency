'use client';

import { useId, useRef, useState } from 'react';
import { ArrowIcon, Button } from '@/components/brand';
import { Field } from '@/components/site/lead-form';
import { coraBrowser } from '@/lib/cora-browser';
import { contact } from '@/lib/site-data';
import { cn } from '@/lib/utils';

const TOPICS = ['General', 'Existing client', 'Partnership', 'Careers', 'Press'] as const;
const CONTACT_FORM_KEY = 'frm_f99851f0';
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** General contact form for anything that isn't a new project. Sends to Cora; falls back to email. */
export function MessageForm() {
  const [topic, setTopic] = useState(0);
  const [v, setV] = useState({ name: '', email: '', company: '', msg: '' });
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const msgId = useId();
  const request = useRef<{ signature: string; id: string } | null>(null);
  const inFlight = useRef(false);

  const errors = {
    name: v.name.trim() ? '' : 'Tell us your name',
    email: EMAIL.test(v.email.trim()) ? '' : 'Enter a valid email',
    msg: v.msg.trim().length < 5 ? 'Add a short message' : v.msg.trim().length > 2000 ? 'Keep your message under 2,000 characters' : '',
  };
  const shown = tried ? errors : { name: '', email: '', msg: '' };
  const set = (k: keyof typeof v) => (val: string) => setV((s) => ({ ...s, [k]: val }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (Object.values(errors).some(Boolean)) return setTried(true);
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus('sending');
    try {
      const values = { topic: TOPICS[topic], name: v.name.trim(), email: v.email.trim(), company: v.company.trim(), message: v.msg.trim() };
      const signature = JSON.stringify(values);
      if (request.current?.signature !== signature) {
        request.current = { signature, id: crypto.randomUUID() };
      }
      const page = new URL(window.location.href);
      const utm = Object.fromEntries(['source', 'medium', 'campaign', 'term', 'content'].flatMap((key) => {
        const value = page.searchParams.get(`utm_${key}`);
        return value ? [[key, value]] : [];
      }));
      const submission = await coraBrowser().forms.submit(CONTACT_FORM_KEY, values, {
        idempotencyKey: request.current.id,
        page: `${page.origin}${page.pathname}`,
        utm,
      });
      if (submission.status !== 'received' || !submission.id) throw new Error('No submission receipt');
      setStatus('sent');
    } catch {
      setStatus('failed');
    } finally {
      inFlight.current = false;
    }
  }

  if (status === 'sent' || status === 'failed') {
    const sent = status === 'sent';
    return (
      <div className="flex flex-col items-start gap-3 rounded-card border border-line bg-surface p-7" role="status">
        <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">{sent ? 'MESSAGE SENT' : 'NOT SENT'}</p>
        <p className="m-0 font-display text-[26px] font-semibold tracking-[-0.05em]">{sent ? `Thanks, ${v.name.trim().split(' ')[0]}.` : 'That didn’t go through.'}</p>
        <p className="m-0 text-[15px] leading-relaxed text-muted">
          {sent ? (
            <>
              Your {TOPICS[topic].toLowerCase()} message is with the right person. We’ll reply to <b className="text-ink">{v.email.trim()}</b> within one working day.
            </>
          ) : (
            <>
              Please email us instead: <b className="select-all text-ink">{contact.email}</b>
            </>
          )}
        </p>
        {sent ? (
          <Button
            variant="soft"
            onClick={() => {
              request.current = null;
              setV({ name: '', email: '', company: '', msg: '' });
              setTried(false);
              setStatus('idle');
            }}
          >
            Send another
          </Button>
        ) : (
          <div className="flex flex-wrap gap-2">
            <Button href={`mailto:${contact.email}?subject=${encodeURIComponent(`${TOPICS[topic]} enquiry`)}&body=${encodeURIComponent(v.msg)}`}>Email us</Button>
            <Button variant="soft" onClick={() => setStatus('idle')}>
              Try again
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-2 p-0 text-[13px] font-semibold">Topic</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t, i) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === i}
              onClick={() => setTopic(i)}
              className={cn('min-h-10 cursor-pointer rounded-chip border-[1.5px] px-4 text-sm font-semibold text-ink transition-colors', topic === i ? 'border-ink bg-lime' : 'border-line bg-surface hover:border-line-strong')}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Name" value={v.name} onChange={set('name')} error={shown.name} placeholder="Your name" autoComplete="name" />
        <Field label="Email" type="email" value={v.email} onChange={set('email')} error={shown.email} placeholder="you@company.com" autoComplete="email" />
      </div>
      <Field label="Company or store" optional value={v.company} onChange={set('company')} placeholder="yourbrand.com" autoComplete="organization" />
      <label htmlFor={msgId} className="flex flex-col gap-1.5 text-[13px] font-semibold">
        Message
        <textarea
          id={msgId}
          rows={5}
          maxLength={2000}
          value={v.msg}
          placeholder="How can we help?"
          aria-invalid={!!shown.msg}
          onChange={(e) => set('msg')(e.target.value)}
          className={cn('resize-y rounded-field border-[1.5px] bg-surface px-4 py-3.5 text-[15px] font-normal outline-none transition-colors focus:border-leaf', shown.msg ? 'border-error' : 'border-line-strong')}
        />
        {shown.msg ? <span className="text-[12px] font-medium text-error">{shown.msg}</span> : null}
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === 'sending'} className="inline-flex min-h-[54px] cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[15px] font-semibold text-paper disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send message'} <ArrowIcon className="text-lime" />
        </button>
        <span className="text-[13px] text-muted">We never share your details.</span>
      </div>
    </form>
  );
}
