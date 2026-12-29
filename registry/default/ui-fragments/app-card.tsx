import { ExternalLink, type LucideIcon } from 'lucide-react';
import { Children } from 'react';

import { cn } from '@/lib/utils';
import {
  getLinkProps,
  isExternalUrl,
  type TLinkComponent,
} from '@/registry/default/lib/link-props';
import { Button, type TButtonProps } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';

type TAppCardLink =
  | {
      href: string;
      title: string;
    }
  | { href?: undefined; title?: string };

export type TAppCardProps = {
  linkComponent?: TLinkComponent;
  description?: string;
  iconVariant?: TButtonProps['variant'];
  appIcon?: LucideIcon;
  icon?: React.ReactNode;
  footer?: React.ReactNode;
  headerAction?: React.ReactNode;
  headerContent?: React.ReactNode;
  isEmpty?: boolean;
  contentAlign?: 'start' | 'end';
} & TAppCardLink &
  Omit<React.ComponentProps<typeof Card>, 'title'>;

export function AppCard({
  title,
  description,
  href,
  linkComponent: LinkComponent = 'a',
  appIcon,
  icon,
  iconVariant,
  children,
  footer,
  headerAction,
  headerContent,
  isEmpty,
  contentAlign = 'start',
  className,
  ...cardProps
}: TAppCardProps) {
  const Icon = appIcon;
  const hasHeader =
    title || description || appIcon || icon || headerAction || headerContent;
  const hasContent = Children.toArray(children).length > 0;
  const isExternal = href !== undefined && isExternalUrl(href);

  return (
    <Card
      className={cn(
        contentAlign === 'end' && 'flex flex-col',
        href !== undefined && [
          'transition-[border-color] hover:border-primary/40',
          '[:where(&_:is(a,button,input,select,textarea,label,[role=switch],[role=checkbox],[role=radio]):not([data-slot=app-card-link]))]:relative [:where(&_:is(a,button,input,select,textarea,label,[role=switch],[role=checkbox],[role=radio]):not([data-slot=app-card-link]))]:z-2',
        ],
        className
      )}
      {...cardProps}
    >
      {href !== undefined && (
        <LinkComponent
          {...getLinkProps(href)}
          data-slot="app-card-link"
          aria-label={isExternal ? `${title} (opens in a new tab)` : title}
          className="absolute inset-0 z-1 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        />
      )}
      {hasHeader && (
        <CardHeader
          className={cn(
            !hasContent && 'pb-6',
            !hasContent && contentAlign === 'end' && 'mb-auto'
          )}
        >
          <div className="flex items-center gap-2">
            {icon}
            {Icon && (
              <Button
                variant={iconVariant}
                size="icon-md"
                notClickable
                aria-hidden
                tabIndex={-1}
              >
                <Icon />
              </Button>
            )}
            <div className="flex items-center gap-3 flex-1">
              <CardTitle>{title}</CardTitle>
              {headerContent}
            </div>
            {isExternal && (
              <ExternalLink
                aria-hidden
                className="size-3.5 shrink-0 text-muted-foreground"
              />
            )}
          </div>
          {description && <CardDescription>{description}</CardDescription>}
          {headerAction && !isEmpty && <CardAction>{headerAction}</CardAction>}
        </CardHeader>
      )}
      {hasContent && (
        <CardContent className={cn(contentAlign === 'end' && 'mt-auto')}>
          {children}
        </CardContent>
      )}
      {footer}
    </Card>
  );
}
