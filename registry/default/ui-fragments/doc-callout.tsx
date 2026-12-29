import {
  CircleCheck,
  CircleX,
  Info,
  Lightbulb,
  type LucideIcon,
  StickyNote,
  TriangleAlert,
} from 'lucide-react';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';
import { DocBody } from '@/registry/default/ui-fragments/doc-body';
import { Alert, AlertTitle } from '@/registry/default/ui/alert';

type TDocCalloutType =
  | 'note'
  | 'info'
  | 'tip'
  | 'warning'
  | 'error'
  | 'success';

type TCalloutStyle = {
  icon: LucideIcon;
  label: string;
  className?: string;
};

const CALLOUT_STYLES: Record<TDocCalloutType, TCalloutStyle> = {
  note: { icon: StickyNote, label: 'Note' },
  info: {
    icon: Info,
    label: 'Info',
    className: 'border-info-foreground/30 [&>svg]:text-info-foreground',
  },
  tip: {
    icon: Lightbulb,
    label: 'Tip',
    className:
      'border-lilac-700/40 dark:border-lilac-600/40 [&>svg]:text-lilac-700 dark:[&>svg]:text-lilac-600',
  },
  warning: {
    icon: TriangleAlert,
    label: 'Warning',
    className: 'border-warning-foreground/30 [&>svg]:text-warning-foreground',
  },
  error: {
    icon: CircleX,
    label: 'Error',
    className:
      'border-destructive-foreground/30 [&>svg]:text-destructive-foreground',
  },
  success: {
    icon: CircleCheck,
    label: 'Success',
    className: 'border-valid-foreground/30 [&>svg]:text-valid-foreground',
  },
};

type TDocCalloutProps = Omit<ComponentProps<'div'>, 'title'> & {
  type?: TDocCalloutType;
  title?: string;
};

function DocCallout({
  type = 'info',
  title,
  className,
  children,
  ...props
}: TDocCalloutProps) {
  const { icon: Icon, label, className: typeClassName } = CALLOUT_STYLES[type];

  return (
    <Alert
      role="note"
      aria-label={label}
      data-slot="doc-callout"
      className={cn(
        'leading-relaxed text-muted-foreground [&>svg]:translate-y-[calc((1lh-100%)/2)]',
        typeClassName,
        className
      )}
      {...props}
    >
      <Icon />
      {title && (
        <AlertTitle className="not-typeset line-clamp-none min-w-0 text-sm leading-relaxed tracking-normal wrap-anywhere text-foreground">
          {title}
        </AlertTitle>
      )}
      <DocBody className="col-start-2">{children}</DocBody>
    </Alert>
  );
}

export { DocCallout, type TDocCalloutProps, type TDocCalloutType };
