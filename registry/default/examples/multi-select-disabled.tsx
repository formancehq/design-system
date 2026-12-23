'use client';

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

export default function MultiSelectDisabled() {
  return (
    <MultiSelect items={services} defaultValues={['ledgers']} disabled>
      <MultiSelectTrigger className="w-[280px]">
        <MultiSelectValue placeholder="Select services..." />
      </MultiSelectTrigger>
      <MultiSelectContent />
    </MultiSelect>
  );
}
