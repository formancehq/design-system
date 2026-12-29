'use client';

import { useState } from 'react';

import { getInitialApiRequestFormValue } from '@/components/ui-fragments/_api-request-form/value';
import { ApiRequestForm } from '@/components/ui-fragments/api-request-form';
import type { TApiOperation } from '@/registry/default/lib/openapi';

const operation: TApiOperation = {
  id: 'importChart',
  method: 'POST',
  path: '/charts',
  tags: [],
  scopes: [],
  responses: [],
  parameters: [],
  requestBody: {
    required: true,
    contents: [
      {
        mediaType: 'application/json',
        examples: [
          { name: 'chart', value: { name: 'main', accounts: ['world'] } },
        ],
      },
      {
        mediaType: 'application/yaml',
        examples: [
          { name: 'chart', value: 'name: main\naccounts:\n  - world\n' },
        ],
      },
    ],
  },
};

export default function ApiRequestFormMediaTypes() {
  const [value, setValue] = useState(() =>
    getInitialApiRequestFormValue(operation, {})
  );

  return (
    <div className="w-full max-w-[480px] border bg-background p-4">
      <ApiRequestForm
        operation={operation}
        schemas={{}}
        value={value}
        onValueChange={setValue}
        onSubmit={() => {}}
      />
    </div>
  );
}
