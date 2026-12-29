import { Callout } from '@/components/ui-fragments/callout';

export default function CalloutDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Callout type="warning">
        <p>
          A ledger never deletes a transaction. To cancel one,{' '}
          <a href="https://docs.formance.com">revert it</a> with{' '}
          <code>POST /revert</code>.
        </p>
      </Callout>
    </div>
  );
}
