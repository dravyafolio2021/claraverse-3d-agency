import { cn } from '@/lib/utils';

/** Small uppercase label above a heading. `onDark` switches to Signal Lime. */
export function Eyebrow({ children, onDark, dot, className }: { children: React.ReactNode; onDark?: boolean; dot?: boolean; className?: string }) {
  return (
    <p className={cn('m-0 inline-flex items-center gap-2.5 font-display text-eyebrow font-semibold uppercase', onDark ? 'text-lime' : 'text-forest', className)}>
      {dot ? <span className="size-2 rounded-full bg-lime shadow-[0_0_0_4px_rgba(203,255,101,0.25)]" /> : null}
      {children}
    </p>
  );
}

type HeadingSize = 'hero' | 'h1' | 'h2' | 'h3';
const sizeClass: Record<HeadingSize, string> = {
  hero: 'text-hero font-semibold',
  h1: 'text-h1 font-semibold',
  h2: 'text-h2 font-semibold',
  h3: 'text-h3 font-semibold',
};

/** Display heading in Unbounded. Wrap the second phrase in <Muted> for the two-tone brand headline. */
export function Heading({
  as: Tag = 'h2',
  size = 'h2',
  className,
  children,
}: {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  size?: HeadingSize;
  className?: string;
  children: React.ReactNode;
}) {
  return <Tag className={cn('m-0 font-display text-balance', sizeClass[size], className)}>{children}</Tag>;
}

export function Muted({ children }: { children: React.ReactNode }) {
  return <span className="headline-muted">{children}</span>;
}

/** Intro paragraph under a heading. */
export function Lead({ children, onDark, className }: { children: React.ReactNode; onDark?: boolean; className?: string }) {
  return <p className={cn('m-0 max-w-[560px] text-lead', onDark ? 'text-subtle' : 'text-muted', className)}>{children}</p>;
}
