import { DocCallout } from '@/components/ui-fragments/doc-callout';
import { DocStep, DocSteps } from '@/components/ui-fragments/doc-steps';
import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';

const code = `send [USD/2 1000] (
  source = @world
  destination = @users:001:wallet
)`;

export default function DocStepsContent() {
  return (
    <div className="w-full max-w-2xl">
      <DocSteps>
        <DocStep title="Write the Numscript" headingLevel={4}>
          <p>This script moves 10 dollars to the wallet of a user:</p>
          <CodeSnippet code={code} language="numscript" />
        </DocStep>
        <DocStep title="Run it" headingLevel={4}>
          <p>You can run the script in two ways:</p>
          <ul>
            <li>with the API,</li>
            <li>
              with <code>fctl</code>, the command-line tool.
            </li>
          </ul>
          <DocCallout type="warning">
            <p>The ledger records the transaction immediately.</p>
          </DocCallout>
        </DocStep>
      </DocSteps>
    </div>
  );
}
