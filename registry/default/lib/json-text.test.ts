import { describe, expect, it } from 'vitest';

import { formatJson, isJsonMediaType } from '@/registry/default/lib/json-text';

describe('formatJson', () => {
  it('indents like JSON.stringify', () => {
    const value = {
      text: 'a "quoted" {value}, [x]: \\',
      empty: {},
      list: [1, -2.5e3, [], [{ deep: null }]],
      flag: true,
    };

    expect(formatJson(JSON.stringify(value))).toBe(
      JSON.stringify(value, null, 2)
    );
  });

  it('keeps the digits of a 64-bit integer', () => {
    expect(formatJson('{"amount":9223372036854775807}')).toBe(
      '{\n  "amount": 9223372036854775807\n}'
    );
  });
});

describe('isJsonMediaType', () => {
  it.each([
    ['application/json; charset=utf-8', true],
    ['application/merge-patch+json', true],
    ['application/x-ndjson', false],
    ['text/plain', false],
  ])('reads %s', (mediaType, expected) => {
    expect(isJsonMediaType(mediaType)).toBe(expected);
  });
});
