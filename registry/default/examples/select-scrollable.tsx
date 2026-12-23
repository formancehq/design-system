'use client';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const groups = [
  {
    label: 'Core Services',
    items: [
      { label: 'Main Ledger', value: 'ledger-main' },
      { label: 'Sandbox Ledger', value: 'ledger-sandbox' },
      { label: 'Staging Ledger', value: 'ledger-staging' },
    ],
  },
  {
    label: 'Payment Connectors',
    items: [
      { label: 'Stripe', value: 'stripe' },
      { label: 'Wise', value: 'wise' },
      { label: 'Modulr', value: 'modulr' },
      { label: 'CurrencyCloud', value: 'currencycloud' },
      { label: 'MangoPay', value: 'mangopay' },
      { label: 'Adyen', value: 'adyen' },
    ],
  },
  {
    label: 'Regions',
    items: [
      { label: 'US East', value: 'us-east' },
      { label: 'US West', value: 'us-west' },
      { label: 'EU West', value: 'eu-west' },
      { label: 'EU Central', value: 'eu-central' },
      { label: 'AP South', value: 'ap-south' },
    ],
  },
];

export default function SelectScrollableExample() {
  return (
    <Select items={groups}>
      <SelectTrigger className="w-full max-w-xs">
        <SelectValue placeholder="Select a ledger" />
      </SelectTrigger>
      <SelectContent>
        {groups.map((group) => (
          <SelectGroup key={group.label}>
            <SelectLabel>{group.label}</SelectLabel>
            {group.items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}
