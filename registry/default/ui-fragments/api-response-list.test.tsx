import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';

import { ApiResponseList } from './api-response-list';

it('shows inline Markdown in a description, without a link or a block in the button', () => {
  const html = renderToStaticMarkup(
    <ApiResponseList
      schemas={{}}
      responses={[
        {
          status: '200',
          description:
            '**Save the `clear` value.** See [the docs](https://docs.formance.com).\n\nIt is shown once.',
          headers: [],
          contents: [{ mediaType: 'application/json', examples: [] }],
        },
      ]}
    />
  );

  expect(html).toContain(
    '<strong>Save the <code>clear</code> value.</strong> See the docs.\nIt is shown once.'
  );
});
