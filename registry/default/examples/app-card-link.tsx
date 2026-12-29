import { BookOpen, Code } from 'lucide-react';

import { AppCard } from '@/components/ui-fragments/app-card';

export default function AppCardLinkExample() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <AppCard
        title="Ledger"
        description="Record every movement of money in one place."
        appIcon={BookOpen}
        iconVariant="emerald"
        href="#ledger"
      />
      <AppCard
        title="Ledger on GitHub"
        description="Read the source code and report an issue."
        appIcon={Code}
        iconVariant="slate"
        href="https://github.com/formancehq/ledger"
      />
    </div>
  );
}
