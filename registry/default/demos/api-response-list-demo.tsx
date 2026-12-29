import { ApiResponseList } from '@/components/ui-fragments/api-response-list';
import {
  type TApiOperation,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';
import operations from '@/registry/default/demos/_data/api-operations.json';

const { operation, schemas } = operations.v2CreateTransaction as {
  operation: TApiOperation;
  schemas: TApiSchemas;
};

export default function ApiResponseListDemo() {
  return (
    <div className="w-full max-w-2xl">
      <ApiResponseList responses={operation.responses} schemas={schemas} />
    </div>
  );
}
