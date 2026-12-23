'use client';

import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectTrigger,
  MultiSelectValue,
} from '@/registry/default/ui-fragments/multi-select';

const connectors = [
  {
    heading: 'Payment Processors',
    items: [
      { value: 'stripe', label: 'Stripe' },
      { value: 'adyen', label: 'Adyen' },
      { value: 'mangopay', label: 'Mangopay' },
    ],
  },
  {
    heading: 'Banking',
    items: [
      { value: 'modulr', label: 'Modulr' },
      { value: 'banking-circle', label: 'Banking Circle' },
      { value: 'wise', label: 'Wise' },
    ],
  },
  {
    heading: 'Crypto',
    items: [
      { value: 'coinbase', label: 'Coinbase (coming soon)', disabled: true },
    ],
  },
];

export default function MultiSelectGroups() {
  return (
    <MultiSelect items={connectors}>
      <MultiSelectTrigger className="w-[320px]">
        <MultiSelectValue placeholder="Select connectors..." />
      </MultiSelectTrigger>
      <MultiSelectContent search={{ placeholder: 'Search connectors...' }} />
    </MultiSelect>
  );
}
