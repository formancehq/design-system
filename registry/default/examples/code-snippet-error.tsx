'use client';

import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';

const error = `{"errorCode":"VALIDATION","errorMessage":"account 'users:001' has insufficient funds for asset USD/2: balance 1200, requested 25000 in transaction posting 0"}`;

export default function CodeSnippetError() {
  return (
    <div className="w-full max-w-md">
      <CodeSnippet code={error} language="json" variant="error" />
    </div>
  );
}
