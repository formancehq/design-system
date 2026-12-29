'use client';

import { useState } from 'react';

import { getInitialRequestFormValue } from '@/components/ui-fragments/_request-form/value';
import { RequestForm } from '@/components/ui-fragments/request-form';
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

export default function RequestFormMediaTypes() {
  const [value, setValue] = useState(() =>
    getInitialRequestFormValue(operation, {})
  );

  return (
    <div className="w-full max-w-[480px] border bg-background p-4">
      <RequestForm
        operation={operation}
        schemas={{}}
        value={value}
        onValueChange={setValue}
        onSubmit={() => {}}
      />
    </div>
  );
}
