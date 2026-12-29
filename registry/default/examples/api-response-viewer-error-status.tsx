'use client';

import { ApiResponseViewer } from '@/components/ui-fragments/api-response-viewer';

export default function ApiResponseViewerErrorStatus() {
  return (
    <ApiResponseViewer
      result={{
        status: 400,
        statusText: 'Bad Request',
        durationMs: 38,
        headers: { 'content-type': 'application/json' },
        body: '{"errorCode":"INSUFFICIENT_FUND","errorMessage":"account users:1234:main has insufficient funds","details":null}',
      }}
    />
  );
}
