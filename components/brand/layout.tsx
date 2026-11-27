import { cn } from '@/lib/utils';

type Tone = 'paper' | 'mint' | 'ink' | 'none';

const toneClass: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  mint: 'bg-mint text-ink',
  ink: 'bg-ink text-paper',
  none: '',
};

/** Centred page column with the standard side gutter. */
export function Container({ className, wide, children }: { className?: string; wide?: boolean; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full gutter', wide ? 'max-w-(--container-wide)' : 'max-w-(--container-page)', className)}>{children}</div>;
}

/** Vertical rhythm for a page section. Use `panel` for an inset rounded band (no sharp edges). */
export function Section({
  id,
  tone = 'none',
  panel,
  className,
  children,
}: {
  id?: string;
  tone?: Tone;
  panel?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  if (panel) {
    return (
      <section id={id} className="scroll-mt-28 gutter pt-16 md:pt-24 lg:pt-28">
        <div className={cn('mx-auto max-w-(--container-wide) rounded-panel p-7 md:p-12 lg:p-16', toneClass[tone], className)}>{children}</div>
      </section>
    );
  }
  return (
    <section id={id} className={cn('scroll-mt-28 pt-16 md:pt-24 lg:pt-28', toneClass[tone], className)}>
      {children}
    </section>
  );
}
