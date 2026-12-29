import { DocConfig } from '@/components/ui-fragments/doc-config';

export default function DocConfigHeaderOnly() {
  return (
    <DocConfig
      className="w-full max-w-2xl"
      setting="ledger.experimental-features"
      type="bool"
      defaultValue="false"
    />
  );
}
