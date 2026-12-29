import { DocCallout } from '@/components/ui-fragments/doc-callout';

export default function DocCalloutDemo() {
  return (
    <div className="w-full max-w-2xl">
      <DocCallout type="warning">
        <p>
          A ledger never deletes a transaction. To cancel one,{' '}
          <a href="https://docs.formance.com">revert it</a> with{' '}
          <code>POST /revert</code>.
        </p>
      </DocCallout>
    </div>
  );
}
