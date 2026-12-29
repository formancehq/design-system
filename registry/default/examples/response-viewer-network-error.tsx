'use client';

import { ResponseViewer } from '@/components/ui-fragments/response-viewer';

export default function ResponseViewerNetworkError() {
  return (
    <ResponseViewer
      result={{
        error: 'Failed to fetch: could not connect to http://localhost:8080',
      }}
    />
  );
}
