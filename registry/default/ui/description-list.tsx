import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import { Separator } from '@/registry/default/ui/separator';

export function DescriptionList({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'dl'>) {
  return (
    <dl
      {...props}
      className={cn('grid grid-cols-1 sm:grid-cols-3', className)}
    />
  );
}

export function DescriptionTerm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'dt'>) {
  return (
    <dt
      {...props}
      className={cn(
        'col-start-1 text-sm font-medium sm:pr-8 border-t border-border pt-4 first:border-none sm:border-t sm:py-4',
        className
      )}
    />
  );
}

export function DescriptionTermDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'p'>) {
  return (
    <p
      {...props}
      className={cn(
        'text-muted-foreground text-sm font-normal leading-normal',
        className
      )}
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

export function DescriptionDetails({
  className,
  font,
  ...props
}: React.ComponentPropsWithoutRef<'dd'> &
  VariantProps<typeof descriptionDetailsVariants>) {
  return (
    <dd
      {...props}
      className={cn(descriptionDetailsVariants({ font }), className)}
    />
  );
}

export function DescriptionRow({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return <div {...props} className={cn('flex gap-6', className)} />;
}

export function DescriptionRowGroup({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return <div {...props} className={cn('space-y-1', className)} />;
}

export function DescriptionRowSeparator() {
  return (
    <div>
      <Separator orientation="vertical" />
    </div>
  );
}
