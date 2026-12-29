import { ExternalLink, type LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';
import { getLinkProps, isExternalUrl } from '@/registry/default/lib/link-props';
import { DocBody } from '@/registry/default/ui-fragments/doc-body';
import {
  buttonVariants,
  type TButtonProps,
} from '@/registry/default/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';

type TDocCardProps = Omit<ComponentProps<'div'>, 'title'> & {
  title: string;
  description?: string;
  icon?: LucideIcon;
  iconVariant?: TButtonProps['variant'];
  /** Makes the whole card a link. An `http(s)` URL opens in a new tab. */
  href?: string;
};

function DocCard({
  title,
  description,
  icon: Icon,
  iconVariant = 'emerald',
  href,
  className,
  children,
  ...props
}: TDocCardProps) {
  const isExternal = href !== undefined && isExternalUrl(href);

  return (
    <Card
      data-slot="doc-card"
      className={cn(
        href && 'transition-[border-color] hover:border-primary/40',
        className
      )}
      {...props}
    >
      {href && (
        <a
          {...getLinkProps(href)}
          aria-label={isExternal ? `${title} (opens in a new tab)` : title}
          className="not-typeset absolute inset-0 z-1 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        />
      )}
      <CardHeader className={cn('not-typeset', !children && 'pb-6')}>
        <div className="flex items-center gap-2">
          {Icon && (
            <span
              className={cn(
                buttonVariants({
                  variant: iconVariant,
                  size: 'icon-md',
                  notClickable: true,
                }),
                'shrink-0'
              )}
            >
              <Icon aria-hidden />
            </span>
          )}
          <CardTitle className="min-w-0 flex-1 leading-snug wrap-anywhere">
            {title}
          </CardTitle>
          {isExternal && (
            <ExternalLink
              aria-hidden
              className="size-3.5 shrink-0 text-muted-foreground"
            />
          )}
        </div>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      {children && (
        <CardContent className="pt-3 text-sm text-muted-foreground [&_a]:relative [&_a]:z-2">
          <DocBody>{children}</DocBody>
        </CardContent>
      )}
    </Card>
  );
}

const COLUMN_CLASSES = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 @md:grid-cols-2',
  3: 'grid-cols-1 @md:grid-cols-2 @2xl:grid-cols-3',
  4: 'grid-cols-1 @md:grid-cols-2 @3xl:grid-cols-4',
};

type TDocCardGroupProps = ComponentProps<'div'> & {
  /** The number of columns when the container is wide enough. */
  cols?: keyof typeof COLUMN_CLASSES;
};

function DocCardGroup({
  cols = 2,
  className,
  children,
  ...props
}: TDocCardGroupProps) {
  return (
    <div
      data-slot="doc-card-group"
      className={cn('@container', className)}
      {...props}
    >
      <div className={cn('grid gap-3', COLUMN_CLASSES[cols])}>{children}</div>
    </div>
  );
}

export { DocCard, DocCardGroup, type TDocCardGroupProps, type TDocCardProps };
