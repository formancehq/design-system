'use client';

import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { cva, type VariantProps } from 'class-variance-authority';
import { ChevronDownIcon } from 'lucide-react';
import { createContext, useContext } from 'react';

import { cn } from '@/lib/utils';

const accordionVariants = cva('flex w-full flex-col', {
  variants: {
    variant: {
      default: '',
      outline: 'overflow-hidden rounded-lg border bg-card text-card-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

type TAccordionVariantProps = VariantProps<typeof accordionVariants>;

const AccordionVariantContext =
  createContext<TAccordionVariantProps['variant']>('default');

function Accordion({
  className,
  variant = 'default',
  ...props
}: AccordionPrimitive.Root.Props & TAccordionVariantProps) {
  return (
    <AccordionVariantContext value={variant}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        data-variant={variant}
        className={cn(accordionVariants({ variant }), className)}
        {...props}
      />
    </AccordionVariantContext>
  );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('border-b last:border-b-0', className)}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  const isOutline = useContext(AccordionVariantContext) === 'outline';

  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] data-disabled:pointer-events-none data-disabled:opacity-50 [&[data-panel-open]>svg]:rotate-180',
          isOutline &&
            'rounded-none px-4 py-3 hover:bg-muted/40 hover:no-underline focus-visible:ring-inset',
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  const isOutline = useContext(AccordionVariantContext) === 'outline';

  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden text-sm transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0"
      {...props}
    >
      <div
        className={cn(
          'pt-0 pb-4 group-data-[variant=outline]/accordion:px-4 group-data-[variant=outline]/accordion:pt-1',
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
