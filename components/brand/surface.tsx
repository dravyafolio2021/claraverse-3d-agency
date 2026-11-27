import { cn } from '@/lib/utils';
import { WORDMARK } from './wordmark-path';

/** White rounded card with a hairline border. */
export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('rounded-card border border-line bg-surface p-6', className)}>{children}</div>;
}

/** Small rounded label. `lime` for the highlighted state. */
export function Chip({ children, tone = 'mint', className }: { children: React.ReactNode; tone?: 'mint' | 'lime' | 'ink' | 'outline'; className?: string }) {
  const tones = {
    mint: 'bg-mint text-forest',
    lime: 'bg-lime text-ink',
    ink: 'bg-ink text-lime',
    outline: 'border border-line bg-surface text-ink',
  };
  return <span className={cn('inline-flex items-center gap-1.5 rounded-chip px-3 py-1.5 text-[12px] font-semibold', tones[tone], className)}>{children}</span>;
}

/** Big number with a lime/leaf suffix, e.g. 24+ or 92%. */
export function Stat({ value, suffix, label, onDark, className }: { value: string; suffix?: string; label: string; onDark?: boolean; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <p className={cn('m-0 font-display text-[clamp(32px,4vw,56px)] leading-none font-medium tracking-[-0.06em]', onDark ? 'text-paper' : 'text-ink')}>
        {value}
        {suffix ? <span className={onDark ? 'text-lime' : 'text-leaf'}>{suffix}</span> : null}
      </p>
      <p className={cn('m-0 text-sm font-medium', onDark ? 'text-subtle' : 'text-muted')}>{label}</p>
    </div>
  );
}

/** The claraverse wordmark, set in Unbounded. */
export function Wordmark({ className }: { className?: string }) {
  // Outlined SVG so the logo never depends on a font loading. Sized by font-size like the text it replaces.
  return (
    <span className={cn('inline-flex items-center text-[19px] leading-none text-current', className)}>
      <svg viewBox={`0 0 ${WORDMARK.w} ${WORDMARK.h}`} role="img" aria-label="claraverse" style={{ height: `${WORDMARK.h / 1000}em`, width: 'auto' }} fill="currentColor">
        <path d={WORDMARK.d} />
      </svg>
    </span>
  );
}
