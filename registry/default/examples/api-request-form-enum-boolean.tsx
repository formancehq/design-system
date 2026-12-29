'use client';

import { useState } from 'react';

import { getInitialApiRequestFormValue } from '@/components/ui-fragments/_api-request-form/value';
import { ApiRequestForm } from '@/components/ui-fragments/api-request-form';
import type { TApiOperation } from '@/registry/default/lib/openapi';

const operation: TApiOperation = {
  id: 'exportEntries',
  method: 'GET',
  path: '/entries/export',
  tags: [],
  scopes: [],
  responses: [],
  parameters: [
    {
      name: 'format',
      in: 'query',
      required: true,
      schema: {
        type: 'string',
        enum: ['csv', 'json', 'parquet'],
        description: 'The format of the exported file.',
      },
    },
    {
      name: 'order',
      in: 'query',
      schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' },
    },
    {
      name: 'includeReverted',
      in: 'query',
      schema: {
        type: 'boolean',
        description: 'Leave it unset to follow the setting of the workspace.',
      },
    },
    {
      name: 'compress',
      in: 'query',
      schema: { type: 'boolean', deprecated: true },
    },
  ],
};

export default function ApiRequestFormEnumBoolean() {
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
