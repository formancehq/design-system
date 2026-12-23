'use client';

import { Button } from '@/registry/default/ui/button';
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from '@/registry/default/ui/combobox';

const ledgers = [
  { label: 'Main Ledger', value: 'main-ledger' },
  { label: 'Test Ledger', value: 'test-ledger' },
  { label: 'Sandbox', value: 'sandbox' },
  { label: 'Production', value: 'production' },
];

export default function ComboboxPopup() {
  return (
    <Combobox items={ledgers} defaultValue={ledgers[0]}>
      <ComboboxTrigger render={<Button variant="field" className="w-64" />}>
        <ComboboxValue placeholder="Select a ledger" />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput showTrigger={false} placeholder="Search ledgers..." />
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
