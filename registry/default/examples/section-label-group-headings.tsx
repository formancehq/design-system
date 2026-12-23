'use client';

import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
} from '@/registry/default/ui/command';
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
    label: 'Ledgers',
    items: [
      { label: 'Main Ledger', value: 'main' },
      { label: 'Sandbox Ledger', value: 'sandbox' },
    ],
  },
  {
    label: 'Connectors',
    items: [
      { label: 'Stripe', value: 'stripe' },
      { label: 'Wise', value: 'wise' },
    ],
  },
];

export default function SectionLabelGroupHeadings() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <Command className="w-56 rounded-lg border">
        <CommandList>
          <CommandGroup heading="Ledgers">
            <CommandItem>Main Ledger</CommandItem>
            <CommandItem>Sandbox Ledger</CommandItem>
          </CommandGroup>
          <CommandGroup heading="Connectors">
            <CommandItem>Stripe</CommandItem>
            <CommandItem>Wise</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <Select items={groups}>
        <SelectTrigger className="w-56">
          <SelectValue placeholder="Select a service" />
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
    </div>
  );
}
