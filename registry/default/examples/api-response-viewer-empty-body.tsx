'use client';

import { ApiResponseViewer } from '@/components/ui-fragments/api-response-viewer';

export default function ApiResponseViewerEmptyBody() {
  return (
    <ApiResponseViewer
      result={{
        status: 204,
        statusText: 'No Content',
        durationMs: 21,
        headers: { date: 'Thu, 12 Mar 2026 09:41:07 GMT' },
        body: '',
      }}
    />
  );
}
