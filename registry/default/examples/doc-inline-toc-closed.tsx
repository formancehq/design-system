import { DocInlineToc } from '@/components/ui-fragments/doc-inline-toc';

const items = [
  { id: 'create-a-payment', text: 'Create a payment', depth: 2 },
  { id: 'read-a-payment', text: 'Read a payment', depth: 2 },
];

export default function DocInlineTocClosed() {
  return (
    <DocInlineToc
      items={items}
      title="In this guide"
      defaultOpen={false}
      className="w-full max-w-xl"
    />
  );
}
