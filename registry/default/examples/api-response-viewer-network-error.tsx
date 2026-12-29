'use client';

import { ApiResponseViewer } from '@/components/ui-fragments/api-response-viewer';

export default function ApiResponseViewerNetworkError() {
  return (
    <ApiResponseViewer
      result={{
        error: 'Failed to fetch: could not connect to http://localhost:8080',
      }}
    />
  );
}
