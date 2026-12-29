import { DocTypeTable } from '@/components/ui-fragments/doc-type-table';

export default function DocTypeTableDemo() {
  return (
    <DocTypeTable
      className="w-full max-w-3xl"
      properties={{
        source: {
          type: 'string',
          required: true,
          description: 'The account that sends the funds.',
        },
        destination: {
          type: 'string',
          required: true,
          description: 'The account that receives the funds.',
        },
        reference: {
          type: 'string',
          description: 'A unique reference for the transaction.',
        },
        pageSize: {
          type: 'number',
          defaultValue: '15',
          description: 'The number of transactions on a page.',
        },
      }}
    />
  );
}
