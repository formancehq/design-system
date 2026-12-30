import { execFileSync } from 'node:child_process';

import { describe, expect, it } from 'vitest';

import {
  generateCurl,
  generateHttpie,
  generateSdk,
  resolveOperation,
  type TResolvedOperation,
} from './generators';

const listAccounts = resolveOperation(
  {
    method: 'GET',
    path: '/api/ledger/v2/{ledger}/accounts',
    pathParams: ['ledger'],
    sdk: { module: 'ledgerV2', method: 'listAccounts' },
  },
  {
    params: { ledger: 'main' },
    query: [
      ['pageSize', 15],
      ['filter', { $match: { address: 'users:' } }],
    ],
    headers: { Authorization: 'Bearer $AUTH_TOKEN' },
  }
);

const longFilter: TResolvedOperation = {
  method: 'GET',
  baseUrl: '$FORMANCE_API_URL',
  path: '/api/ledger/v2/main/accounts',
  query: [
    [
      'filter',
      {
        $and: [
          { $match: { address: 'users:' } },
          { $gte: { 'balance[USD/2]': 100 } },
        ],
      },
    ],
  ],
  headers: {},
};

const createTransaction = resolveOperation(
  {
    method: 'POST',
    path: '/api/ledger/v2/{ledger}/transactions',
    pathParams: ['ledger'],
    sdk: { module: 'ledgerV2', method: 'createTransaction' },
  },
  {
    params: { ledger: 'main' },
    body: { metadata: { note: "Alice's payment" } },
  }
);

const shellWords = (command: string): string[] =>
  JSON.parse(
    execFileSync(
      'sh',
      [
        '-c',
        `capture() { node -e 'console.log(JSON.stringify(process.argv.slice(1)))' -- "$@"; }; curl() { capture "$@"; }; http() { capture "$@"; }; ${command}`,
      ],
      { env: { ...process.env, FORMANCE_API_URL: '$FORMANCE_API_URL' } }
    ).toString()
  );

describe('generateCurl', () => {
  it('sends a GET with -G and one --data-urlencode per query parameter, in order', () => {
    expect(generateCurl(listAccounts)).toBe(
      [
        `curl -G "$FORMANCE_API_URL/api/ledger/v2/main/accounts" \\`,
        `  --data-urlencode 'pageSize=15' \\`,
        `  --data-urlencode 'filter={"$match":{"address":"users:"}}' \\`,
        `  -H "Authorization: Bearer $AUTH_TOKEN"`,
      ].join('\n')
    );
  });

  it('indents a JSON value that does not fit in 80 characters', () => {
    expect(generateCurl(longFilter)).toBe(
      [
        `curl -G "$FORMANCE_API_URL/api/ledger/v2/main/accounts" \\`,
        `  --data-urlencode 'filter={`,
        `    "$and": [`,
        `      {`,
        `        "$match": {`,
        `          "address": "users:"`,
        `        }`,
        `      },`,
        `      {`,
        `        "$gte": {`,
        `          "balance[USD/2]": 100`,
        `        }`,
        `      }`,
        `    ]`,
        `  }'`,
      ].join('\n')
    );
  });

  it('sends a body with --data-raw and the JSON content type', () => {
    expect(generateCurl(createTransaction)).toBe(
      [
        `curl -X POST "$FORMANCE_API_URL/api/ledger/v2/main/transactions" \\`,
        `  -H "Content-Type: application/json" \\`,
        `  --data-raw '{"metadata":{"note":"Alice'\\''s payment"}}'`,
      ].join('\n')
    );
  });

  it('escapes a single quote so the shell reads the original value back', () => {
    const command = generateCurl({
      ...listAccounts,
      query: [['filter', { $match: { name: "O'Brien" } }]],
      headers: {},
    });

    execFileSync('sh', ['-n', '-c', command]);
    expect(shellWords(command)).toEqual([
      '-G',
      '$FORMANCE_API_URL/api/ledger/v2/main/accounts',
      '--data-urlencode',
      `filter={"$match":{"name":"O'Brien"}}`,
    ]);
  });

  it('references a body file and appends raw args', () => {
    expect(
      generateCurl({
        ...createTransaction,
        bodyFile: "Alice's tx.json",
        rawArgs: '--fail-with-body',
      })
    ).toBe(
      [
        `curl -X POST "$FORMANCE_API_URL/api/ledger/v2/main/transactions" \\`,
        `  -H "Content-Type: application/json" \\`,
        `  -d @'Alice'\\''s tx.json' \\`,
        `  --fail-with-body`,
      ].join('\n')
    );
  });
});

