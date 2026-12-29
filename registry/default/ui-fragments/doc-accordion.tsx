import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';
import { DocBody } from '@/registry/default/ui-fragments/doc-body';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';

const ITEM = 'item';

type TDocAccordionProps = Omit<
  ComponentProps<typeof Accordion>,
  'title' | 'value' | 'defaultValue' | 'multiple'
> & {
  title: string;
  defaultOpen?: boolean;
};

function DocAccordion({
  title,
  defaultOpen = false,
  className,
  children,
  ...props
}: TDocAccordionProps) {
  return (
    <Accordion
      hiddenUntilFound
      defaultValue={defaultOpen ? [ITEM] : []}
      data-slot="doc-accordion"
      className={cn(
        'min-w-0 border bg-card [[data-slot=doc-accordion]+&]:-mt-px',
        className
      )}
      {...props}
    >
      <AccordionItem value={ITEM}>
        <AccordionTrigger className="not-typeset cursor-pointer px-4 py-3 text-foreground hover:bg-muted/40 hover:no-underline focus-visible:ring-inset">
          <span className="min-w-0 wrap-anywhere">{title}</span>
        </AccordionTrigger>
        <AccordionContent className="px-4 pt-1 leading-relaxed text-muted-foreground">
          <DocBody>{children}</DocBody>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export { DocAccordion, type TDocAccordionProps };
