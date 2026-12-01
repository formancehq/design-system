import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { Markdown } from './markdown';

function copyDisabledPerBlock(source: string) {
  const html = renderToStaticMarkup(<Markdown>{source}</Markdown>);

  return [
    ...html.matchAll(/<button[^>]*data-slot="code-block-copy-button"[^>]*>/g),
  ].map(([button]) => /\sdisabled=""/.test(button));
}

describe('Markdown code block copy', () => {
  it.each([
    ['a closed fence', '```js\nconst a = 1;\n```', [false]],
    ['an unclosed fence', '```js\nconst a = 1;', [true]],
    [
      'a four-backtick fence that contains ```',
      '````md\n```\ninner\n```\n````',
      [false],
    ],
    [
      'an unclosed four-backtick fence that contains ```',
      '````md\n```\nstill open',
      [true],
    ],
    [
      'a closed block above a streaming block',
      '```js\na\n```\n\ntext\n\n```sh\nstreaming',
      [false, true],
    ],
    ['a tilde fence', '~~~py\nx = 1\n~~~', [false]],
    ['a fence in a blockquote', '> ```js\n> a\n> ```', [false]],
    ['an unclosed fence in a blockquote', '> ```js\n> streaming', [true]],
    ['a fence in a list item', '- item\n\n  ```js\n  a\n  ```', [false]],
    [
      'indented code whose first line holds a fence literal',
      "text\n\n    const marker = '```';\n    x",
      [false],
    ],
    ['indented code that starts with ```', 'text\n\n    ```\n    x', [false]],
    ['CRLF line endings', '```js\r\na\r\n```', [false]],
  ])('%s', (_, source, expected) => {
    expect(copyDisabledPerBlock(source)).toEqual(expected);
  });
});
