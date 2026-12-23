import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

// The heading over a group of items: a command group, a select group, a menu
// group, a sidebar group, a filter panel section. Sans, not mono: `Eyebrow` is
// the mono label that names a product area, this one names a list of items. It
// carries no padding: the container aligns it with its items.
const sectionLabelVariants = cva(
  'text-muted-foreground font-sans text-xs font-medium tracking-widest uppercase'
);

type TSectionLabelProps = useRender.ComponentProps<'div'>;

function SectionLabel({ className, render, ...props }: TSectionLabelProps) {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn(sectionLabelVariants(), className),
      },
      props
    ),
    render,
    state: {
      slot: 'section-label',
    },
  });
}

export { SectionLabel, sectionLabelVariants, type TSectionLabelProps };
