import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import { Separator } from '@/registry/default/ui/separator';

function DescriptionList({ className, ...props }: React.ComponentProps<'dl'>) {
  return (
    <dl
      data-slot="description-list"
      className={cn('grid grid-cols-1 sm:grid-cols-3', className)}
      {...props}
    />
  );
}

function DescriptionTerm({ className, ...props }: React.ComponentProps<'dt'>) {
  return (
    <dt
      data-slot="description-term"
      className={cn(
        'col-start-1 text-sm font-medium sm:pr-8 border-t border-border pt-4 first:border-none sm:border-t sm:py-4',
        className
      )}
      {...props}
    />
  );
}

function DescriptionTermDescription({
  className,
  ...props
}: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="description-term-description"
      className={cn(
        'text-muted-foreground text-sm font-normal leading-normal',
        className
      )}
      {...props}
    />
  );
}

const descriptionDetailsVariants = cva(
  'col-span-2 pb-3 pt-1 sm:border-t sm:border-border sm:py-4 sm:nth-2:border-none text-sm',
  {
    variants: {
      font: {
        sans: 'font-sans',
        mono: 'font-mono',
      },
    },
  }
);

function DescriptionDetails({
  className,
  font,
  ...props
}: React.ComponentProps<'dd'> &
  VariantProps<typeof descriptionDetailsVariants>) {
  return (
    <dd
      data-slot="description-details"
      className={cn(descriptionDetailsVariants({ font }), className)}
      {...props}
    />
  );
}

function DescriptionRow({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="description-row"
      className={cn('flex gap-6', className)}
      {...props}
    />
  );
}

function DescriptionRowGroup({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="description-row-group"
      className={cn('space-y-1', className)}
      {...props}
    />
  );
}

function DescriptionRowSeparator() {
  return (
    <div data-slot="description-row-separator">
      <Separator orientation="vertical" />
    </div>
  );
}

export {
  DescriptionDetails,
  DescriptionList,
  DescriptionRow,
  DescriptionRowGroup,
  DescriptionRowSeparator,
  DescriptionTerm,
  DescriptionTermDescription,
};
