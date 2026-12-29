import { ChevronRight, Dot, ExternalLink, type LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';
import { getLinkProps, isExternalUrl } from '@/registry/default/lib/link-props';
import { DocBody } from '@/registry/default/ui-fragments/doc-body';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
} from '@/registry/default/ui/item';
import { SectionLabel } from '@/registry/default/ui/section-label';

type TDocPrerequisitesProps = Omit<ComponentProps<'div'>, 'title'> & {
  title?: string;
};

function DocPrerequisites({
  title = 'Prerequisites',
  className,
  children,
  ...props
}: TDocPrerequisitesProps) {
  return (
    <div
      data-slot="doc-prerequisites"
      className={cn(
        'overflow-hidden rounded-lg border bg-card text-card-foreground',
        className
      )}
      {...props}
    >
      <SectionLabel className="not-typeset border-b bg-muted/50 px-4 py-2">
        {title}
      </SectionLabel>
      <ul aria-label={title} className="divide-y">
        {children}
      </ul>
    </div>
  );
}

type TDocPrerequisiteProps = ComponentProps<'li'> & {
  /** A dot shows when there is no icon. */
  icon?: LucideIcon;
  /** Makes the row a link. An `http(s)` URL opens in a new tab. */
  href?: string;
};

function DocPrerequisite({
  icon: Icon = Dot,
  href,
  children,
  ...props
}: TDocPrerequisiteProps) {
  const isExternal = href !== undefined && isExternalUrl(href);
  const LinkIcon = isExternal ? ExternalLink : ChevronRight;

  return (
    <li data-slot="doc-prerequisite" {...props}>
      <Item
        size="sm"
        className="flex-nowrap rounded-none focus-visible:ring-inset"
        render={href ? <a {...getLinkProps(href)} /> : undefined}
      >
        <ItemMedia variant="icon" className="not-typeset text-muted-foreground">
          <Icon aria-hidden />
        </ItemMedia>
        <ItemContent className="min-w-0">
          <DocBody>{children}</DocBody>
        </ItemContent>
        {href && (
          <ItemActions className="not-typeset text-muted-foreground">
            <LinkIcon aria-hidden className="size-4" />
            {isExternal && (
              <span className="sr-only">(opens in a new tab)</span>
            )}
          </ItemActions>
        )}
      </Item>
    </li>
  );
}

export {
  DocPrerequisite,
  DocPrerequisites,
  type TDocPrerequisiteProps,
  type TDocPrerequisitesProps,
};
