'use client';

import { Play } from 'lucide-react';

import { buttonVariants } from '@/registry/default/ui/button';
import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';

const numscriptCode = `send [USD/2 2500] (
  source = @world
  destination = {
    80% to @merchant:acme
    remaining to @platform:fees
  }
)`;

// Pass any node to `headerActions` to render extra controls next to the copy
// button — here, an "open in playground" affordance for a Numscript snippet.
// `buttonVariants` on the anchor keeps the design consistent with the built-in
// copy button while preserving real link semantics.
export default function CodeSnippetPlayground() {
  return (
    <CodeSnippet
      code={numscriptCode}
      language="numscript"
      showHeader
      headerActions={
        <a
          href="https://playground.numscript.org/?run=1"
          target="_blank"
          rel="noopener noreferrer"
          title="Open in Numscript playground"
          aria-label="Open in Numscript playground"
          className={buttonVariants({ variant: 'outline', size: 'icon-sm' })}
        >
          <Play aria-hidden />
        </a>
      }
    />
  );
}
