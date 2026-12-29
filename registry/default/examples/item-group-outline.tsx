import {
  ChevronRight,
  Database,
  ExternalLink,
  SquareTerminal,
  Terminal,
} from 'lucide-react';

import {
  Item,
  ItemActions,
  ItemContent,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from '@/registry/default/ui/item';
import { SectionLabel } from '@/registry/default/ui/section-label';

export default function ItemGroupOutline() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <SectionLabel id="before-you-start">Before you start</SectionLabel>
      <ItemGroup variant="outline" aria-labelledby="before-you-start">
        <div role="listitem">
          <Item
            size="sm"
            render={
              <a
                href="https://github.com/formancehq/fctl"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <ItemMedia variant="icon">
              <Terminal />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Install the fctl CLI</ItemTitle>
            </ItemContent>
            <ItemActions className="text-muted-foreground">
              <ExternalLink aria-hidden className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </ItemActions>
          </Item>
        </div>
        <div role="listitem">
          <Item size="sm" render={<a href="#ledger" />}>
            <ItemMedia variant="icon">
              <Database />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Create a ledger</ItemTitle>
            </ItemContent>
            <ItemActions className="text-muted-foreground">
              <ChevronRight aria-hidden className="size-4" />
            </ItemActions>
          </Item>
        </div>
        <Item size="sm" role="listitem">
          <ItemMedia variant="icon">
            <SquareTerminal />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Have curl and jq in your shell</ItemTitle>
          </ItemContent>
        </Item>
      </ItemGroup>
    </div>
  );
}
