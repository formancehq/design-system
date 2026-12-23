'use client';

import { useState } from 'react';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectInput,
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

export default function MultiSelectInline() {
  const [values, setValues] = useState(['ledgers']);

  return (
    <MultiSelect
      mode="inline"
      items={services}
      values={values}
      onValuesChange={setValues}
    >
      <MultiSelectTrigger className="w-[320px] flex-wrap">
        <MultiSelectValue
          placeholder="Select services..."
          overflowBehavior="wrap"
          clickToRemove
        />
        <MultiSelectInput placeholder="Search..." />
      </MultiSelectTrigger>
      <MultiSelectContent />
    </MultiSelect>
  );
}
