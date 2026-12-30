export type TStackOperation = {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';
  path: string;
  pathParams: string[];
  sdk?: { module: string; method: string };
  summary?: string;
  tags?: string[];
};

export type TStackOperationsIndex = {
  _meta?: { specVersion?: string; specFile?: string };
  operations: Record<string, TStackOperation>;
};

export type TResolvedOperation = {
  method: string;
  baseUrl: string;
  path: string;
  query: [string, unknown][];
  headers: Record<string, string>;
  body?: unknown;
  bodyFile?: string;
  /** The media type of the body. It is JSON by default. */
  contentType?: string;
  rawArgs?: string;
  pathParams?: Record<string, string>;
  sdk?: { module: string; method: string };
};

export type TResolveOperationInput = {
  params?: Record<string, string>;
  query?: [string, unknown][];
  body?: unknown;
  bodyFile?: string;
  contentType?: string;
  rawArgs?: string;
  baseUrl?: string;
  headers?: Record<string, string>;
};

const MAX_COMPACT_LENGTH = 80;
const JSON_CONTENT_TYPE = 'application/json';

export function resolvePathParams(
  path: string,
  params?: Record<string, string>
): string {
  if (!params) return path;
  let resolved = path;
  for (const [k, v] of Object.entries(params))
    resolved = resolved.replace(`{${k}}`, () =>
      // `:` is valid in a path and separates the parts of an account.
      encodeURIComponent(v).replaceAll('%3A', ':')
    );

  return resolved;
}

export function resolveOperation(
  operation: TStackOperation,
  {
    params,
    query = [],
    body,
    bodyFile,
    contentType,
    rawArgs,
    baseUrl = '$FORMANCE_API_URL',
    headers = {},
  }: TResolveOperationInput = {}
): TResolvedOperation {
  return {
    method: operation.method,
    baseUrl,
    path: resolvePathParams(operation.path, params),
    query,
    headers,
    body,
    bodyFile,
    contentType,
    rawArgs,
    pathParams: params,
    sdk: operation.sdk,
  };
}

function shellSingleQuote(value: string): string {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}

/** Escapes what the shell reads in double quotes, except `$NAME` and `${NAME}`. */
function shellDoubleQuote(value: string): string {
  return `"${value.replace(/[\\"`]|\$(?![A-Z]|\{[A-Z][A-Z0-9_]*\})/g, '\\$&')}"`;
}

function formatValue(label: string, value: unknown): string {
  if (typeof value !== 'object' || value === null) return `${label}${value}`;
  const compact = `${label}${JSON.stringify(value)}`;
  if (compact.length <= MAX_COMPACT_LENGTH) return compact;

  return `${label}${JSON.stringify(value, null, 2).replace(/\n/g, '\n  ')}`;
}

/** HTTPie reads a file when a value starts with `@`. */
function escapeHttpieFile(value: unknown): unknown {
  return typeof value === 'string' ? value.replace(/^@/, '\\@') : value;
}

function hasBody(op: TResolvedOperation): boolean {
  return op.body !== undefined || op.bodyFile !== undefined;
}

export function generateCurl(op: TResolvedOperation): string {
  // `-G` moves the data of `-d` to the URL, so a GET with a body cannot use it.
  const usesDataUrlencode = op.method === 'GET' && !hasBody(op);
  const queryString = op.query
    .map(
      ([k, v]) =>
        `${encodeURIComponent(k)}=${encodeURIComponent(typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v))}`
    )
    .join('&');
  const url =
    usesDataUrlencode || !queryString
      ? `${op.baseUrl}${op.path}`
      : `${op.baseUrl}${op.path}${op.path.includes('?') ? '&' : '?'}${queryString}`;
  // With `-X HEAD`, curl waits for a body that never comes. It refuses `--head`
  // with a body.
  const verb =
    op.method === 'HEAD' && !hasBody(op) ? '--head' : `-X ${op.method}`;
  const contentTypeHeader = `  -H ${shellDoubleQuote(`Content-Type: ${op.contentType ?? JSON_CONTENT_TYPE}`)}`;
  const parts = [
    `curl ${usesDataUrlencode ? '-G' : verb} ${shellDoubleQuote(url)}`,
  ];
  if (usesDataUrlencode)
    for (const [k, v] of op.query)
      parts.push(
        `  --data-urlencode ${shellSingleQuote(formatValue(`${k}=`, v))}`
      );
  for (const [k, v] of Object.entries(op.headers))
    parts.push(`  -H ${shellDoubleQuote(`${k}: ${v}`)}`);
  if (op.bodyFile) {
    parts.push(contentTypeHeader);
    parts.push(`  -d @${shellSingleQuote(op.bodyFile)}`);
  } else if (op.body !== undefined) {
    parts.push(contentTypeHeader);
    // `-d` reads a file when the body starts with `@`.
    parts.push(`  --data-raw ${shellSingleQuote(formatValue('', op.body))}`);
  }
  if (op.rawArgs) parts.push(`  ${op.rawArgs}`);

  return parts.join(' \\\n');
}

export function generateHttpie(op: TResolvedOperation): string {
  // HTTPie sends a request with a body as a POST when it has no verb.
  const verb = op.method === 'GET' && !hasBody(op) ? '' : `${op.method} `;
  const parts = [`http ${verb}${shellDoubleQuote(`${op.baseUrl}${op.path}`)}`];
  for (const [k, v] of op.query)
    parts.push(
      `  ${shellSingleQuote(formatValue(`${k}==`, escapeHttpieFile(v)))}`
    );
  for (const [k, v] of Object.entries(op.headers))
    parts.push(`  ${shellDoubleQuote(`${k}:${escapeHttpieFile(v)}`)}`);
  if (hasBody(op) && op.contentType && op.contentType !== JSON_CONTENT_TYPE)
    parts.push(`  ${shellDoubleQuote(`Content-Type:${op.contentType}`)}`);
  if (op.bodyFile) parts.push(`  < ${shellSingleQuote(op.bodyFile)}`);
  else if (
    typeof op.body === 'object' &&
    op.body !== null &&
    !Array.isArray(op.body) &&
    Object.keys(op.body).length > 0
  )
    for (const [k, v] of Object.entries(op.body))
      parts.push(
        `  ${shellSingleQuote(typeof v === 'string' ? `${k}=${escapeHttpieFile(v)}` : formatValue(`${k}:=`, v))}`
      );
  else if (op.body !== undefined)
    parts.push(`  --raw ${shellSingleQuote(formatValue('', op.body))}`);
  if (op.rawArgs) parts.push(`  ${op.rawArgs}`);

  return parts.join(' \\\n');
}

export function generateSdk(op: TResolvedOperation): string {
  if (!op.sdk) return '';

  const args: Record<string, unknown> = {
    ...op.pathParams,
    ...Object.fromEntries(op.query),
    ...(op.body && typeof op.body === 'object' && !Array.isArray(op.body)
      ? op.body
      : {}),
  };
  const argsBlock = Object.keys(args).length
    ? JSON.stringify(args, null, 2)
    : '{}';
  const namespace = op.sdk.module.replace(/V(\d+)$/, '.v$1');
  const call = [namespace, op.sdk.method].filter(Boolean).join('.');

  return [
    `import { SDK } from '@formance/formance-sdk';`,
    ``,
    `const sdk = new SDK({ serverURL: ${op.baseUrl.startsWith('$') ? `process.env.${op.baseUrl.slice(1)}` : JSON.stringify(op.baseUrl)} });`,
    ``,
    `const result = await sdk.${call}(${argsBlock});`,
  ].join('\n');
}
