'use client';

import { useState } from 'react';

import {
  getInitialApiRequestFormValue,
  type TApiRequestFormValue,
} from '@/components/ui-fragments/_api-request-form/value';
import { ApiRequestForm } from '@/components/ui-fragments/api-request-form';
import operations from '@/registry/default/demos/_data/api-operations.json';
import type {
  TApiOperation,
  TApiSchemas,
} from '@/registry/default/lib/openapi';
import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';
import { SectionLabel } from '@/registry/default/ui/section-label';

const { operation, schemas } = operations.v2CreateTransaction as {
  operation: TApiOperation;
  schemas: TApiSchemas;
};

export default function ApiRequestFormDemo() {
  const [value, setValue] = useState(() =>
    getInitialApiRequestFormValue(operation, schemas)
  );
  const [submitted, setSubmitted] = useState<TApiRequestFormValue>();

  return (
    <div className="flex w-full max-w-[480px] min-w-0 flex-col gap-6 border bg-background p-4">
      <ApiRequestForm
        operation={operation}
        schemas={schemas}
        value={value}
        onValueChange={setValue}
        onSubmit={setSubmitted}
      />
      <div role="status" className="flex min-w-0 flex-col gap-2">
        {submitted && (
          <>
            <SectionLabel>Submitted value</SectionLabel>
            <CodeSnippet
              code={JSON.stringify(submitted, null, 2)}
              language="json"
            />
          </>
        )}
      </div>
    </div>
  );
}
