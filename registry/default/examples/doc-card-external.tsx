import { Code } from 'lucide-react';

import { DocCard } from '@/components/ui-fragments/doc-card';

export default function DocCardExternal() {
  return (
    <DocCard
      title="Ledger on GitHub"
      description="Read the source code and report an issue."
      icon={Code}
      iconVariant="slate"
      href="https://github.com/formancehq/ledger"
      className="w-full max-w-md"
    />
  );
}
