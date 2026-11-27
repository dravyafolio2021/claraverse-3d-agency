import { cn } from '@/lib/utils';

type ArrowIconProps = { direction?: 'right' | 'up-right' | 'down'; className?: string; size?: number };

/** The one arrow used across the brand. Inherits colour from its parent. */
export function ArrowIcon({ direction = 'right', className, size = 16 }: ArrowIconProps) {
  const path = { right: 'M5 12h14M13 6l6 6-6 6', 'up-right': 'M7 17L17 7M9 7h8v8', down: 'M12 5v14M6 13l6 6 6-6' }[direction];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn('shrink-0', className)}>
      <path d={path} />
    </svg>
  );
}
