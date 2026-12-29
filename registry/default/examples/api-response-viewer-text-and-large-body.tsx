'use client';

import { useState } from 'react';

import {
  ApiResponseViewer,
  type TApiResult,
} from '@/components/ui-fragments/api-response-viewer';
import { Button } from '@/registry/default/ui/button';

const TEXT_RESULT: TApiResult = {
  status: 502,
  statusText: 'Bad Gateway',
  durationMs: 10_042,
  headers: { 'content-type': 'text/plain' },
  body: 'upstream connect error or disconnect/reset before headers\nreset reason: connection timeout',
};

function createLargeResult(): TApiResult {
  return {
    status: 200,
    statusText: 'OK',
    durationMs: 1284,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      data: Array.from({ length: 10_000 }, (_, index) => ({
        id: index,
        account: `users:${index}:main`,
        balances: { 'USD/2': index * 100 },
      })),
    }),
  };
}

export default function ApiResponseViewerTextAndLargeBody() {
  const [result, setResult] = useState(TEXT_RESULT);

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setResult(TEXT_RESULT)}
        >
          Plain text
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setResult(createLargeResult())}
        >
          Large JSON
        </Button>
      </div>
      <ApiResponseViewer result={result} />
    </div>
  );
}