describe('generateHttpie', () => {
  it('sends query parameters as name==value, in order', () => {
    expect(generateHttpie(listAccounts)).toBe(
      [
        `http "$FORMANCE_API_URL/api/ledger/v2/main/accounts" \\`,
        `  'pageSize==15' \\`,
        `  'filter=={"$match":{"address":"users:"}}' \\`,
        `  "Authorization:Bearer $AUTH_TOKEN"`,
      ].join('\n')
    );
  });

  it('indents a long JSON query value', () => {
    expect(generateHttpie(longFilter)).toContain(
      `  'filter=={\n    "$and": [\n`
    );
  });

  it('sends body fields as request items and escapes single quotes', () => {
    const command = generateHttpie({
      ...createTransaction,
      body: {
        reference: "Alice's tx",
        amount: 100,
        metadata: { note: "Alice's payment" },
      },
    });

    expect(command).toBe(
      [
        `http POST "$FORMANCE_API_URL/api/ledger/v2/main/transactions" \\`,
        `  'reference=Alice'\\''s tx' \\`,
        `  'amount:=100' \\`,
        `  'metadata:={"note":"Alice'\\''s payment"}'`,
      ].join('\n')
    );
    execFileSync('sh', ['-n', '-c', command]);
    expect(shellWords(command).slice(-3)).toEqual([
      "reference=Alice's tx",
      'amount:=100',
      `metadata:={"note":"Alice's payment"}`,
    ]);
  });

  it('sends a body that is not an object with --raw', () => {
    expect(
      generateHttpie({ ...createTransaction, body: [{ id: 1 }] })
    ).toContain(`  --raw '[{"id":1}]'`);
  });
});

describe('generateSdk', () => {
  it('calls sdk.<module>.<version>.<method> of the public SDK', () => {
    expect(generateSdk(listAccounts)).toBe(
      [
        `import { SDK } from '@formance/formance-sdk';`,
        ``,
        `const sdk = new SDK({ serverURL: process.env.FORMANCE_API_URL });`,
        ``,
        `const result = await sdk.ledger.v2.listAccounts({`,
        `  "ledger": "main",`,
        `  "pageSize": 15,`,
        `  "filter": {`,
        `    "$match": {`,
        `      "address": "users:"`,
        `    }`,
        `  }`,
        `});`,
      ].join('\n')
    );
  });

  it('maps every versioned module to its namespace', () => {
    expect(
      generateSdk({
        ...createTransaction,
        sdk: { module: 'paymentsV3', method: 'listPayments' },
      })
    ).toContain('await sdk.payments.v3.listPayments(');
  });

  it('returns nothing for an operation without an SDK call', () => {
    expect(generateSdk({ ...listAccounts, sdk: undefined })).toBe('');
  });
});

describe('a GET with a body', () => {
  const request: TResolvedOperation = {
    ...listAccounts,
    query: [['pageSize', 15]],
    headers: {},
    body: { $match: { address: 'users:' } },
  };

  it('keeps the query in the URL and the body in the body for curl', () => {
    expect(generateCurl(request)).toBe(
      [
        `curl -X GET "$FORMANCE_API_URL/api/ledger/v2/main/accounts?pageSize=15" \\`,
        `  -H "Content-Type: application/json" \\`,
        `  --data-raw '{"$match":{"address":"users:"}}'`,
      ].join('\n')
    );
  });

  it('adds the query to a path that has one', () => {
    expect(
      generateCurl({ ...request, path: '/accounts?expand=volumes' })
    ).toContain('"$FORMANCE_API_URL/accounts?expand=volumes&pageSize=15"');
  });

  it('sends an empty object with HTTPie', () => {
    expect(generateHttpie({ ...request, body: {} })).toContain(`  --raw '{}'`);
  });

  it('names the verb for HTTPie', () => {
    expect(generateHttpie(request)).toContain(
      'http GET "$FORMANCE_API_URL/api/ledger/v2/main/accounts"'
    );
  });
});

