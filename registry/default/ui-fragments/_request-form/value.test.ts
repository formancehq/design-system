import { describe, expect, it } from 'vitest';

import type { TApiOperation } from '@/registry/default/lib/openapi';
import {
  getInitialRequestFormValue,
  getRequestFormErrors,
} from '@/registry/default/ui-fragments/_request-form/value';

const operation: TApiOperation = {
  id: 'createEntry',
  method: 'POST',
  path: '/ledgers/{ledger}/entries',
  tags: [],
  scopes: [],
  responses: [],
  parameters: [
    { name: 'ledger', in: 'path', required: true, schema: { ref: 'Ledger' } },
    {
      name: 'strict',
      in: 'query',
      required: true,
      schema: { type: 'boolean', default: false },
    },
    {
      name: 'ledger',
      in: 'query',
      schema: { type: 'string', example: 'other', default: 'other' },
    },
  ],
  requestBody: {
    required: true,
    contents: [
      {
        mediaType: 'application/json; charset=utf-8',
        schema: { type: 'object', example: { from: 'schema' } },
        examples: [{ name: 'default', value: { from: 'example' } }],
      },
      { mediaType: 'text/plain', examples: [] },
    ],
  },
};
const schemas = { Ledger: { type: 'string', example: 'main' } };
const initial = getInitialRequestFormValue(operation, schemas);

describe('getInitialRequestFormValue', () => {
  it('fills the required parameters only, and keeps a false default', () => {
    expect(initial.parameters).toEqual({
      'path:ledger': 'main',
      'query:strict': 'false',
      'query:ledger': '',
    });
  });

  it('prefers the documented example of the first media type', () => {
    expect(initial.mediaType).toBe('application/json; charset=utf-8');
    expect(JSON.parse(initial.body)).toEqual({ from: 'example' });
  });

  it('gives an empty body to an operation without one', () => {
    expect(
      getInitialRequestFormValue(
        { ...operation, requestBody: undefined },
        schemas
      )
    ).toMatchObject({ mediaType: undefined, body: '' });
  });
});

describe('getRequestFormErrors', () => {
  it('accepts the initial value', () => {
    expect(getRequestFormErrors(operation, initial)).toEqual({
      parameters: {},
      body: undefined,
    });
  });

  it('reports a blank required parameter by its location', () => {
    const errors = getRequestFormErrors(operation, {
      ...initial,
      parameters: { ...initial.parameters, 'path:ledger': ' ' },
    });

    expect(Object.keys(errors.parameters)).toEqual(['path:ledger']);
  });

  it('checks the syntax of a JSON body only', () => {
    const invalid = { ...initial, body: '{"a": ' };

    expect(getRequestFormErrors(operation, invalid).body).toMatch(
      /^Invalid JSON/
    );
    expect(
      getRequestFormErrors(operation, { ...invalid, mediaType: 'text/plain' })
        .body
    ).toBeUndefined();
  });

  it('accepts an empty body only when the body is optional', () => {
    const empty = { ...initial, body: '' };
    const optional = {
      ...operation,
      requestBody: { ...operation.requestBody!, required: false },
    };

    expect(getRequestFormErrors(operation, empty).body).toBeDefined();
    expect(getRequestFormErrors(optional, empty).body).toBeUndefined();
  });
});
