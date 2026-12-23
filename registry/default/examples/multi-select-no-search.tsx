'use client';

import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectTrigger,
  MultiSelectValue,
} from '@/registry/default/ui-fragments/multi-select';

const environments = [
  { value: 'production', label: 'Production' },
  { value: 'staging', label: 'Staging' },
  { value: 'development', label: 'Development' },
];

export default function MultiSelectNoSearch() {
  return (
    <MultiSelect items={environments}>
      <MultiSelectTrigger className="w-[280px]">
        <MultiSelectValue placeholder="Select environment..." />
      </MultiSelectTrigger>
      <MultiSelectContent search={false} />
    </MultiSelect>
  );
}
