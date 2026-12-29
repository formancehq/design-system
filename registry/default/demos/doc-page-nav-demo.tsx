import { DocPageNav } from '@/components/ui-fragments/doc-page-nav';

export default function DocPageNavDemo() {
  return (
    <DocPageNav
      previous={{ title: 'Create a ledger', href: '#create-a-ledger' }}
      next={{ title: 'Post a transaction', href: '#post-a-transaction' }}
      className="w-full max-w-2xl"
    />
  );
}
