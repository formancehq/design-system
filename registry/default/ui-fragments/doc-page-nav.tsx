import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';
import {
  getLinkProps,
  type TLinkComponent,
} from '@/registry/default/lib/link-props';
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@/registry/default/ui/item';

type TDocPageNavLink = {
  title: string;
  href: string;
};

type TDocPageNavProps = Omit<ComponentProps<'nav'>, 'children'> & {
  previous?: TDocPageNavLink;
  next?: TDocPageNavLink;
  linkComponent?: TLinkComponent;
};

function getPageLinkProps(href: string, rel: 'prev' | 'next') {
  const link = getLinkProps(href);

  return { ...link, rel: link.rel ? `${rel} ${link.rel}` : rel };
}

function DocPageNav({
  previous,
  next,
  linkComponent: LinkComponent = 'a',
  className,
  ...props
}: TDocPageNavProps) {
  if (!previous && !next) {
    return null;
  }

  return (
    <nav
      data-slot="doc-page-nav"
      aria-label="Previous and next pages"
      className={cn('@container', className)}
      {...props}
    >
      <div className="not-typeset grid grid-cols-1 gap-3 @md:grid-cols-2">
        {previous && (
          <Item
            variant="outline"
            size="sm"
            className="flex-nowrap"
            render={
              <LinkComponent {...getPageLinkProps(previous.href, 'prev')} />
            }
          >
            <ItemMedia className="text-muted-foreground">
              <ArrowLeft aria-hidden className="size-4" />
            </ItemMedia>
            <ItemContent className="min-w-0">
              <ItemDescription>Previous</ItemDescription>
              <ItemTitle className="wrap-anywhere text-foreground">
                {previous.title}
              </ItemTitle>
            </ItemContent>
          </Item>
        )}
        {next && (
          <Item
            variant="outline"
            size="sm"
            className="flex-nowrap @md:col-start-2"
            render={<LinkComponent {...getPageLinkProps(next.href, 'next')} />}
          >
            <ItemContent className="min-w-0 items-end text-right">
              <ItemDescription>Next</ItemDescription>
              <ItemTitle className="wrap-anywhere text-foreground">
                {next.title}
              </ItemTitle>
            </ItemContent>
            <ItemMedia className="text-muted-foreground">
              <ArrowRight aria-hidden className="size-4" />
            </ItemMedia>
          </Item>
        )}
      </div>
    </nav>
  );
}

export { DocPageNav, type TDocPageNavLink, type TDocPageNavProps };
