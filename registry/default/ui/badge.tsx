import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'items-center flex whitespace-nowrap w-fit border border-transparent rounded-full font-medium text-[var(--tag-foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 font-medium font-mono leading-none [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        outline: 'border-border text-foreground',
        slate: 'bg-emerald-300 text-emerald-800',
        valid: 'bg-valid text-valid-foreground',
        destructive: 'bg-destructive text-destructive-foreground',
        info: 'bg-info text-info-foreground',
        warning: 'bg-warning text-warning-foreground',

        red: 'bg-red-background text-red-foreground',
        orange: 'bg-orange-background text-orange-foreground',
        amber: 'bg-amber-background text-amber-foreground',
        yellow: 'bg-yellow-background text-yellow-foreground',
        lime: 'bg-lime-background text-lime-foreground',
        green: 'bg-green-background text-green-foreground',
        teal: 'bg-teal-background text-teal-foreground',
        cyan: 'bg-cyan-background text-cyan-foreground',
        sky: 'bg-sky-background text-sky-foreground',
        blue: 'bg-blue-background text-blue-foreground',
        indigo: 'bg-indigo-background text-indigo-foreground',
        violet: 'bg-violet-background text-violet-foreground',
        purple: 'bg-purple-background text-purple-foreground',
        fuchsia: 'bg-fuchsia-background text-fuchsia-foreground',
        pink: 'bg-pink-background text-pink-foreground',
        rose: 'bg-rose-background text-rose-foreground',
        zinc: 'bg-zinc-background text-zinc-foreground',
      },
      size: {
        sm: "h-5 px-1.5 gap-1 text-[10px]/none [&_svg:not([class*='size-'])]:size-2.5",
        md: "h-6 px-2.5 gap-2 has-[>svg]:gap-1 text-xs/none [&_svg:not([class*='size-'])]:size-3",
        lg: "h-7 px-3 gap-2 has-[>svg]:gap-1.5 text-sm/none [&_svg:not([class*='size-'])]:size-3.5",
      },
      casing: {
        uppercase: 'uppercase tracking-wide',
        normal: 'normal-case tracking-tight',
      },
      isDisabled: {
        true: 'cursor-not-allowed opacity-50',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      casing: 'uppercase',
    },
  }
);

export type TBadgeProps = useRender.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants>;

function Badge({
  className,
  variant = 'primary',
  size = 'md',
  casing = 'uppercase',
  isDisabled,
  render,
  ...props
}: TBadgeProps) {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(
          badgeVariants({ variant, size, casing, isDisabled }),
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: 'badge',
      variant,
    },
  });
}

export { Badge, badgeVariants };
