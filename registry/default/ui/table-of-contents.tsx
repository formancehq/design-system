'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Eyebrow } from '@/registry/default/ui/eyebrow';

type THeading = {
  id: string;
  title: string;
  level: number;
};

type TTableOfContentsProps = {
  headings: THeading[];
  title?: string;
  variant?: 'sidebar' | 'inline';
  defaultOpen?: boolean;
  className?: string;
};

const INLINE_INDENT_REM = 0.75;

// The band is the top fifth of the viewport, the same slice the observer's
// `rootMargin` cuts out.
const ACTIVE_BAND_RATIO = 0.2;

function useActiveHeading(headings: THeading[]) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);

    // The observer says which headings crossed the band, not which one the
    // reader is under: several can sit in the band at once, entry order is not
    // document order, and a heading scrolled back below the band reports
    // nothing at all. So the observer only triggers the read, and the answer
    // comes from every heading's position — the last one above the band.
    function syncActiveHeading() {
      const band = window.innerHeight * ACTIVE_BAND_RATIO;
      const passed = elements.filter(
        (element) => element.getBoundingClientRect().top <= band
      );

      setActiveId((passed.at(-1) ?? elements[0])?.id ?? '');
    }

    syncActiveHeading();

    const observer = new IntersectionObserver(syncActiveHeading, {
      rootMargin: `0% 0% -${(1 - ACTIVE_BAND_RATIO) * 100}% 0%`,
    });

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [headings]);

  return activeId;
}

function SidebarTableOfContents({
  headings,
  title,
  className,
}: Pick<TTableOfContentsProps, 'headings' | 'title' | 'className'>) {
  const activeId = useActiveHeading(headings);

  return (
    <nav
      data-slot="table-of-contents"
      className={cn('space-y-2', className)}
      aria-label="Table of contents"
    >
      {/* `pl-3.5` puts the label's text on the same vertical line as the item
          text, which the rail and its padding push 14px in. */}
      <Eyebrow variant="gold" size="sm" className="pl-3.5">
        {title}
      </Eyebrow>
      <ul className="space-y-1">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={cn(
                // A rail rather than the sidebar's filled row: the same
                // "you are here" mark, quiet enough to sit beside prose.
                'block border-l-2 pl-3 text-sm no-underline transition-colors',
                heading.level > 2 && 'pl-6',
                heading.level > 3 && 'pl-9',
                activeId === heading.id
                  ? 'border-primary font-medium text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              )}
            >
              {heading.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function InlineTableOfContents({
  headings,
  title,
  defaultOpen,
  className,
}: Omit<TTableOfContentsProps, 'variant'>) {
  const minLevel = Math.min(...headings.map(({ level }) => level));

  return (
    <nav
      data-slot="table-of-contents"
      className={cn(
        'rounded-lg border bg-card text-sm text-card-foreground',
        className
      )}
      aria-label="Table of contents"
    >
      <Collapsible defaultOpen={defaultOpen}>
        <CollapsibleTrigger className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-4 py-2.5 text-left font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {title}
          <ChevronDownIcon
            aria-hidden
            className="size-4 shrink-0 -rotate-90 text-muted-foreground transition-transform group-data-panel-open:rotate-0"
          />
        </CollapsibleTrigger>
        <CollapsibleContent className="px-4 pb-4">
          <ul className="border-l pl-3">
            {headings.map((heading) => (
              <li
                key={heading.id}
                style={{
                  paddingInlineStart: `${(heading.level - minLevel) * INLINE_INDENT_REM}rem`,
                }}
              >
                <a
                  href={`#${heading.id}`}
                  className="block rounded-sm py-1 wrap-anywhere text-muted-foreground no-underline transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {heading.title}
                </a>
              </li>
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </nav>
  );
}

function TableOfContents({
  headings,
  title = 'On This Page',
  variant = 'sidebar',
  defaultOpen = true,
  className,
}: TTableOfContentsProps) {
  if (headings.length === 0) return null;

  if (variant === 'inline') {
    return (
      <InlineTableOfContents
        headings={headings}
        title={title}
        defaultOpen={defaultOpen}
        className={className}
      />
    );
  }

  return (
    <SidebarTableOfContents
      headings={headings}
      title={title}
      className={className}
    />
  );
}

export { TableOfContents, type TTableOfContentsProps };
