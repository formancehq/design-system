'use client';

import { useState } from 'react';

import {
  getInitialRequestFormValue,
  type TRequestFormValue,
} from '@/components/ui-fragments/_request-form/value';
import { RequestForm } from '@/components/ui-fragments/request-form';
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

export default function RequestFormDemo() {
  const [value, setValue] = useState(() =>
    getInitialRequestFormValue(operation, schemas)
  );
  const [submitted, setSubmitted] = useState<TRequestFormValue>();

  return (
    <div className="flex w-full max-w-[480px] min-w-0 flex-col gap-6 border bg-background p-4">
      <RequestForm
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
