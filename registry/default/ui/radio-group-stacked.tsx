'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import { CircleIcon } from 'lucide-react';
import * as React from 'react';

import { cn } from '@/lib/utils';
import { Label } from '@/registry/default/ui/label';

function RadioGroupStacked({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group-stacked"
      className={cn('flex w-full flex-col', className)}
      {...props}
    />
  );
}

type TRadioGroupStackedItemProps = {
  label: string;
  description?: string;
  showIndicator?: boolean;
  action?: React.ReactNode;
} & RadioPrimitive.Root.Props;

function RadioGroupStackedItem({
  label,
  description,
  showIndicator = true,
  action,
  className,
  children,
  ...props
}: TRadioGroupStackedItemProps) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-stacked-item"
      className={cn(
        'flex w-full flex-col gap-2 not-first-of-type:-mt-px',
        'border bg-card/50 shadow-xs',
        'first-of-type:rounded-t-lg last-of-type:rounded-b-lg',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        'not-data-[disabled]:cursor-pointer not-data-[disabled]:hover:bg-muted not-data-[disabled]:hover:border-muted-foreground',
        'hover:z-1 focus-visible:z-1 data-[checked]:z-1',
        'data-[checked]:ring-1 data-[checked]:ring-border',
        'data-[checked]:bg-muted data-[checked]:border-foreground/30',
        'transition group',
        className
      )}
      {...props}
    >
      <div className="flex w-full gap-3 px-[21px] py-3">
        {showIndicator && (
          <div
            className={cn(
              'relative flex aspect-square h-4 w-4 min-h-4 min-w-4 items-center justify-center',
              'rounded-full border transition',
              'ring-offset-background',
              'group-data-[checked]:border-foreground/50',
              'group-focus:border-primary group-focus:outline-none',
              'group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2',
              'group-hover:border-muted-foreground'
            )}
          >
            <RadioPrimitive.Indicator className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <CircleIcon
                size={10}
                strokeWidth={0}
                className="fill-current text-current"
              />
            </RadioPrimitive.Indicator>
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
          <div className="flex items-baseline gap-2">
            <Label
              htmlFor={props.value}
              className={cn(
                'block text-left text-sm text-muted-foreground',
                'transition-colors',
                'enabled:group-hover:text-foreground group-data-[checked]:text-foreground'
              )}
            >
              {label}
            </Label>
            {action}
          </div>
          {description && (
            <p className="text-left text-sm text-balance text-muted-foreground/70">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </RadioPrimitive.Root>
  );
}

export { RadioGroupStacked, RadioGroupStackedItem };
