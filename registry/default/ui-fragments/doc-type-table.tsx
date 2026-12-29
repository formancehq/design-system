import { type ComponentProps, type ReactNode } from 'react';

import { getLinkProps } from '@/registry/default/lib/link-props';
import { Badge } from '@/registry/default/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

export type TDocTypeProperty = {
  type: string;
  /** The page that documents the type. */
  typeHref?: string;
  /** A short note below the type, for example its format. */
  typeDescription?: string;
  defaultValue?: string;
  description?: ReactNode;
  required?: boolean;
  deprecated?: boolean;
};

export type TDocTypeTableProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The properties by name, in the order of the rows. */
  properties: Record<string, TDocTypeProperty>;
};

function PropertyRow({
  name,
  type,
  typeHref,
  typeDescription,
  defaultValue,
  description,
  required,
  deprecated,
}: TDocTypeProperty & { name: string }) {
  const NameTag = deprecated ? 's' : 'span';

  return (
    <TableRow>
      <TableCell className="align-top">
        <div className="flex items-center gap-2">
          <NameTag className="font-mono font-medium text-foreground">
            {name}
          </NameTag>
          {required && (
            <span className="text-xs text-destructive-foreground">
              required
            </span>
          )}
          {deprecated && (
            <Badge variant="warning" size="sm" casing="normal">
              deprecated
            </Badge>
          )}
        </div>
      </TableCell>
      <TableCell className="min-w-28 align-top whitespace-normal text-muted-foreground">
        <span className="text-sm">
          {typeHref ? (
            <a
              {...getLinkProps(typeHref)}
              className="text-foreground underline underline-offset-4 hover:no-underline"
            >
              {type}
            </a>
          ) : (
            type
          )}
        </span>
        {typeDescription && <div className="text-xs">{typeDescription}</div>}
      </TableCell>
      <TableCell className="align-top font-mono text-xs text-muted-foreground">
        {defaultValue ?? '-'}
      </TableCell>
      <TableCell className="min-w-48 align-top whitespace-normal text-muted-foreground">
        {description}
      </TableCell>
    </TableRow>
  );
}

export function DocTypeTable({ properties, ...props }: TDocTypeTableProps) {
  return (
    <div data-slot="doc-type-table" {...props}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Property</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Default</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Object.entries(properties).map(([name, property]) => (
            <PropertyRow key={name} name={name} {...property} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
