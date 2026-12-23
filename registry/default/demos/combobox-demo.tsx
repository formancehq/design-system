'use client';

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/registry/default/ui/combobox';

const ledgers = [
  { label: 'Main Ledger', value: 'main-ledger' },
  { label: 'Test Ledger', value: 'test-ledger' },
  { label: 'Sandbox', value: 'sandbox' },
  { label: 'Production', value: 'production' },
];

export default function ComboboxDemo() {
  return (
    <Combobox items={ledgers}>
      <ComboboxInput placeholder="Select a ledger" className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No ledger found.</ComboboxEmpty>
        <ComboboxList>
          {(ledger: (typeof ledgers)[number]) => (
            <ComboboxItem key={ledger.value} value={ledger}>
              {ledger.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
