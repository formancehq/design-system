import fs from 'fs';
import path from 'path';

import { CollapsibleCode } from '@/components/collapsible-code';
import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';

export async function ComponentSource({ name }: { name: string }) {
  const filePath = ['ui', 'ui/code', 'ui-fragments']
    .map((folder) =>
      path.join(process.cwd(), 'registry/default', folder, `${name}.tsx`)
    )
    .find((candidate) => fs.existsSync(candidate));

  if (!filePath) {
    return null;
  }

  const source = fs.readFileSync(filePath, 'utf-8');

  return (
    <div className="overflow-hidden rounded-lg border">
      <CollapsibleCode>
        <CodeSnippet code={source} language="tsx" bordered={false} />
      </CollapsibleCode>
    </div>
  );
}
