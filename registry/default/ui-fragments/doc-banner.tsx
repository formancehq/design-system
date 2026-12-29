'use client';

import { Info, TriangleAlert, X } from 'lucide-react';
import { type ComponentProps, useSyncExternalStore } from 'react';

import { cn } from '@/lib/utils';
import {
  dismiss,
  isDismissed,
  subscribe,
} from '@/registry/default/ui-fragments/_doc-banner/dismissal';
import { DocBody } from '@/registry/default/ui-fragments/doc-body';
import { Alert, AlertAction } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';

type TDocBannerProps = ComponentProps<'div'> & {
  type?: 'info' | 'warning';
  /** Makes the banner dismissible. The browser remembers the dismissal by this id. */
  id?: string;
};

function DocBanner({
  type = 'info',
  id,
  className,
  children,
  ...props
}: TDocBannerProps) {
  const isHidden = useSyncExternalStore(
    subscribe,
    () => (id ? isDismissed(id) : false),
    () => false
  );

  if (isHidden) {
    return null;
  }

  const Icon = type === 'warning' ? TriangleAlert : Info;

  return (
    <Alert
      banner
      variant={type}
      role="note"
      aria-label={type === 'warning' ? 'Warning' : 'Info'}
      data-slot="doc-banner"
      className={cn(
        'leading-relaxed [&>svg]:translate-y-[calc((1lh-100%)/2)]',
        id && 'pr-12',
        className
      )}
      {...props}
    >
      <Icon />
      <DocBody className="col-start-2">{children}</DocBody>
      {id && (
        <AlertAction className="not-typeset">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Dismiss"
            onClick={() => dismiss(id)}
          >
            <X />
          </Button>
        </AlertAction>
      )}
    </Alert>
  );
}

export { DocBanner, type TDocBannerProps };
