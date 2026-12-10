import { Server } from 'lucide-react';

import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

export default function EmptyMuted() {
  return (
    <Empty variant="muted">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Server />
        </EmptyMedia>
        <EmptyTitle>No ledgers found</EmptyTitle>
        <EmptyDescription>Create a new ledger to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Create ledger</Button>
      </EmptyContent>
    </Empty>
  );
}
