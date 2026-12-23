import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const eyebrowVariants = cva(
  'pointer-events-none inline-flex font-mono font-medium uppercase w-fit shrink-0 items-center justify-center rounded-md text-xs whitespace-nowrap border-transparent',
  {
    variants: {
      variant: {
        primary: 'text-foreground',
        secondary: 'text-primary/80 dark:text-primary-foreground/80',
        gold: 'dark:text-gold-300 text-gold-500',
      },
      size: {
        xs: 'text-xs',
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

type TEyebrowProps = useRender.ComponentProps<'span'> &
  VariantProps<typeof eyebrowVariants>;

function Eyebrow({
  className,
  variant,
  size,
  render,
  ...props
}: TEyebrowProps) {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(eyebrowVariants({ variant, size }), className),
      },
      props
    ),
    render,
    state: {
      slot: 'eyebrow',
    },
  });
}

export { Eyebrow, eyebrowVariants, type TEyebrowProps };
