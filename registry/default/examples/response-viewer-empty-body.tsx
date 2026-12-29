'use client';

import { ResponseViewer } from '@/components/ui-fragments/response-viewer';

export default function ResponseViewerEmptyBody() {
  return (
    <ResponseViewer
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
