import { DocTypeTable } from '@/components/ui-fragments/doc-type-table';

export default function DocTypeTableDeprecated() {
  return (
    <DocTypeTable
      className="w-full max-w-3xl"
      properties={{
        after: {
          type: 'string',
          deprecated: true,
          description: 'The last item of the page before. Use cursor.',
        },
        cursor: {
          type: 'string',
          description: 'The position of the page in the list.',
        },
      }}
    />
  );
}