describe('values that need care', () => {
  const request: TResolvedOperation = { ...listAccounts, query: [] };

  it('encodes a path value and keeps the colons of an account', () => {
    const { path } = resolveOperation(
      { method: 'GET', path: '/accounts/{address}', pathParams: ['address'] },
      { params: { address: 'users:a/b $& "c"' } }
    );

    expect(path).toBe('/accounts/users:a%2Fb%20%24%26%20%22c%22');
  });

  it('keeps the special characters of a header value, but reads a variable', () => {
    const headers = {
      'Idempotency-Key': 'a"b`date`$(date)$c\\d',
      Authorization: 'Bearer $FORMANCE_API_URL ${FORMANCE_API_URL}',
    };

    expect(shellWords(generateCurl({ ...request, headers }))).toEqual([
      '-G',
      '$FORMANCE_API_URL/api/ledger/v2/main/accounts',
      '-H',
      `Idempotency-Key: ${headers['Idempotency-Key']}`,
      '-H',
      'Authorization: Bearer $FORMANCE_API_URL $FORMANCE_API_URL',
    ]);
    expect(shellWords(generateHttpie({ ...request, headers }))).toContain(
      `Idempotency-Key:${headers['Idempotency-Key']}`
    );
  });

  it('does not run a command that the base URL holds', () => {
    const baseUrl = 'https://x"$(echo run)"`echo run`\\';
    const operation = { ...request, baseUrl, path: '/v2' };

    expect(shellWords(generateCurl(operation))).toContain(`${baseUrl}/v2`);
    expect(shellWords(generateHttpie(operation))).toContain(`${baseUrl}/v2`);
  });

  it('does not read a file for a value that starts with @', () => {
    const text = { ...createTransaction, body: '@notes.txt' };

    expect(shellWords(generateCurl(text)).slice(-2)).toEqual([
      '--data-raw',
      '@notes.txt',
    ]);
    expect(shellWords(generateHttpie(text)).slice(-2)).toEqual([
      '--raw',
      '@notes.txt',
    ]);
    expect(
      shellWords(
        generateHttpie({
          ...createTransaction,
          query: [['q', '@notes.txt']],
          headers: { 'X-Note': '@notes.txt' },
          body: { note: '@notes.txt' },
        })
      ).slice(-3)
    ).toEqual(['q==\\@notes.txt', 'X-Note:\\@notes.txt', 'note=\\@notes.txt']);
  });

  it('uses --head for a HEAD request without a body only', () => {
    const head = { ...request, method: 'HEAD' };

    expect(generateCurl(head)).toContain('curl --head "');
    expect(generateCurl({ ...head, body: {} })).toContain('curl -X HEAD "');
  });

  it('sends the media type of the body', () => {
    const upload: TResolvedOperation = {
      ...createTransaction,
      headers: {},
      body: 'text',
      contentType: 'application/octet-stream',
    };

    expect(generateCurl(upload)).toContain(
      `  -H "Content-Type: application/octet-stream"`
    );
    expect(generateCurl(upload)).not.toContain('application/json');
    expect(generateHttpie(upload)).toContain(
      `  "Content-Type:application/octet-stream"`
    );
  });
});

describe('a body that is JSON text', () => {
  const request: TResolvedOperation = {
    ...createTransaction,
    body: '{"amount": 9007199254740993}',
  };

  it('keeps the digits of a 64-bit integer', () => {
    expect(generateCurl(request)).toContain(
      `  --data-raw '{"amount": 9007199254740993}'`
    );
    expect(generateHttpie(request)).toContain(
      `  --raw '{"amount": 9007199254740993}'`
    );
  });
});
