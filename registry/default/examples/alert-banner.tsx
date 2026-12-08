import { AlertTriangle } from 'lucide-react';

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/registry/default/ui/alert';

export default function AlertBanner() {
  return (
    <div className="w-full overflow-hidden rounded-lg border">
      <Alert variant="warning" banner>
        <AlertTriangle />
        <AlertTitle>This stack is disabled</AlertTitle>
        <AlertDescription>
          Enable the stack to write to its ledgers again.
        </AlertDescription>
      </Alert>
      <p className="p-6 text-sm text-muted-foreground">Page content</p>
    </div>
  );
}
