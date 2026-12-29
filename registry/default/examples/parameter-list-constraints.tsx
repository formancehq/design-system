import { ParameterList } from '@/components/ui-fragments/parameter-list';
import {
  type TApiOperation,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';
import operations from '@/registry/default/demos/_data/api-operations.json';

const { operation, schemas } = operations.v2ListTransactions as {
  operation: TApiOperation;
  schemas: TApiSchemas;
};

export default function ParameterListConstraints() {
  return (
    <div className="w-full max-w-2xl">
      <ParameterList parameters={operation.parameters} schemas={schemas} />
    </div>
  );
}
