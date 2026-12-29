import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';

import { ApiSchemaTree } from './api-schema-tree';

it('shows the spaces at the end of a value, but not the line break of a YAML block', () => {
  const html = renderToStaticMarkup(
    <ApiSchemaTree
      schemas={{}}
      schema={{
        type: 'object',
        properties: [
          {
            name: 'kind',
            schema: { type: 'string', enum: ['token', 'token ', 'block\n'] },
          },
        ],
      }}
    />
  );

  expect(html).toContain('>token</code>');
  expect(html).toContain('>&quot;token &quot;</code>');
  expect(html).toContain('>block</code>');
});
