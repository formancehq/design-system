'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';

import { cn } from '@/lib/utils';
import { tabsListVariants } from '@/registry/default/ui/tabs';

export type NavTabsProps = useRender.ComponentProps<'nav'>;

function NavTabs({ className, render, ...props }: NavTabsProps) {
  return useRender({
    defaultTagName: 'nav',
    props: mergeProps<'nav'>(
      {
        className: cn(
          tabsListVariants({ variant: 'line' }),
          'border-b border-border',
          className
        ),
        role: 'tablist',
      },
      props
    ),
    render,
    state: {
      slot: 'nav-tabs',
      variant: 'line',
    },
  });
}

const navTabVariants = cva(
  'group/navLink relative duration-200 text-sm font-medium pt-4 pb-3 border-b-2 border-transparent transition-all text-foreground cursor-pointer font-mono uppercase',
  {
    variants: {
      variant: {
        default: '',
        active: 'border-primary dark:border-gold-500 is-active',
        pending: 'is-pending',
        disabled: 'pointer-events-none',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type NavTabProps = useRender.ComponentProps<'button'> &
  VariantProps<typeof navTabVariants> & {
    isPending?: boolean;
  };

function NavTab({
  className,
  variant,
  render,
  isPending,
  children,
  ...props
}: NavTabProps) {
  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        className: cn(navTabVariants({ variant, className })),
        role: 'tab',
        children: (
          <div className="flex items-center gap-2">
            <span className="w-3"></span>
            <span className="block">{children}</span>
            <Loader2
              className={cn(
                'h-3 w-3 opacity-0',
                isPending && 'animate-spin opacity-100'
              )}
            />
          </div>
        ),
      },
      props
    ),
    render,
    state: {
      slot: 'nav-tab',
    },
  });
}

export { NavTab, NavTabs };
