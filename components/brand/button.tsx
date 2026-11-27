import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { ArrowIcon } from './arrow-icon';

export const brandButton = cva(
  'inline-flex items-center justify-center gap-2.5 rounded-chip font-semibold whitespace-nowrap transition-[background-color,color,transform,box-shadow] duration-200 ease-brand select-none disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary: 'bg-ink text-paper hover:bg-ink-2 [&_.btn-arrow]:text-lime',
        lime: 'bg-lime text-ink hover:bg-[#bff04f]',
        outline: 'border-[1.5px] border-ink text-ink hover:bg-ink hover:text-paper',
        soft: 'border border-line bg-surface text-ink hover:border-line-strong',
        ghost: 'text-forest hover:text-ink',
      },
      size: {
        sm: 'min-h-10 px-4 text-[13px]',
        md: 'min-h-12 px-5 text-sm',
        lg: 'min-h-14 px-7 text-[15px]',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

type BrandButtonProps = VariantProps<typeof brandButton> & {
  children: React.ReactNode;
  href?: string;
  arrow?: boolean;
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

/** Brand button. Pass `href` for a link, otherwise renders a <button>. */
export function Button({ variant, size, href, arrow, className, children, ...rest }: BrandButtonProps) {
  const classes = cn(brandButton({ variant, size }), className);
  const content = (
    <>
      {children}
      {arrow ? <ArrowIcon className="btn-arrow" /> : null}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
