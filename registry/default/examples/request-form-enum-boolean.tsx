'use client';

import { useState } from 'react';

import { getInitialRequestFormValue } from '@/components/ui-fragments/_request-form/value';
import { RequestForm } from '@/components/ui-fragments/request-form';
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

export default function RequestFormEnumBoolean() {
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
