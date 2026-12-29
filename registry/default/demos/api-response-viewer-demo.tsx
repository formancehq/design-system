'use client';

import { ApiResponseViewer } from '@/components/ui-fragments/api-response-viewer';

const BODY =
  '{"data":{"id":9223372036854775807,"timestamp":"2026-03-12T09:41:07.482Z","postings":[{"source":"world","destination":"users:1234:main","amount":120000000000000000001,"asset":"USD/2"}],"metadata":{"note":"Top-up {card} \\"visa\\""},"reference":null,"reverted":false}}';

export default function ApiResponseViewerDemo() {
  return (
    <ApiResponseViewer
      result={{
        status: 200,
        statusText: 'OK',
        durationMs: 142,
        headers: {
          'content-type': 'application/json',
          date: 'Thu, 12 Mar 2026 09:41:07 GMT',
          'idempotency-hit': 'false',
          traceparent:
            '00-4bf92f3577b34da6a3ce929d0e0e47364bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01',
          vary: 'Origin',
        },
        body: BODY,
      }}
    />
  );
}
