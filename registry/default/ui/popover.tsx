'use client';

import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import { cva, VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

function Popover({ ...props }: PopoverPrimitive.Root.Props) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

export const popoverTriggerVariants = cva('flex items-center justify-between', {
  variants: {
    size: {
      sm: 'h-7',
      md: 'h-8',
      lg: 'h-9',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export type PopoverTriggerProps = PopoverPrimitive.Trigger.Props &
  VariantProps<typeof popoverTriggerVariants>;

/**
 * With `render`, the classes of this trigger win over the classes of the
 * rendered element. Put your layout classes here, not on that element.
 */
function PopoverTrigger({ className, size, ...props }: PopoverTriggerProps) {
  return (
    <PopoverPrimitive.Trigger
      data-slot="popover-trigger"
      className={cn(popoverTriggerVariants({ size }), className)}
      {...props}
    />
  );
}

export const popoverContentVariants = cva(
  'z-50 w-72 border border-border bg-popover text-popover-foreground shadow-md outline-none data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
  {
    variants: {
      size: {
        sm: 'w-48',
        md: 'w-64',
        lg: 'w-80',
      },
      padding: {
        default: 'p-4',
        none: 'p-0',
      },
    },
    defaultVariants: {
      size: 'md',
      padding: 'default',
    },
  }
);

type PopoverContentProps = PopoverPrimitive.Popup.Props &
  Pick<
    PopoverPrimitive.Positioner.Props,
    'align' | 'alignOffset' | 'anchor' | 'side' | 'sideOffset'
  > &
  VariantProps<typeof popoverContentVariants>;

function PopoverContent({
  className,
  size,
  padding,
  align = 'center',
  alignOffset = 0,
  anchor,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          className={cn(popoverContentVariants({ size, padding }), className)}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

function PopoverHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="popover-header"
      className={cn('flex flex-col gap-1 text-sm', className)}
      {...props}
    />
  );
}

function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn('text-sm font-medium', className)}
      {...props}
    />
  );
}

function PopoverDescription({
  className,
  ...props
}: PopoverPrimitive.Description.Props) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      className={cn('text-muted-foreground text-sm', className)}
      {...props}
    />
  );
}

function PopoverClose({ ...props }: PopoverPrimitive.Close.Props) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
}

export {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
};
