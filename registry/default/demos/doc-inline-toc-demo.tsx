import { DocInlineToc } from '@/components/ui-fragments/doc-inline-toc';

const items = [
  { id: 'accounts', text: 'Accounts', depth: 2 },
  { id: 'account-names', text: 'Account names', depth: 3 },
  { id: 'account-metadata', text: 'Account metadata', depth: 3 },
  { id: 'transactions', text: 'Transactions', depth: 2 },
  { id: 'numscript', text: 'Write a Numscript', depth: 3 },
  { id: 'variables', text: 'Use variables', depth: 4 },
];

export default function DocInlineTocDemo() {
  return <DocInlineToc items={items} className="w-full max-w-xl" />;
}
