import { ChevronDown } from 'lucide-react';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';

const INDENT_REM = 0.75;

type TDocInlineTocItem = {
  id: string;
  text: string;
  depth: number;
};

type TDocInlineTocProps = Omit<ComponentProps<'nav'>, 'title' | 'children'> & {
  items: TDocInlineTocItem[];
  title?: string;
  defaultOpen?: boolean;
};

function DocInlineToc({
  items,
  title = 'On this page',
  defaultOpen = true,
  className,
  ...props
}: TDocInlineTocProps) {
  if (items.length === 0) {
    return null;
  }

  const minDepth = Math.min(...items.map((item) => item.depth));

  return (
    <nav
      data-slot="doc-inline-toc"
      aria-label={title}
      className={cn(
        'rounded-lg border bg-card text-sm text-card-foreground',
        className
      )}
      {...props}
    >
      <Collapsible defaultOpen={defaultOpen} className="not-typeset">
        <CollapsibleTrigger className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-4 py-2.5 text-left font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {title}
          <ChevronDown
            aria-hidden
            className="size-4 shrink-0 -rotate-90 text-muted-foreground transition-transform group-data-panel-open:rotate-0"
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="px-4 pb-4">
          <ul className="border-l pl-3">
            {items.map(({ id, text, depth }) => (
              <li
                key={id}
                style={{
                  paddingInlineStart: `${(depth - minDepth) * INDENT_REM}rem`,
                }}
              >
                <a
                  href={`#${id}`}
                  className="block rounded-sm py-1 wrap-anywhere text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </nav>
  );
}

export { DocInlineToc, type TDocInlineTocItem, type TDocInlineTocProps };
