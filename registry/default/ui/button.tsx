import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { Slot as SlotPrimitive } from 'radix-ui';
import * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'relative inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-md text-sm ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 font-mono font-medium leading-normal',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',

        emerald: 'bg-emerald-600 text-emerald-50 hover:bg-emerald-500',
        emeraldDark: 'bg-emerald-700 text-emerald-200 hover:bg-emerald-500',
        slate: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        gold: 'bg-gold-500 text-gold-100 hover:bg-gold-400',
        lilac: 'bg-lilac-500 text-emerald-900 hover:bg-lilac-400',
        cobalt:
          'bg-cobalt-500 text-emerald-50 hover:bg-cobalt-600 dark:bg-cobalt-800 dark:text-emerald-50',
        cobaltDark: 'bg-cobalt-700 text-emerald-50 hover:bg-cobalt-600',
        mint: 'bg-mint-500 text-mint-900 hover:bg-mint-400',
        mintDark: 'bg-mint-700 text-mint-300 hover:bg-mint-800',

        outline:
          'border border-border bg-background hover:bg-muted hover:text-foreground dark:border-input dark:hover:bg-input/50 aria-expanded:bg-muted aria-expanded:text-foreground',
        outlineDashed:
          'border border-dashed border-input bg-background hover:bg-accent hover:text-accent-foreground',
        outlineDestructive:
          'border border-destructive-foreground bg-transparent text-destructive-foreground hover:bg-destructive/10',
        ghost:
          'hover:bg-muted hover:text-foreground dark:hover:bg-muted/50 aria-expanded:bg-muted aria-expanded:text-foreground',
        bracketed:
          'bg-transparent text-muted-foreground hover:text-foreground before:content-["["] after:content-["]"] before:mr-1 after:ml-1 rounded-none px-0',
        link: 'text-foreground underline-offset-4 hover:underline',
        valid: 'bg-valid text-valid-foreground hover:bg-valid/90',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        info: 'bg-info text-info-foreground hover:bg-info/90',
        warning: 'bg-warning text-warning-foreground hover:bg-warning/90',
        field:
          'justify-between border border-border bg-background hover:bg-muted hover:text-foreground dark:border-input dark:hover:bg-input/50 aria-expanded:bg-muted aria-expanded:text-foreground [&_svg]:shrink-0',
      },
      size: {
        sm: 'px-3 h-7',
        md: 'px-4 h-8',
        lg: 'px-8 h-9',
        'icon-xs': 'h-5 w-5 p-0.5 [&>svg]:size-3.5',
        'icon-sm': 'h-7 w-7 p-0.5 [&>svg]:size-3.5',
        'icon-md': 'h-8 w-8 p-1.5 [&>svg]:size-4',
        'icon-lg': 'h-9 w-9 p-2 [&>svg]:size-4',
        'icon-xl': 'h-16 w-16 p-2 [&>svg]:size-10',
        inline: 'h-auto p-0',
      },
      notClickable: {
        true: 'pointer-events-none focus-visible:ring-0',
      },
      caseSensitive: {
        true: 'normal-case',
        false: 'uppercase',
      },
      wrap: {
        true: 'whitespace-normal [&_svg]:shrink-0',
      },
      font: {
        mono: '',
        sans: 'font-sans',
      },
    },
    compoundVariants: [
      {
        wrap: true,
        size: ['sm', 'md', 'lg'],
        className: 'h-auto justify-start text-left',
      },
      {
        wrap: true,
        size: 'sm',
        className: 'min-h-7 py-[calc((--spacing(7)-1lh)/2-1px)]',
      },
      {
        wrap: true,
        size: 'md',
        className: 'min-h-8 py-[calc((--spacing(8)-1lh)/2-1px)]',
      },
      {
        wrap: true,
        size: 'lg',
        className: 'min-h-9 py-[calc((--spacing(9)-1lh)/2-1px)]',
      },
      {
        variant: 'field',
        className: 'font-sans font-normal normal-case',
      },
      {
        font: 'sans',
        className: 'normal-case',
      },
    ],
    defaultVariants: {
      variant: 'primary',
      notClickable: false,
      caseSensitive: false,
      wrap: false,
      size: 'md',
      font: 'mono',
    },
  }
);

export type TButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    loading?: boolean;
  };

function Button({
  className,
  variant,
  size,
  notClickable,
  caseSensitive,
  wrap,
  font,
  asChild = false,
  loading = false,
  ...props
}: TButtonProps) {
  const Comp = asChild ? SlotPrimitive.Slot : 'button';

  return (
    <Comp
      data-slot="button"
      className={cn(
        buttonVariants({
          variant,
          size,
          notClickable,
          caseSensitive,
          wrap,
          font,
        }),
        className
      )}
      {...props}
    >
      {asChild ? (
        props.children
      ) : (
        <>
          {props.children}
          {loading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
        </>
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
