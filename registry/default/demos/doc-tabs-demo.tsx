import { DocTab, DocTabs } from '@/components/ui-fragments/doc-tabs';
import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';

export default function DocTabsDemo() {
  return (
    <DocTabs className="w-full max-w-2xl">
      <DocTab label="fctl">
        <p>Create a ledger from your terminal:</p>
        <CodeSnippet language="bash" code="fctl ledger create main" />
      </DocTab>
      <DocTab label="curl">
        <p>Create a ledger with the API:</p>
        <CodeSnippet
          language="bash"
          code={'curl -X POST "$STACK_URL/api/ledger/v2/main"'}
        />
      </DocTab>
      <DocTab label="Console">
        <ol>
          <li>Open the list of ledgers.</li>
          <li>
            Create a ledger with the name <code>main</code>.
          </li>
        </ol>
      </DocTab>
    </DocTabs>
  );
}
