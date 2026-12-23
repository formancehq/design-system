'use client';

import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectTrigger,
  MultiSelectValue,
} from '@/registry/default/ui-fragments/multi-select';

const currencies = ['EUR', 'USD', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'NZD'].map(
  (code) => ({ value: code.toLowerCase(), label: code })
);

export default function MultiSelectSearch() {
  return (
    <MultiSelect items={currencies} defaultValues={['eur']}>
      <MultiSelectTrigger className="w-[280px]">
        <MultiSelectValue placeholder="Select currencies..." />
      </MultiSelectTrigger>
      <MultiSelectContent
        search={{
          placeholder: 'Search currencies...',
          emptyMessage: 'No currency found.',
        }}
      />
    </MultiSelect>
  );
}
