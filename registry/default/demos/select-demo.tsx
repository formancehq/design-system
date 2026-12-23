'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const services = [
  { label: 'Ledger', value: 'ledger' },
  { label: 'Payments', value: 'payments' },
  { label: 'Wallets', value: 'wallets' },
  { label: 'Webhooks', value: 'webhooks' },
];

export default function SelectDemo() {
  return (
    <Select items={services}>
      <SelectTrigger className="w-full max-w-xs">
        <SelectValue placeholder="Select a service" />
      </SelectTrigger>
      <SelectContent>
        {services.map((service) => (
          <SelectItem key={service.value} value={service.value}>
            {service.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
