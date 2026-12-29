'use client';

import { Endpoint } from '@/registry/default/ui/endpoint';

const METHODS = ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'] as const;

export default function EndpointMethodColors() {
  return (
    <div className="flex flex-col items-start gap-2">
      {METHODS.map((method) => (
        <Endpoint key={method} method={method} />
      ))}
      <Endpoint method="DELETE" path="/api/ledger/v2/{ledger}/metadata/{key}" />
      <Endpoint method="DELETE" statusCode={204} />
    </div>
  );
}
