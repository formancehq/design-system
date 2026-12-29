import { TableOfContents } from '@/registry/default/ui/table-of-contents';

const headings = [
  { id: 'accounts', title: 'Accounts', level: 2 },
  { id: 'account-names', title: 'Account names', level: 3 },
  { id: 'account-metadata', title: 'Account metadata', level: 3 },
  { id: 'transactions', title: 'Transactions', level: 2 },
  { id: 'numscript', title: 'Write a Numscript', level: 3 },
  { id: 'variables', title: 'Use variables', level: 4 },
];

export default function TableOfContentsInline() {
  return (
    <TableOfContents
      variant="inline"
      title="In this guide"
      headings={headings}
      className="w-full max-w-xl"
    />
  );
}
