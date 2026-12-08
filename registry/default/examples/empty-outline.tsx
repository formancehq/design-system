import { InboxIcon } from 'lucide-react';

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

export default function EmptyOutline() {
  return (
    <Empty variant="outline">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <InboxIcon />
        </EmptyMedia>
        <EmptyTitle>No ledgers yet</EmptyTitle>
        <EmptyDescription>
          Create a ledger to start recording transactions.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
