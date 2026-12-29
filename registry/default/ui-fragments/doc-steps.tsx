import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';
import { DocBody } from '@/registry/default/ui-fragments/doc-body';

type TDocStepsProps = ComponentProps<'ol'>;

function DocSteps({ className, ...props }: TDocStepsProps) {
  return (
    <ol
      data-slot="doc-steps"
      className={cn(
        'flex min-w-0 list-none flex-col [counter-reset:doc-step]',
        className
      )}
      {...props}
    />
  );
}

type TDocStepProps = Omit<ComponentProps<'li'>, 'title'> & {
  title: string;
  /** Change it only when the steps are not directly below an `h2`. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
};

function DocStep({
  title,
  headingLevel = 3,
  className,
  children,
  ...props
}: TDocStepProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <li
      data-slot="doc-step"
      className={cn(
        'relative flex min-w-0 flex-col gap-2 pb-8 pl-10 [counter-increment:doc-step] last:pb-0',
        'before:absolute before:top-0 before:left-0 before:flex before:size-6 before:items-center before:justify-center before:rounded-full before:border before:border-border before:bg-card before:text-xs before:font-medium before:text-foreground before:content-[counter(doc-step)]',
        'after:absolute after:top-8 after:bottom-2 after:left-3 after:w-px after:bg-border last:after:hidden',
        className
      )}
      {...props}
    >
      <Heading className="not-typeset text-base leading-6 font-medium wrap-anywhere text-foreground">
        {title}
      </Heading>
      <DocBody className="leading-relaxed text-muted-foreground">
        {children}
      </DocBody>
    </li>
  );
}

export { DocStep, DocSteps, type TDocStepProps, type TDocStepsProps };
