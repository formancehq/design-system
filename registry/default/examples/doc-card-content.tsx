import { BookOpen } from 'lucide-react';

import { DocCard } from '@/components/ui-fragments/doc-card';

export default function DocCardContent() {
  return (
    <DocCard
      title="Double-entry accounting"
      icon={BookOpen}
      iconVariant="gold"
      className="w-full max-w-md"
    >
      <p>Each transaction has a source and a destination.</p>
      <p>The sum of all the balances is always zero.</p>
    </DocCard>
  );
}
