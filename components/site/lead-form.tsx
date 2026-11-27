'use client';

import { useId, useState } from 'react';
import { ArrowIcon, Button } from '@/components/brand';
import { coraBrowser } from '@/lib/cora-browser';
import { contact } from '@/lib/site-data';
import { cn } from '@/lib/utils';

export const LEAD_NEEDS = ['A new 3D Shopify store', 'AI agents for my store', 'More sales from my traffic', 'Move or rebuild on Shopify'] as const;
export const LEAD_SIZES = ['Pre-launch', 'Under ₹10 lakh a month', '₹10 lakh to ₹1 crore', 'Over ₹1 crore a month'] as const;

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const URL_RE = /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/;

type Status = 'idle' | 'sending' | 'sent' | 'failed';

/** Three-step project enquiry. Sends a lead to the Cora workspace; falls back to email if the request fails. */
export function LeadForm({ source = 'website', onDone, className }: { source?: string; onDone?: () => void; className?: string }) {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState<number | null>(null);
  const [size, setSize] = useState<number | null>(null);
  const [values, setValues] = useState({ name: '', email: '', url: '', phone: '' });
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>('idle');

  const errors = {
    name: values.name.trim() ? '' : 'Tell us your name',
    email: EMAIL.test(values.email.trim()) ? '' : 'Enter a valid work email',
    url: !values.url.trim() || URL_RE.test(values.url.trim()) ? '' : 'Check the URL, like yourbrand.com',
    phone: !values.phone.trim() || values.phone.replace(/\D/g, '').length >= 8 ? '' : 'Check the number',
  };
  const valid = !Object.values(errors).some(Boolean);
  const needLabel = need !== null ? LEAD_NEEDS[need] : 'your project';

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) {
      setTried(true);
      return;
    }
    setStatus('sending');
    const message = [`Needs: ${needLabel}`, `Store size: ${size !== null ? LEAD_SIZES[size] : 'Not given'}`, values.url && `Store: ${values.url}`].filter(Boolean).join('\n');
    try {
      await coraBrowser().leads.create(
        { name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim() || undefined, message, source, need: needLabel, store_size: size !== null ? LEAD_SIZES[size] : undefined, store_url: values.url.trim() || undefined },
        { page: typeof window !== 'undefined' ? window.location.pathname : undefined },
      );
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  function reset() {
    setStep(0);
    setNeed(null);
    setSize(null);
    setValues({ name: '', email: '', url: '', phone: '' });
    setTried(false);
    setStatus('idle');
  }

  if (status === 'sent' || status === 'failed') {
    const sent = status === 'sent';
    const mailBody = encodeURIComponent(`Hi Claraverse,\n\nI'd like help with: ${needLabel}.\nStore size: ${size !== null ? LEAD_SIZES[size] : '—'}\nStore: ${values.url || '—'}\nWhatsApp: ${values.phone || '—'}\n\n${values.name}`);
    return (
      <div className={cn('flex flex-col items-start gap-4', className)} role="status">
        <span className={cn('rounded-chip px-2.5 py-1 text-[11px] font-bold tracking-[0.08em]', sent ? 'bg-lime text-ink' : 'bg-mint text-forest')}>{sent ? 'RECEIVED' : 'ONE MORE STEP'}</span>
        <p className="m-0 font-display text-[28px] leading-[1.1] font-semibold tracking-[-0.05em]">{sent ? `Thanks, ${values.name.trim().split(' ')[0]}. Your plan is on its way.` : 'We couldn’t send that just now.'}</p>
        <p className="m-0 text-[15px] leading-relaxed text-muted">
          {sent ? (
            <>
              You asked about <b className="text-ink">{needLabel.toLowerCase()}</b>. A Claraverse lead will reply to {values.email.trim()} within one working day.
            </>
          ) : (
            <>
              Please email us instead and we’ll reply within one working day: <b className="text-ink select-all">{contact.email}</b>
            </>
          )}
        </p>
        {sent ? (
          <Button onClick={onDone ?? reset}>{onDone ? 'Done' : 'Send another'}</Button>
        ) : (
          <div className="flex flex-wrap gap-2">
            <Button href={`mailto:${contact.email}?subject=${encodeURIComponent('Project enquiry')}&body=${mailBody}`}>Email us</Button>
            <Button variant="soft" onClick={() => setStatus('idle')}>Try again</Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col gap-6', className)}>
      <div className="flex items-center gap-2">
        <ol className="m-0 flex flex-1 list-none items-center gap-1.5 p-0" aria-label={`Step ${step + 1} of 3`}>
          {['Need', 'Store', 'Contact'].map((l, i) => (
            <li key={l} className="flex flex-1 flex-col gap-1.5">
              <span className={cn('h-1 rounded-full transition-colors duration-300', i <= step ? 'bg-leaf' : 'bg-[#e1e7da]')} />
              <span className={cn('text-[11px] font-semibold tracking-[0.04em]', i === step ? 'text-ink' : 'text-sage')}>{l}</span>
            </li>
          ))}
        </ol>
        {step > 0 ? (
          <button type="button" onClick={() => setStep(step - 1)} className="-mt-4 ml-2 text-[13px] font-semibold text-forest hover:text-ink">
            Back
          </button>
        ) : null}
      </div>

      {step === 0 ? <ChoiceStep title="What do you need help with?" options={LEAD_NEEDS} icons={NEED_ICONS} value={need} onPick={(i) => (setNeed(i), setStep(1))} /> : null}

      {step === 1 ? (
        <div className="flex flex-col gap-3.5">
          <ChoiceStep title="Roughly how big is your store today?" options={LEAD_SIZES} value={size} onPick={(i) => (setSize(i), setStep(2))} />
        </div>
      ) : null}

      {step === 2 ? (
        <form onSubmit={submit} noValidate className="flex flex-col gap-3.5">
          <p className="m-0 font-display text-[clamp(19px,2.2vw,22px)] font-semibold tracking-[-0.045em]">Where should we send your plan?</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Your name" value={values.name} error={tried ? errors.name : ''} autoComplete="name" onChange={(v) => setValues({ ...values, name: v })} />
            <Field label="Work email" type="email" value={values.email} error={tried ? errors.email : ''} autoComplete="email" placeholder="you@brand.com" onChange={(v) => setValues({ ...values, email: v })} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Store URL" optional value={values.url} error={tried ? errors.url : ''} placeholder="yourbrand.com" autoComplete="url" onChange={(v) => setValues({ ...values, url: v })} />
            <Field label="WhatsApp" optional type="tel" value={values.phone} error={tried ? errors.phone : ''} placeholder="+91 98xxx xxxxx" autoComplete="tel" onChange={(v) => setValues({ ...values, phone: v })} />
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button type="submit" size="lg" arrow disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Get my plan'}
            </Button>
            <span className="text-[13px] text-sage">No spam. One reply from a real person.</span>
          </div>
        </form>
      ) : null}
    </div>
  );
}

const NEED_ICONS = [
  <path key="a" d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9" />,
  <path key="b" d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />,
  <path key="c" d="M4 18l6-6 4 4 6-8M14 8h6v6" />,
  <path key="d" d="M4 8h13l-3-3M20 16H7l3 3" />,
];

function ChoiceStep({ title, options, value, onPick, icons }: { title: string; options: readonly string[]; value: number | null; onPick: (i: number) => void; icons?: React.ReactNode[] }) {
  return (
    <fieldset className="m-0 flex flex-col border-0 p-0">
      <legend className="mb-3.5 p-0 font-display text-[clamp(19px,2.2vw,22px)] font-semibold tracking-[-0.045em]">{title}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((label, i) => {
          const on = value === i;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(i)}
              className={cn(
                'group flex min-h-14 items-center gap-3 rounded-[16px] border px-3.5 py-2.5 text-left text-[14.5px] leading-snug font-semibold transition-[border-color,background-color,transform] duration-200 active:scale-[0.99]',
                on ? 'border-ink bg-lime' : 'border-line bg-surface hover:border-ink',
              )}
            >
              {icons ? (
                <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-[11px] transition-colors', on ? 'bg-ink text-lime' : 'bg-mint text-forest group-hover:bg-ink group-hover:text-lime')}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[i]}</svg>
                </span>
              ) : null}
              <span className="flex-1">{label}</span>
              <span className={cn('shrink-0 transition-[opacity,transform] duration-200', on ? 'opacity-100' : 'opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100')}>
                <ArrowIcon size={14} />
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Field({
  label,
  value,
  onChange,
  error,
  optional,
  type = 'text',
  placeholder,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  optional?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  const id = useId();
  return (
    <label htmlFor={id} className="flex flex-col gap-1.5 text-[13px] font-semibold">
      <span>
        {label}
        {optional ? <span className="font-normal text-sage"> (optional)</span> : null}
      </span>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        onChange={(e) => onChange(e.target.value)}
        className={cn('h-12 rounded-[14px] border-[1.5px] bg-surface px-4 text-[15px] font-normal outline-none transition-colors focus:border-leaf', error ? 'border-error' : 'border-line-strong')}
      />
      {error ? <span className="text-[12px] font-medium text-error">{error}</span> : null}
    </label>
  );
}
