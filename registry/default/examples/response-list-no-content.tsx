import { ResponseList } from '@/components/ui-fragments/response-list';
import {
  type TApiOperation,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';
import operations from '@/registry/default/demos/_data/api-operations.json';

const { operation, schemas } = operations.v2InsertSchema as {
  operation: TApiOperation;
  schemas: TApiSchemas;
};

export default function ResponseListNoContent() {
  return (
    <div className="w-full max-w-2xl">
      <ResponseList responses={operation.responses} schemas={schemas} />
    </div>
  );
}
