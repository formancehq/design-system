import { cn } from '@/lib/utils';
import {
  groupParameters,
  type TApiParameter,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';
import { ApiSchemaFieldGroup } from '@/registry/default/ui-fragments/api-schema-tree';

type TApiParameterListProps = {
  parameters: TApiParameter[];
  schemas: TApiSchemas;
  className?: string;
};

function ApiParameterList({
  parameters,
  schemas,
  className,
}: TApiParameterListProps) {
  if (parameters.length === 0) {
    return null;
  }

  return (
    <div
      data-slot="api-parameter-list"
      className={cn('flex w-full min-w-0 flex-col gap-6', className)}
    >
      {groupParameters(parameters).map((group) => (
        <ApiSchemaFieldGroup
          key={group.location}
          title={group.title}
          fields={group.parameters}
          schemas={schemas}
        />
      ))}
    </div>
  );
}

export { ApiParameterList, type TApiParameterListProps };
