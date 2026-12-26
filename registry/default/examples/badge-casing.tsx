'use client';

import { Badge } from '@/registry/default/ui/badge';

export default function BadgeCasing() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="outline">Accounts</Badge>
      <Badge variant="outline" casing="normal">
        Accounts
      </Badge>
    </div>
  );
}
