import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const textareaVariants = cva(
  'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
  {
    variants: {
      font: {
        sans: 'font-sans',
        mono: 'font-mono',
      },
    },
  }
);

type TTextareaProps = React.ComponentProps<'textarea'> &
  VariantProps<typeof textareaVariants>;

function Textarea({ className, font, ...props }: TTextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(textareaVariants({ font }), className)}
      {...props}
    />
  );
}

export { Textarea };
