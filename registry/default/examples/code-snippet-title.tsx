'use client';

import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';

export default function CodeSnippetTitle() {
  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <CodeSnippet
        code={`cloudprem:
  portal:
    config:
      postgresql:
        host: postgres.internal
        port: 5432`}
        language="yaml"
        title="values.yaml"
        showHeader
      />
      <CodeSnippet
        code="fctl stack modules enable connectivity"
        language="bash"
        title="Terminal"
        showHeader
      />
    </div>
  );
}
