import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const pageContainerVariants = cva(['mx-auto w-full @container px-6 xl:px-10'], {
  variants: {
    size: {
      small: 'max-w-[768px]',
      default: 'max-w-[1200px]',
      large: 'max-w-[1600px]',
      full: 'max-w-none',
    },
    spacing: {
      none: '',
      md: 'py-6',
      lg: 'py-8',
      xl: 'py-10',
    },
  },
  defaultVariants: {
    size: 'default',
    spacing: 'none',
  },
});

type TPageContainerProps = React.ComponentProps<'div'> &
  VariantProps<typeof pageContainerVariants>;

function PageContainer({
  className,
  size,
  spacing,
  ...props
}: TPageContainerProps) {
  return (
    <div
      data-slot="page-container"
      {...props}
      className={cn(pageContainerVariants({ size, spacing }), className)}
    />
  );
}

export { PageContainer, pageContainerVariants, type TPageContainerProps };
