import { Callout } from '@/components/ui-fragments/callout';
import { Step, Steps } from '@/components/ui-fragments/steps';
import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';

const code = `send [USD/2 1000] (
  source = @world
  destination = @users:001:wallet
)`;

export default function StepsContent() {
  return (
    <div className="w-full max-w-2xl">
      <Steps>
        <Step title="Write the Numscript" headingLevel={4}>
          <p>This script moves 10 dollars to the wallet of a user:</p>
          <CodeSnippet code={code} language="numscript" />
        </Step>
        <Step title="Run it" headingLevel={4}>
          <p>You can run the script in two ways:</p>
          <ul>
            <li>with the API,</li>
            <li>
              with <code>fctl</code>, the command-line tool.
            </li>
          </ul>
          <Callout type="warning">
            <p>The ledger records the transaction immediately.</p>
          </Callout>
        </Step>
      </Steps>
    </div>
  );
}
