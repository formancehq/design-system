import { ChevronsUpDown } from 'lucide-react';

import { Button } from '@/registry/default/ui/button';

export default function ButtonField() {
  return (
    <Button variant="field" role="combobox" className="w-[240px]">
      Select a ledger
      <ChevronsUpDown className="ml-2 size-4 opacity-50" />
    </Button>
  );
}
