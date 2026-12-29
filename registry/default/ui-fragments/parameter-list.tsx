import { cn } from '@/lib/utils';
import {
  groupParameters,
  type TApiParameter,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';
import { SchemaFieldGroup } from '@/registry/default/ui-fragments/schema-tree';

type TParameterListProps = {
  parameters: TApiParameter[];
  schemas: TApiSchemas;
  className?: string;
};

function ParameterList({
  parameters,
  schemas,
  className,
}: TParameterListProps) {
  if (parameters.length === 0) {
    return null;
  }

  return (
    <div
      data-slot="parameter-list"
      className={cn('flex w-full min-w-0 flex-col gap-6', className)}
    >
      {groupParameters(parameters).map((group) => (
        <SchemaFieldGroup
          key={group.location}
          title={group.title}
          fields={group.parameters}
          schemas={schemas}
        />
      ))}
    </div>
  );
}

export { ParameterList, type TParameterListProps };
