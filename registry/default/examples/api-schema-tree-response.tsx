import { ApiSchemaTree } from '@/components/ui-fragments/api-schema-tree';
import {
  type TApiOperation,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';
import operations from '@/registry/default/demos/_data/api-operations.json';

const { operation, schemas } = operations.v2CreateTransaction as {
  operation: TApiOperation;
  schemas: TApiSchemas;
};
const schema = operation.responses[1]?.contents[0]?.schema;

export default function ApiSchemaTreeResponse() {
  return (
    <div className="w-full max-w-2xl">
      {schema && (
        <ApiSchemaTree schema={schema} schemas={schemas} direction="response" />
      )}
    </div>
  );
}
