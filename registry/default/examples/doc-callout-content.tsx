import { DocCallout } from '@/components/ui-fragments/doc-callout';

export default function DocCalloutContent() {
  return (
    <div className="w-full max-w-2xl">
      <DocCallout
        type="tip"
        title="Use an idempotency key when you send a payment again after a network error"
      >
        <p>
          The key makes sure that the ledger records the transaction only once.
        </p>
        <ul>
          <li>
            Send it in the <code>Idempotency-Key</code> header.
          </li>
          <li>Use the same key and the same body for each try.</li>
          <li>
            Read the <a href="https://docs.formance.com">API documentation</a>{' '}
            for the details.
          </li>
        </ul>
      </DocCallout>
    </div>
  );
}
