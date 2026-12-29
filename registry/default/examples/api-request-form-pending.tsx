'use client';

import { useState } from 'react';

import { getInitialApiRequestFormValue } from '@/components/ui-fragments/_api-request-form/value';
import { ApiRequestForm } from '@/components/ui-fragments/api-request-form';
import operations from '@/registry/default/demos/_data/api-operations.json';
import type {
  TApiOperation,
  TApiSchemas,
} from '@/registry/default/lib/openapi';

const { operation, schemas } = operations.v3InitiatePayment as {
  operation: TApiOperation;
  schemas: TApiSchemas;
};

export default function ApiRequestFormPending() {
  const [value, setValue] = useState(() =>
    getInitialApiRequestFormValue(operation, schemas)
  );

  return (
    <div className="w-full max-w-[480px] border bg-background p-4">
      <ApiRequestForm
        operation={operation}
        schemas={schemas}
        value={value}
        onValueChange={setValue}
        onSubmit={() => {}}
        isPending
        submitLabel="Sending"
      />
    </div>
  );
}
