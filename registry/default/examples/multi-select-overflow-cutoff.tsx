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

export default function MultiSelectOverflowCutoff() {
  return (
    <MultiSelect
      items={services}
      defaultValues={['ledgers', 'payments', 'wallets', 'webhooks', 'auth']}
    >
      <MultiSelectTrigger className="w-[280px]">
        <MultiSelectValue
          placeholder="Select services..."
          overflowBehavior="cutoff"
          clickToRemove={false}
        />
      </MultiSelectTrigger>
      <MultiSelectContent />
    </MultiSelect>
  );
}
