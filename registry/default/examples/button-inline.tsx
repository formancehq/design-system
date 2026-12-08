import { Button } from '@/registry/default/ui/button';

export default function ButtonInline() {
  return (
    <p className="max-w-sm text-sm text-muted-foreground">
      No ledger matches this filter.{' '}
      <Button variant="link" size="inline" font="sans">
        Clear the filter
      </Button>{' '}
      to see all the ledgers.
    </p>
  );
}
