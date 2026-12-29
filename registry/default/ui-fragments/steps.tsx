import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';
import { DocBody } from '@/registry/default/ui-fragments/doc-body';

type TStepsProps = ComponentProps<'ol'>;

function Steps({ className, ...props }: TStepsProps) {
  return (
    <ol
      role="list"
      data-slot="steps"
      className={cn(
        'flex min-w-0 list-none flex-col [counter-reset:step]',
        className
      )}
      {...props}
    />
  );
}

type TStepProps = Omit<ComponentProps<'li'>, 'title'> & {
  title: string;
  /** Change it only when the steps are not directly below an `h2`. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
};

function Step({
  title,
  headingLevel = 3,
  className,
  children,
  ...props
}: TStepProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <li
      data-slot="step"
      className={cn(
        'relative flex min-w-0 flex-col gap-2 pb-8 pl-10 [counter-increment:step] last:pb-0',
        'before:absolute before:top-0 before:left-0 before:flex before:size-7 before:items-center before:justify-center before:rounded-full before:border before:border-border before:bg-background before:text-sm before:font-medium before:text-muted-foreground before:content-[counter(step)]',
        'after:absolute after:top-9 after:bottom-2 after:left-3.5 after:w-px after:bg-border last:after:hidden',
        className
      )}
      {...props}
    >
      <Heading className="not-typeset text-base leading-7 font-medium wrap-anywhere text-foreground">
        {title}
      </Heading>
      <DocBody className="leading-relaxed text-muted-foreground">
        {children}
      </DocBody>
    </li>
  );
}

export { Step, Steps, type TStepProps, type TStepsProps };
