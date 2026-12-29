import { DocCallout } from '@/components/ui-fragments/doc-callout';

export default function DocCalloutTypes() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <DocCallout type="note">
        <p>Account addresses are case-sensitive.</p>
      </DocCallout>
      <DocCallout type="info">
        <p>The ledger creates an account the first time that you use it.</p>
      </DocCallout>
      <DocCallout type="tip">
        <p>Put metadata on a transaction to find it later.</p>
      </DocCallout>
      <DocCallout type="warning">
        <p>An unbounded overdraft lets a balance go below zero.</p>
      </DocCallout>
      <DocCallout type="error">
        <p>A transaction fails when the source has insufficient funds.</p>
      </DocCallout>
      <DocCallout type="success">
        <p>The balances of all accounts add up to zero.</p>
      </DocCallout>
    </div>
  );
}
