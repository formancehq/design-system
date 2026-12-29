export function isJsonMediaType(mediaType: string): boolean {
  const [type = ''] = mediaType.split(';');

  return /[/+]json$/i.test(type.trim());
}

/** Writes the value of a body: text stays as it is, unless the body is JSON. */
export function toBodyText(value: unknown, mediaType: string): string {
  return typeof value === 'string' && !isJsonMediaType(mediaType)
    ? value
    : JSON.stringify(value, null, 2);
}

const JSON_TOKENS = /"(?:\\.|[^"\\])*"|[{}[\],:]|[^\s{}[\],:"]+/g;

/**
 * Indents a valid JSON text. It moves the tokens and never parses them, because
 * `JSON.parse` rounds the integers above 2^53.
 */
export function formatJson(text: string): string {
  let result = '';
  let depth = 0;
  let previous = '';

  for (const [token] of text.matchAll(JSON_TOKENS)) {
    const isClosing = token === '}' || token === ']';
    const isAfterOpening = previous === '{' || previous === '[';

    if (isClosing) {
      depth -= 1;
    }

    if (isClosing !== isAfterOpening || previous === ',') {
      result += `\n${'  '.repeat(depth)}`;
    } else if (previous === ':') {
      result += ' ';
    }

    if (token === '{' || token === '[') {
      depth += 1;
    }

    result += token;
    previous = token;
  }

  return result;
}
