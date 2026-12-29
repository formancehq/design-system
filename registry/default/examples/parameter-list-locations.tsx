import { ParameterList } from '@/components/ui-fragments/parameter-list';
import { type TApiParameter } from '@/registry/default/lib/openapi';

const parameters: TApiParameter[] = [
  {
    in: 'cookie',
    name: 'session',
    schema: { type: 'string', description: 'The session of the user.' },
  },
  {
    in: 'header',
    name: 'X-Request-Id',
    schema: { type: 'string', format: 'uuid' },
  },
  {
    in: 'query',
    name: 'filter',
    schema: {
      type: 'object',
      description: 'Filters the results. Open it to see its fields.',
      properties: [
        {
          name: 'status',
          schema: { type: 'string', enum: ['pending', 'succeeded', 'failed'] },
        },
        { name: 'after', schema: { type: 'string', format: 'date-time' } },
      ],
    },
  },
  {
    in: 'path',
    name: 'accountId',
    required: true,
    schema: { type: 'string', example: 'users:001' },
  },
];

export default function ParameterListLocations() {
  return (
    <div className="w-full max-w-2xl">
      <ParameterList parameters={parameters} schemas={{}} />
    </div>
  );
}
