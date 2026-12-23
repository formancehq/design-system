import { Input as InputPrimitive } from '@base-ui/react/input';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const inputVariants = cva(
  [
    'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex w-full min-w-0 rounded-md border bg-muted-lighter px-3 py-1 text-base transition-[color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
    'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
    'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
    '[&[readonly]]:text-muted-foreground',
  ],
  {
    variants: {
      size: {
        sm: 'h-7',
        md: 'h-8',
        lg: 'h-9',
      },
      font: {
        sans: '',
        mono: 'font-mono',
      },
    },
    defaultVariants: {
      size: 'md',
      font: 'sans',
    },
  }
);

function Input({
  className,
  type,
  size = 'md',
  font = 'sans',
  ...props
}: Omit<React.ComponentProps<'input'>, 'size'> &
  VariantProps<typeof inputVariants>) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(inputVariants({ size, font }), className)}
      {...props}
    />
  );
}

export { Input };
