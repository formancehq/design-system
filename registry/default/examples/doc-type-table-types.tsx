import { DocTypeTable } from '@/components/ui-fragments/doc-type-table';

export default function DocTypeTableTypes() {
  return (
    <DocTypeTable
      className="w-full max-w-3xl"
      properties={{
        postings: {
          type: 'Posting[]',
          typeHref: '#doc-type-table',
          required: true,
          description: 'The movements of money in the transaction.',
        },
        timestamp: {
          type: 'string',
          typeDescription: 'An RFC 3339 date',
          defaultValue: 'now',
          description: 'The date of the transaction.',
        },
      }}
    />
  );
}
