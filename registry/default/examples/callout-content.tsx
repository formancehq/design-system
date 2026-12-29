import { Callout } from '@/components/ui-fragments/callout';

export default function CalloutContent() {
  return (
    <div className="w-full max-w-2xl">
      <Callout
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
      </Callout>
    </div>
  );
}
