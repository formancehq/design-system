import { Step, Steps } from '@/components/ui-fragments/steps';

export default function StepsDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Steps>
        <Step title="Create a ledger">
          <p>
            Give it a name, for example <code>main</code>.
          </p>
        </Step>
        <Step title="Add funds">
          <p>
            Move money from <code>@world</code> to a user account.
          </p>
        </Step>
        <Step title="Read the balance">
          <p>Open the account to see its balance for each asset.</p>
        </Step>
      </Steps>
    </div>
  );
}
