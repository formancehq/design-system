import { DocPageNav } from '@/components/ui-fragments/doc-page-nav';

export default function DocPageNavNextOnly() {
  return (
    <DocPageNav
      next={{ title: 'Create a ledger', href: '#create-a-ledger' }}
      className="w-full max-w-2xl"
    />
  );
}
