import { describe, expect, it } from 'vitest';

import {
  formatBody,
  formatByteSize,
  formatDuration,
  getByteSize,
} from './format';

describe('formatBody', () => {
  it('keeps every number as the server wrote it', () => {
    const { text } = formatBody(
      '{"id":9223372036854775807,"list":[-12345678901234567890,1.10,1E400]}'
    );

    expect(text).toBe(
      [
        '{',
        '  "id": 9223372036854775807,',
        '  "list": [',
        '    -12345678901234567890,',
        '    1.10,',
        '    1E400',
        '  ]',
        '}',
      ].join('\n')
    );
  });

  it('does not format what is inside a string', () => {
    const { text } = formatBody(
      String.raw`{"a{b":"[1, 2]: {x}","quote":"say \"hi\", ok","path":"C:\\","u":"\u00e9"}`
    );

    expect(text).toBe(
      [
        '{',
        '  "a{b": "[1, 2]: {x}",',
        String.raw`  "quote": "say \"hi\", ok",`,
        String.raw`  "path": "C:\\",`,
        String.raw`  "u": "\u00e9"`,
        '}',
      ].join('\n')
    );
  });

  it('keeps empty containers on one line', () => {
    expect(formatBody('{"a":{ },"b":[\n],"c":[{}]}').text).toBe(
      '{\n  "a": {},\n  "b": [],\n  "c": [\n    {}\n  ]\n}'
    );
  });

  it('gives the same text for minified and already indented JSON', () => {
    const value = { a: [1, { b: null }], c: 'x y', d: [[true], []] };
    const indented = JSON.stringify(value, null, 2);

    expect(formatBody(JSON.stringify(value)).text).toBe(indented);
    expect(formatBody(`\r\n${JSON.stringify(value, null, '\t')}\n`).text).toBe(
      indented
    );
  });

  it.each([
    'upstream timed out',
    '<p>{"a":1}</p>',
    '{"a":1',
    '{"a":1}\n{"a":2}',
  ])('leaves text that is not JSON as it is: %j', (body) => {
    expect(formatBody(body)).toEqual({ language: 'plaintext', text: body });
  });
});

describe('sizes and durations', () => {
  it('counts UTF-8 bytes, not characters', () => {
    expect(getByteSize('é€😀')).toBe(9);
  });

  it.each([
    [0, '0 B'],
    [999, '999 B'],
    [1000, '1.0 KB'],
    [999_949, '999.9 KB'],
    [999_950, '1.0 MB'],
  ])('formats %d bytes as %s', (bytes, expected) => {
    expect(formatByteSize(bytes)).toBe(expected);
  });

  it.each([
    [141.6, '142 ms'],
    [999.6, '1.00 s'],
    [2345, '2.35 s'],
  ])('formats %d ms as %s', (durationMs, expected) => {
    expect(formatDuration(durationMs)).toBe(expected);
  });
});
