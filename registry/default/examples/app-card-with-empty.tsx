import { Server } from 'lucide-react';

import { AppCard } from '@/components/ui-fragments/app-card';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

export default function AppCardWithEmptyExample() {
  return (
    <div className="w-full max-w-2xl">
      <AppCard title="Ledgers" appIcon={Server} iconVariant="cobalt">
        <Empty variant="muted">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Server />
            </EmptyMedia>
            <EmptyTitle>No ledgers found</EmptyTitle>
            <EmptyDescription>
              Create a new ledger to get started.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">Create ledger</Button>
          </EmptyContent>
        </Empty>
      </AppCard>
    </div>
  );
}
