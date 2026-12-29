'use client';

import { useState } from 'react';

import {
  ApiResponseViewer,
  type TApiResult,
} from '@/components/ui-fragments/api-response-viewer';
import { Button } from '@/registry/default/ui/button';

const DELAY_MS = 1500;

export default function ApiResponseViewerPending() {
  const [result, setResult] = useState<TApiResult>();
  const [isPending, setIsPending] = useState(false);

  const handleSend = () => {
    setIsPending(true);
    setTimeout(() => {
      setResult({
        status: 201,
        statusText: 'Created',
        durationMs: DELAY_MS,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          data: { id: 42, createdAt: new Date().toISOString() },
        }),
      });
      setIsPending(false);
    }, DELAY_MS);
  };

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <div className="flex gap-2">
        <Button size="sm" onClick={handleSend} disabled={isPending}>
          Send
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setResult(undefined)}
          disabled={isPending}
        >
          Clear
        </Button>
      </div>
      <ApiResponseViewer result={result} isPending={isPending} />
    </div>
  );
}
