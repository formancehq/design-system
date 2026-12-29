import { DocConfig } from '@/components/ui-fragments/doc-config';
import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';

const manifest = `apiVersion: formance.com/v1beta1
kind: Settings
metadata:
  name: ledger-schema-enforcement-mode
spec:
  stacks:
    - '*'
  key: ledger.schema-enforcement-mode
  value: strict`;

export default function DocConfigDemo() {
  return (
    <DocConfig
      className="w-full max-w-2xl"
      setting="ledger.schema-enforcement-mode"
      type="string"
      defaultValue="audit"
      example="strict"
      description="Sets what the ledger does with a transaction that does not match the schema."
    >
      <CodeSnippet code={manifest} language="yaml" bordered={false} />
    </DocConfig>
  );
}
