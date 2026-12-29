import { DocConfig } from '@/components/ui-fragments/doc-config';

export default function DocConfigNote() {
  return (
    <DocConfig
      className="w-full max-w-2xl"
      setting="ledger.api.bulk-max-size"
      type="int"
      defaultValue="100"
      description="Sets the maximum number of items in a bulk request."
    >
      <p>
        Your administrator can change this setting. See the{' '}
        <a href="#doc-config">configuration guide</a>.
      </p>
    </DocConfig>
  );
}
