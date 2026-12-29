import { Callout } from '@/components/ui-fragments/callout';

export default function CalloutTypes() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <Callout type="note">
        <p>Account addresses are case-sensitive.</p>
      </Callout>
      <Callout type="info">
        <p>The ledger creates an account the first time that you use it.</p>
      </Callout>
      <Callout type="tip">
        <p>Put metadata on a transaction to find it later.</p>
      </Callout>
      <Callout type="warning">
        <p>An unbounded overdraft lets a balance go below zero.</p>
      </Callout>
      <Callout type="error">
        <p>A transaction fails when the source has insufficient funds.</p>
      </Callout>
      <Callout type="success">
        <p>The balances of all accounts add up to zero.</p>
      </Callout>
    </div>
  );
}
