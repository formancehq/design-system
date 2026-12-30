import { ApiSchemaTree } from '@/components/ui-fragments/api-schema-tree';
import {
  type TApiSchema,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';

const schemas: TApiSchemas = {
  Account: {
    type: 'object',
    properties: [
      {
        name: 'address',
        required: true,
        schema: { type: 'string', readOnly: true, example: 'users:001' },
      },
      {
        name: 'secret',
        schema: { type: 'string', writeOnly: true, minLength: 12 },
      },
      {
        name: 'alias',
        schema: {
          type: 'string',
          deprecated: true,
          description: 'Use `address` instead.',
        },
      },
    ],
  },
};

const roots: { title: string; schema: TApiSchema }[] = [
  {
    title: 'Array',
    schema: { type: 'array', items: { ref: 'Account', name: 'Account' } },
  },
  {
    title: 'Map',
    schema: { type: 'object', additionalProperties: { type: 'string' } },
  },
  {
    title: 'Union',
    schema: {
      variants: [
        { type: 'string', example: 'users:001' },
        { ref: 'Account', name: 'Account' },
      ],
    },
  },
  {
    title: 'Enum',
    schema: { type: 'string', enum: ['asc', 'desc'], default: 'asc' },
  },
  {
    title: 'Integer',
    schema: { type: 'integer', format: 'int64', minimum: 0, nullable: true },
  },
];

export default function ApiSchemaTreeRoots() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-8">
      {roots.map(({ title, schema }) => (
        <section key={title} className="flex flex-col gap-2">
          <h4 className="text-sm font-medium">{title}</h4>
          <ApiSchemaTree schema={schema} schemas={schemas} />
        </section>
      ))}
    </div>
  );
}
