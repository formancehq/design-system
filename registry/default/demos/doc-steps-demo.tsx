import { DocStep, DocSteps } from '@/components/ui-fragments/doc-steps';

export default function DocStepsDemo() {
  return (
    <div className="w-full max-w-2xl">
      <DocSteps>
        <DocStep title="Create a ledger">
          <p>
            Give it a name, for example <code>main</code>.
          </p>
        </DocStep>
        <DocStep title="Add funds">
          <p>
            Move money from <code>@world</code> to a user account.
          </p>
        </DocStep>
        <DocStep title="Read the balance">
          <p>Open the account to see its balance for each asset.</p>
        </DocStep>
      </DocSteps>
    </div>
  );
}
