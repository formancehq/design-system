'use client';

import { useState } from 'react';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectTrigger,
  MultiSelectValue,
} from '@/registry/default/ui-fragments/multi-select';

const services = [
  { value: 'ledgers', label: 'Ledgers' },
  { value: 'payments', label: 'Payments' },
  { value: 'wallets', label: 'Wallets' },
  { value: 'webhooks', label: 'Webhooks' },
  { value: 'auth', label: 'Auth' },
];

export default function MultiSelectControlled() {
  const [values, setValues] = useState(['ledgers', 'payments']);

  return (
    <div className="flex flex-col gap-4">
      <MultiSelect items={services} values={values} onValuesChange={setValues}>
        <MultiSelectTrigger className="w-[280px]">
          <MultiSelectValue placeholder="Select services..." />
        </MultiSelectTrigger>
        <MultiSelectContent />
      </MultiSelect>
      <p className="text-sm text-muted-foreground">
        Selected: {values.length > 0 ? values.join(', ') : 'none'}
      </p>
    </div>
  );
}
