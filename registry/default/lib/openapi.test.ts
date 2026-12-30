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

function readBody(schema: object, components: object = {}) {
  const result = readOperation(
    {
      paths: {
        '/entries': {
          post: {
            operationId: 'create',
            requestBody: { content: { 'application/json': { schema } } },
          },
        },
      },
      components: { schemas: components },
    },
    'create'
  )!;

  return {
    schema: result.operation.requestBody!.contents[0]!.schema!,
    schemas: result.schemas,
  };
}

describe('a schema with the name __proto__', () => {
  it.each([
    ['simple', '{ "type": "string" }'],
    ['recursive', '{ "$ref": "#/components/schemas/__proto__" }'],
  ])('stays in the schemas that go to the client: %s', (_kind, child) => {
    const { schemas } = readOperation(
      JSON.parse(`{
        "paths": { "/a": { "post": {
          "operationId": "create",
          "requestBody": { "content": { "application/json": {
            "schema": { "$ref": "#/components/schemas/__proto__" }
          } } }
        } } },
        "components": { "schemas": {
          "__proto__": { "type": "object", "properties": { "child": ${child} } }
        } }
      }`),
      'create'
    )!;

    expect(Object.getPrototypeOf(schemas)).toBe(Object.prototype);
    expect(JSON.stringify(schemas)).toMatch(
      /^{"__proto__":{"type":"object","properties":\[{"name":"child"/
    );
  });
});

describe('the example of a union with shared properties', () => {
  const id = { type: 'string', example: 'pay_1' };

  it.each([
    ['next to the properties', { properties: { id } }],
    ['in an allOf', { allOf: [{ type: 'object', properties: { id } }] }],
  ])('has the fields of the first variant: %s', (_kind, base) => {
    const { schema, schemas } = readBody({
      ...base,
      oneOf: [
        { type: 'object', properties: { card: { type: 'string' } } },
        { type: 'object', properties: { bank: { type: 'string' } } },
      ],
    });

    expect(buildExample(schema, schemas)).toEqual({
      id: 'pay_1',
      card: 'string',
    });
  });

  it('prefers the value of the variant for a property that both have', () => {
    const { schema, schemas } = readBody({
      properties: { type: { type: 'string' } },
      oneOf: [{ properties: { type: { type: 'string', const: 'card' } } }],
    });

    expect(buildExample(schema, schemas)).toEqual({ type: 'card' });
  });

  it('keeps the shared properties when a variant has only constraints', () => {
    const { schema, schemas } = readBody({
      properties: { id },
      oneOf: [{ required: ['id'] }],
    });

    expect(buildExample(schema, schemas)).toEqual({ id: 'pay_1' });
  });
});

describe('an allOf', () => {
  const Base = {
    type: 'object',
    example: { id: 'base-1' },
    properties: { id: { type: 'string' }, note: { type: 'string' } },
  };
  const base = { $ref: '#/components/schemas/Base' };

  it('makes the properties of a single reference required', () => {
    const { schema, schemas } = readBody(
      { allOf: [base], required: ['id'] },
      { Base }
    );

    expect(schema.name).toBe('Base');
    expect(
      resolveSchema(schema, schemas).properties?.map((field) => [
        field.name,
        field.required ?? false,
      ])
    ).toEqual([
      ['id', true],
      ['note', false],
    ]);
    expect(schemas.Base?.properties?.[0]?.required).toBeUndefined();
  });

  it('keeps the values of a part example and adds the other properties', () => {
    const { schema, schemas } = readBody(
      { allOf: [base, { properties: { extra: { type: 'integer' } } }] },
      { Base }
    );

    expect(buildExample(schema, schemas)).toEqual({
      id: 'base-1',
      note: 'string',
      extra: 0,
    });
  });

  it('prefers the example of the whole schema', () => {
    const { schema, schemas } = readBody(
      {
        allOf: [base, { properties: { extra: { type: 'integer' } } }],
        example: { id: 'whole', extra: 3 },
      },
      { Base }
    );

    expect(buildExample(schema, schemas)).toEqual({ id: 'whole', extra: 3 });
  });

  it('keeps the example of a part when no other part has properties', () => {
    const { schema, schemas } = readBody(
      { allOf: [base, { description: 'Described' }] },
      { Base }
    );

    expect(buildExample(schema, schemas)).toEqual({ id: 'base-1' });
  });
});

describe('a reference with a structure next to it', () => {
  const schemas = {
    Base: {
      type: 'object',
      required: ['id'],
      properties: { id: { type: 'string' } },
    },
  };
  const base = { $ref: '#/components/schemas/Base' };
  const extra = {
    required: ['extra'],
    properties: { extra: { type: 'integer' } },
  };

  it.each([
    ['next to the reference', { ...base, ...extra }],
    ['in the only part of an allOf', { allOf: [{ ...base, ...extra }] }],
    ['in an allOf next to the reference', { ...base, allOf: [extra] }],
  ])('keeps the properties of both %s', (_, schema) => {
    const entry = readBody(schema, schemas);

    expect(entry.schema.properties).toEqual([
      { name: 'id', required: true, schema: { type: 'string' } },
      { name: 'extra', required: true, schema: { type: 'integer' } },
    ]);
    expect(buildExample(entry.schema, entry.schemas)).toEqual({
      id: 'string',
      extra: 0,
    });
  });

  it('keeps the values of a map', () => {
    const { schema } = readBody(
      { allOf: [base], additionalProperties: { type: 'integer' } },
      schemas
    );

    expect(schema).toMatchObject({
      properties: [{ name: 'id' }],
      additionalProperties: { type: 'integer' },
    });
  });

  it('stays a reference when it only closes the object', () => {
    expect(
      readBody({ ...base, additionalProperties: false }, schemas).schema
    ).toEqual({ ref: 'Base', name: 'Base' });
  });

  it('stops when the schema contains itself', () => {
    const node = { $ref: '#/components/schemas/Node' };
    const { schema } = readBody(node, {
      Node: {
        type: 'object',
        properties: {
          child: { ...node, properties: { depth: { type: 'integer' } } },
        },
      },
    });

    expect(schema).toEqual({ ref: 'Node', name: 'Node' });
  });
});

describe('two unions in an allOf', () => {
  const union = (...names: string[]) => ({
    oneOf: names.map((name) => ({ $ref: `#/components/schemas/${name}` })),
  });
  const withProperty = (name: string) => ({
    type: 'object',
    properties: { [name]: { type: 'string' } },
  });

  it('gives each pair of variants', () => {
    const { schema, schemas } = readBody(
      { allOf: [union('Card', 'Bank'), union('Once', 'Monthly')] },
      {
        Card: withProperty('card'),
        Bank: withProperty('bank'),
        Once: withProperty('once'),
        Monthly: withProperty('monthly'),
      }
    );

    expect(
      schema.variants?.map((variant) => getSchemaLabel(variant, schemas))
    ).toEqual([
      'Card & Once',
      'Card & Monthly',
      'Bank & Once',
      'Bank & Monthly',
    ]);
    expect(buildExample(schema, schemas)).toEqual({
      card: 'string',
      once: 'string',
    });
  });

  it('keeps a union that two parts share', () => {
    const { schema } = readBody(
      { allOf: [union('Card', 'Bank'), union('Card', 'Bank')] },
      { Card: withProperty('card'), Bank: withProperty('bank') }
    );

    expect(schema.variants).toHaveLength(2);
  });

  it('stops when the variants contain the unions', () => {
    const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
    const { schema, schemas } = readBody(ref('Both'), {
      Both: { allOf: [ref('Left'), ref('Right')] },
      Left: union('Both', 'Right'),
      Right: union('Both', 'Left'),
    });

    expect(resolveSchema(schema, schemas).variants).toHaveLength(4);
    expect(() => buildExample(schema, schemas)).not.toThrow();
  });
});

describe('a schema that contains itself', () => {
  it('stops at a reference outside the components', () => {
    const { schema, schemas } = readBody({
      type: 'object',
      properties: {
        name: { type: 'string' },
        child: {
          $ref: '#/paths/~1entries/post/requestBody/content/application~1json/schema',
        },
      },
    });

    expect(buildExample(schema, schemas)).toMatchObject({
      name: 'string',
      child: { name: 'string' },
    });
    expect(JSON.stringify(schemas).length).toBeLessThan(1000);
  });

  it('stops at an allOf that adds properties', () => {
    const { schema, schemas } = readBody(
      { $ref: '#/components/schemas/Node' },
      {
        Node: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            parent: {
              title: 'Parent',
              allOf: [{ $ref: '#/components/schemas/Node' }],
              properties: { depth: { type: 'integer' } },
            },
          },
        },
      }
    );
    const parent = resolveSchema(schema, schemas).properties?.[1]?.schema;

    expect(parent).toMatchObject({ name: 'Parent' });
    expect(
      resolveSchema(parent!, schemas).properties?.map(({ name }) => name)
    ).toEqual(['id', 'parent', 'depth']);
    expect(buildExample(schema, schemas)).toMatchObject({
      id: 'string',
      parent: { id: 'string', depth: 0 },
    });
  });

  it('reads a reference to a part of a component', () => {
    const { schema } = readBody(
      { $ref: '#/components/schemas/My%20Entry/properties/id' },
      { 'My Entry': { properties: { id: { type: 'integer' } } } }
    );

    expect(schema).toEqual({ type: 'integer' });
  });
});

describe('a parameter with a content', () => {
  it('has the schema and the example of its content', () => {
    const { operation } = readOperation(
      {
        paths: {
          '/entries': {
            get: {
              operationId: 'list',
              parameters: [
                {
                  name: 'filter',
                  in: 'query',
                  content: {
                    'application/json': {
                      schema: { type: 'object' },
                      examples: { byId: { value: { id: 1 } } },
                    },
                  },
                },
              ],
            },
          },
        },
      },
      'list'
    )!;

    expect(operation.parameters[0]?.schema).toEqual({
      type: 'object',
      example: { id: 1 },
    });
  });
});

describe('the constraints of a schema', () => {
  it('uses a constant as the example, even a false one', () => {
    const { schema, schemas } = readBody({
      properties: {
        resource: { type: 'string', const: 'accounts' },
        strict: { type: 'boolean', const: false },
      },
    });

    expect(buildExample(schema, schemas)).toEqual({
      resource: 'accounts',
      strict: false,
    });
  });

  it.each([
    ['3.0', { minimum: 5, exclusiveMinimum: true, exclusiveMaximum: false }],
    ['3.1', { exclusiveMinimum: 5 }],
  ])('reads an exclusive bound of OpenAPI %s', (_version, bounds) => {
    const { schema, schemas } = readBody({ type: 'integer', ...bounds });

    expect(schema).toEqual({ type: 'integer', exclusiveMinimum: 5 });
    expect(buildExample(schema, schemas)).toBe(6);
  });

  it.each([
    [{ type: 'integer' }, 0],
    [{ type: 'integer', minimum: 1, maximum: 10 }, 1],
    [{ type: 'integer', maximum: -1 }, -1],
    [{ type: 'integer', exclusiveMaximum: 0 }, -1],
    [{ type: 'integer', minimum: 0.5, maximum: 1.5 }, 1],
    [{ type: 'integer', minimum: 5, multipleOf: 10 }, 10],
    [{ type: 'number', maximum: -0.5 }, -0.5],
    [{ type: 'number', exclusiveMinimum: 0, maximum: 0.5 }, 0.5],
    [{ type: 'number', exclusiveMinimum: 0, exclusiveMaximum: 0.5 }, 0.25],
  ])('builds a number in the bounds of %j', (body, example) => {
    const { schema, schemas } = readBody(body);

    expect(buildExample(schema, schemas)).toBe(example);
  });

  it.each([
    [{}, ['string']],
    [{ minItems: 0 }, ['string']],
    [{ minItems: 2 }, ['string', 'string']],
    [{ minItems: 2, maxItems: 3 }, ['string', 'string']],
    [{ maxItems: 0 }, []],
  ])('builds an array with the number of items of %j', (bounds, example) => {
    const { schema, schemas } = readBody({
      type: 'array',
      items: { type: 'string' },
      ...bounds,
    });

    expect(buildExample(schema, schemas)).toEqual(example);
  });

  it('keeps multipleOf and uniqueItems', () => {
    expect(
      readBody({
        type: 'array',
        uniqueItems: true,
        items: { type: 'integer', multipleOf: 10 },
      }).schema
    ).toEqual({
      type: 'array',
      uniqueItems: true,
      items: { type: 'integer', multipleOf: 10 },
    });
  });
});

describe('the examples of a content', () => {
  it('leaves out an example that has only an external value', () => {
    const { operation } = readOperation(
      {
        paths: {
          '/entries': {
            post: {
              operationId: 'create',
              requestBody: {
                content: {
                  'application/json': {
                    examples: {
                      external: { externalValue: 'https://example.com/a.json' },
                      inline: { value: null },
                    },
                  },
                },
              },
            },
          },
        },
      },
      'create'
    )!;

    expect(operation.requestBody!.contents[0]!.examples).toEqual([
      { name: 'inline', value: null },
    ]);
  });
});
