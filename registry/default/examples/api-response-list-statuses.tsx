import { ApiResponseList } from '@/components/ui-fragments/api-response-list';
import {
  type TApiContent,
  type TApiResponse,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';

const schemas: TApiSchemas = {
  Error: {
    type: 'object',
    properties: [
      {
        name: 'code',
        required: true,
        schema: { type: 'string', enum: ['VALIDATION', 'INTERNAL'] },
      },
      { name: 'message', required: true, schema: { type: 'string' } },
    ],
  },
};

const errorContent: TApiContent = {
  mediaType: 'application/json',
  schema: { ref: 'Error', name: 'Error' },
  examples: [],
};

const responses: TApiResponse[] = [
  {
    status: 'default',
    description: 'Any other error',
    headers: [],
    contents: [errorContent],
  },
  {
    status: '5XX',
    description: 'Server error',
    headers: [],
    contents: [errorContent],
  },
  {
    status: '4XX',
    description: 'Invalid request',
    headers: [],
    contents: [
      {
        ...errorContent,
        examples: [
          {
            name: 'Missing field',
            value: { code: 'VALIDATION', message: 'name is required' },
          },
          {
            name: 'Invalid date',
            value: { code: 'VALIDATION', message: 'date is not valid' },
          },
        ],
      },
    ],
  },
  { status: '304', description: 'Not modified', headers: [], contents: [] },
  {
    status: '200',
    description: 'The report',
    headers: [
      {
        name: 'ETag',
        required: true,
        schema: { type: 'string', description: 'The version of the report.' },
      },
    ],
    contents: [
      {
        mediaType: 'application/json',
        schema: {
          type: 'object',
          properties: [
            { name: 'total', required: true, schema: { type: 'integer' } },
          ],
        },
        examples: [],
      },
      {
        mediaType: 'text/csv',
        schema: { type: 'string' },
        examples: [{ name: 'Example', value: 'name,total\nusers:001,42' }],
      },
    ],
  },
];

export default function ApiResponseListStatuses() {
  return (
    <div className="w-full max-w-2xl">
      <ApiResponseList responses={responses} schemas={schemas} />
    </div>
  );
}
