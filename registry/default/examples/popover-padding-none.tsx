'use client';

import { Button } from '@/registry/default/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/registry/default/ui/popover';
import { Separator } from '@/registry/default/ui/separator';

export default function PopoverPaddingNone() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent padding="none">
        <p className="px-4 py-3 text-sm font-medium">main-ledger</p>
        <Separator />
        <p className="px-4 py-3 text-sm text-muted-foreground">
          The content reaches the edges of the popover.
        </p>
      </PopoverContent>
    </Popover>
  );
}
