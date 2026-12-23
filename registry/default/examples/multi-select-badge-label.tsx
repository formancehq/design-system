'use client';

import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectTrigger,
  MultiSelectValue,
} from '@/registry/default/ui-fragments/multi-select';

const regions = [
  { value: 'us-east-1', label: 'US East (N. Virginia)', badgeLabel: 'US East' },
  { value: 'us-west-2', label: 'US West (Oregon)', badgeLabel: 'US West' },
  { value: 'eu-west-1', label: 'EU West (Ireland)', badgeLabel: 'EU West' },
  {
    value: 'eu-central-1',
    label: 'EU Central (Frankfurt)',
    badgeLabel: 'EU Central',
  },
  {
    value: 'ap-southeast-1',
    label: 'AP Southeast (Singapore)',
    badgeLabel: 'AP Southeast',
  },
];

export default function MultiSelectBadgeLabel() {
  return (
    <MultiSelect items={regions} defaultValues={['us-east-1']}>
      <MultiSelectTrigger className="w-[320px]">
        <MultiSelectValue placeholder="Select regions..." />
      </MultiSelectTrigger>
      <MultiSelectContent search={{ placeholder: 'Search regions...' }} />
    </MultiSelect>
  );
}
