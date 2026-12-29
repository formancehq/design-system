import { describe, expect, it } from 'vitest';

import {
  buildExample,
  getSchemaLabel,
  listOperations,
  readOperation,
  resolveSchema,
} from '@/registry/default/lib/openapi';

const document = {
  paths: {
    '/ledgers/{ledger}': {
      parameters: [
        {
          name: 'ledger',
          in: 'path',
          required: true,
          schema: { type: 'string' },
        },
        { name: 'dryRun', in: 'query', schema: { type: 'boolean' } },
      ],
      post: {
        operationId: 'createEntry',
        tags: ['ledger.v2'],
        security: [{ Authorization: ['ledger:write'] }],
        parameters: [
          { $ref: '#/components/parameters/PageSize' },
          {
            name: 'dryRun',
            in: 'query',
            description: 'From the operation',
            schema: { type: 'boolean', default: false },
          },
        ],
        requestBody: { $ref: '#/components/requestBodies/Entry' },
        responses: {
          200: { description: 'OK' },
          default: { $ref: '#/components/responses/Error' },
        },
      },
      get: { summary: 'No operationId' },
    },
  },
  components: {
    parameters: {
      PageSize: {
        name: 'pageSize',
        in: 'query',
        example: 100,
        schema: { type: 'integer', maximum: 1000, example: 15 },
      },
    },
    requestBodies: {
      Entry: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/Entry' },
          },
        },
      },
    },
    responses: {
      Error: {
        description: 'Error',
        headers: { 'Retry-After': { schema: { type: 'integer' } } },
        content: { 'application/json': { schema: { type: 'object' } } },
      },
    },
    schemas: {
      Unused: { type: 'string' },
      Named: {
        type: 'object',
        properties: { name: { type: 'string', example: 'main' } },
        required: ['name'],
      },
      Middle: { allOf: [{ $ref: '#/components/schemas/Named' }] },
      Entry: {
        'x-speakeasy-name-override': 'V2Entry',
        allOf: [
          { $ref: '#/components/schemas/Middle' },
          {
            type: 'object',
            properties: { id: { type: 'integer', readOnly: true } },
          },
        ],
        properties: {
          parent: {
            allOf: [{ $ref: '#/components/schemas/Entry' }],
            description: 'The parent',
            nullable: true,
          },
          children: {
            type: 'array',
            items: { $ref: '#/components/schemas/Entry' },
          },
          metadata: {
            type: 'object',
            additionalProperties: { type: 'string' },
          },
          target: {
            oneOf: [{ type: 'string', enum: ['A', 'B'] }, { type: 'integer' }],
          },
          old: { type: 'string', deprecated: true },
          at: { type: ['string', 'null'], format: 'date-time' },
        },
      },
    },
  },
};

const { operation, schemas } = readOperation(document, 'createEntry')!;
const body = operation.requestBody!.contents[0]!.schema!;
const fields = Object.fromEntries(
  resolveSchema(body, schemas).properties!.map((field) => [field.name, field])
);

describe('readOperation', () => {
  it('merges the parameters of the path and of the operation', () => {
    expect(operation.parameters).toEqual([
      {
        name: 'ledger',
        in: 'path',
        required: true,
        schema: { type: 'string' },
      },
      {
        name: 'dryRun',
        in: 'query',
        schema: {
          type: 'boolean',
          default: false,
          description: 'From the operation',
        },
      },
      {
        name: 'pageSize',
        in: 'query',
        schema: { type: 'integer', maximum: 1000, example: 100 },
      },
    ]);
  });

  it('follows the references to a body and to a response', () => {
    expect(operation.requestBody?.required).toBe(true);
    expect(operation.responses[1]).toMatchObject({
      status: 'default',
      headers: [{ name: 'Retry-After', schema: { type: 'integer' } }],
      contents: [{ mediaType: 'application/json' }],
    });
  });

  it('merges nested allOf parts with the own properties', () => {
    expect(Object.keys(fields)).toEqual([
      'name',
      'id',
      'parent',
      'children',
      'metadata',
      'target',
      'old',
      'at',
    ]);
    expect(fields.name?.required).toBe(true);
  });

  it('keeps a described reference as a reference', () => {
    expect(fields.parent?.schema).toEqual({
      ref: 'Entry',
      name: 'V2Entry',
      description: 'The parent',
      nullable: true,
    });
  });

  it('sends only the schemas that the operation can reach', () => {
    expect(Object.keys(schemas)).toEqual(['Entry']);
  });

  it('gives null for an unknown operation', () => {
    expect(readOperation(document, 'nope')).toBeNull();
  });
});

describe('listOperations', () => {
  it('lists only the operations that have an id', () => {
    expect(
      listOperations(document).map(({ id, method }) => [id, method])
    ).toEqual([['createEntry', 'POST']]);
  });
});

describe('getSchemaLabel', () => {
  it.each([
    ['parent', 'V2Entry'],
    ['children', 'V2Entry[]'],
    ['metadata', 'map of string'],
    ['target', 'one of'],
    ['at', 'string (date-time)'],
  ])('names the type of %s', (name, label) => {
    expect(getSchemaLabel(fields[name]!.schema, schemas)).toBe(label);
  });
});

describe('buildExample', () => {
  it('stops at a cycle, and leaves out deprecated and read-only properties', () => {
    expect(buildExample(body, schemas)).toEqual({
      name: 'main',
      parent: {},
      children: [],
      metadata: {},
      target: 'A',
      at: '2026-01-01T00:00:00Z',
    });
  });

  it('keeps the read-only properties of a response', () => {
    expect(buildExample(body, schemas, 'response')).toMatchObject({ id: 0 });
  });
});

describe('a schema with the name of an object method', () => {
  it('keeps its properties', () => {
    const result = readOperation(
      {
        paths: {
          '/entries': {
            post: {
              operationId: 'create',
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/constructor' },
                  },
                },
              },
            },
          },
        },
        components: {
          schemas: {
            constructor: {
              type: 'object',
              properties: { name: { type: 'string' } },
            },
          },
        },
      },
      'create'
    )!;

    expect(
      resolveSchema(
        result.operation.requestBody!.contents[0]!.schema!,
        result.schemas
      ).properties?.map(({ name }) => name)
    ).toEqual(['name']);
  });
});
