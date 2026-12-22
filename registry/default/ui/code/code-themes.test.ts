import { describe, expect, it } from 'vitest';

import { getHighlighter, type TCodeLanguage } from './code-themes';

const samples: Record<Exclude<TCodeLanguage, 'plaintext'>, string> = {
  typescript: 'const total: number = 42; // amount',
  tsx: 'export const A = () => <div className="a">{1}</div>;',
  javascript: 'function f(a) { return "x" + 1; }',
  yaml: 'name: ledger\nreplicas: 3',
  json: '{ "asset": "USD/2", "amount": 100 }',
  toml: '[server]\nport = 8080',
  bash: 'export FOO=bar && echo "$FOO"',
  css: '.a { color: red; margin: 0 4px; }',
  html: '<a href="/x">link</a>',
  go: 'func main() { fmt.Println("hi", 1) }',
  python: 'def f(x):\n    return x + 1  # inc',
  sql: 'SELECT SUM(balance) FROM accounts WHERE id > 0;',
  markdown: '# Title\n\nSome `code` and **bold**.',
  numscript:
    'send [USD/2 100] (\n  source = @world\n  destination = @users:001\n)',
};

describe('getHighlighter', () => {
  it.each(Object.entries(samples))('colors %s code', async (lang, code) => {
    const highlighter = await getHighlighter();
    const { tokens } = highlighter.codeToTokens(code, {
      lang,
      theme: 'formance-css-vars',
    });

    expect(new Set(tokens.flat().map((t) => t.color)).size).toBeGreaterThan(1);
  });
});
