'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import { CircleIcon } from 'lucide-react';
import * as React from 'react';

import { cn } from '@/lib/utils';

function RadioGroupCard({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group-card"
      className={cn('grid gap-2', className)}
      {...props}
    />
  );
}

type TRadioGroupCardItemProps = {
  label: string | React.ReactNode;
  showIndicator?: boolean;
} & RadioPrimitive.Root.Props;

function RadioGroupCardItem({
  label,
  showIndicator = true,
  className,
  children,
  ...props
}: TRadioGroupCardItemProps) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-card-item"
      className={cn(
        'flex w-48 cursor-pointer flex-col gap-2',
        'bg-card rounded-md border p-2',
        'hover:border-muted-foreground',
        'hover:z-[1] focus-visible:z-[1]',
        'data-[checked]:z-[1]',
        'data-[checked]:ring-1 data-[checked]:ring-border',
        'data-[checked]:bg-muted',
        'data-[checked]:border-foreground/30',
        'transition-colors',
        'group',
        'data-disabled:cursor-not-allowed data-disabled:opacity-50',
        className
      )}
      {...props}
    >
      {children}
      <label className="flex w-full gap-2" htmlFor={props.value}>
        {showIndicator && (
          <div
            className={cn(
              'flex aspect-square h-4 w-4 items-center justify-center',
              'rounded-full border transition',
              'ring-offset-background',
              'group-data-[checked]:border-foreground/50',
              'group-focus:border-primary group-focus:outline-none',
              'group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2',
              'group-hover:border-muted-foreground',
              'group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50'
            )}
          >
            <RadioPrimitive.Indicator className="flex items-center justify-center">
              <CircleIcon className="h-2.5 w-2.5 fill-current text-current" />
            </RadioPrimitive.Indicator>
          </div>
        )}
        <div
          className={cn(
            'w-full text-left text-xs transition-colors',
            'text-muted-foreground',
            'group-hover:text-foreground group-data-[checked]:text-foreground',
            props.disabled ? 'cursor-not-allowed' : 'cursor-pointer'
          )}
        >
          {label}
        </div>
      </label>
    </RadioPrimitive.Root>
  );
}

export { RadioGroupCard, RadioGroupCardItem };
