'use client';

import { useState } from 'react';

import { getInitialRequestFormValue } from '@/components/ui-fragments/_request-form/value';
import { RequestForm } from '@/components/ui-fragments/request-form';
import operations from '@/registry/default/demos/_data/api-operations.json';
import type {
  TApiOperation,
  TApiSchemas,
} from '@/registry/default/lib/openapi';

const { operation, schemas } = operations.v3InitiatePayment as {
  operation: TApiOperation;
  schemas: TApiSchemas;
};

export default function RequestFormPending() {
  const [value, setValue] = useState(() =>
    getInitialRequestFormValue(operation, schemas)
  );

  return (
    <div className="w-full max-w-[480px] border bg-background p-4">
      <RequestForm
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
