'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useId, useState, type ComponentProps, type ReactNode } from 'react';

import { cn } from '@/lib/utils';
import {
  getSchemaLabel,
  resolveSchema,
  type TApiField,
  type TApiSchema,
  type TApiSchemas,
  type TApiDirection,
} from '@/registry/default/lib/openapi';
import { Markdown } from '@/registry/default/ui-fragments/markdown';
import { Badge, type TBadgeProps } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { SectionLabel } from '@/registry/default/ui/section-label';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/registry/default/ui/tabs';

type TSchemaContext = {
  schemas: TApiSchemas;
  direction?: TApiDirection;
};

type TFact = { label: string; value: string };

const MAX_ENUM_VALUES = 8;

/** Quotes a string when its spaces would not be visible. */
function formatValue(value: unknown): string {
  if (typeof value !== 'string') {
    return JSON.stringify(value);
  }

  // A YAML block ends with a line break that is not part of the value.
  const text = value.replace(/\n+$/, '');

  return text === '' || text !== text.trim() ? JSON.stringify(value) : text;
}

function formatRange(min?: number, max?: number): string | undefined {
  if (min === undefined) {
    return max === undefined ? undefined : `≤ ${max}`;
  }

  if (max === undefined) {
    return `≥ ${min}`;
  }

  return min === max ? String(min) : `${min} – ${max}`;
}

function getFacts(schema: TApiSchema): TFact[] {
  const values: [string, string | undefined][] = [
    [
      'Constant',
      schema.const === undefined ? undefined : formatValue(schema.const),
    ],
    [
      'Default',
      schema.default === undefined ? undefined : formatValue(schema.default),
    ],
    [
      'Example',
      schema.example === undefined ? undefined : formatValue(schema.example),
    ],
    ['Pattern', schema.pattern],
    ['Range', formatRange(schema.minimum, schema.maximum)],
    ['Greater than', schema.exclusiveMinimum?.toString()],
    ['Less than', schema.exclusiveMaximum?.toString()],
    ['Multiple of', schema.multipleOf?.toString()],
    ['Length', formatRange(schema.minLength, schema.maxLength)],
    ['Items', formatRange(schema.minItems, schema.maxItems)],
    ['Unique items', schema.uniqueItems ? 'true' : undefined],
  ];

  return values.flatMap(([label, value]) =>
    value === undefined ? [] : [{ label, value }]
  );
}

function hasChildren(schema: TApiSchema, schemas: TApiSchemas): boolean {
  if (schema.properties || schema.additionalProperties || schema.variants) {
    return true;
  }

  if (!schema.items) {
    return false;
  }

  const item = resolveSchema(schema.items, schemas);

  return Boolean(
    item.properties ||
    item.additionalProperties ||
    item.variants ||
    item.items ||
    item.enum ||
    item.description ||
    getFacts(item).length > 0
  );
}

function getVariantLabels(
  variants: TApiSchema[],
  schemas: TApiSchemas
): string[] {
  const labels = variants.map((variant) => getSchemaLabel(variant, schemas));

  return labels.map((label, index) =>
    labels.indexOf(label) === labels.lastIndexOf(label)
      ? label
      : `${label} ${index + 1}`
  );
}

function SchemaMarker(props: TBadgeProps) {
  return <Badge variant="outline" size="sm" casing="normal" {...props} />;
}

function SchemaMarkers({
  schema,
  required,
  direction,
}: {
  schema: TApiSchema;
  required?: boolean;
  direction: TApiDirection;
}) {
  return (
    <>
      {required &&
        (direction === 'response' ? (
          <SchemaMarker>always</SchemaMarker>
        ) : (
          <span className="text-xs text-destructive-foreground">required</span>
        ))}
      {schema.nullable && <SchemaMarker>nullable</SchemaMarker>}
      {schema.readOnly && <SchemaMarker>read-only</SchemaMarker>}
      {schema.writeOnly && <SchemaMarker>write-only</SchemaMarker>}
      {schema.deprecated && (
        <SchemaMarker variant="warning">deprecated</SchemaMarker>
      )}
    </>
  );
}

function SchemaType({ schema, schemas }: TSchemaContext & TSchemaProps) {
  const label = getSchemaLabel(schema, schemas);
  const shape = getSchemaLabel(
    { ...resolveSchema(schema, schemas), name: undefined, ref: undefined },
    schemas
  );

  return (
    <span className="text-xs wrap-anywhere text-muted-foreground">
      {label}
      {shape !== label && shape !== 'object' && ` · ${shape}`}
    </span>
  );
}

function SchemaCode({ className, ...props }: ComponentProps<'code'>) {
  return (
    <code
      className={cn(
        'inline-block max-w-full rounded-xs border bg-muted/40 px-1 font-mono text-xs wrap-anywhere whitespace-pre-wrap text-foreground',
        className
      )}
      {...props}
    />
  );
}

function SchemaEnum({ values }: { values: unknown[] }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hiddenCount = values.length - MAX_ENUM_VALUES;
  const shown = isExpanded ? values : values.slice(0, MAX_ENUM_VALUES);

  return (
    <div className="flex flex-wrap items-baseline gap-1.5 text-xs">
      <span className="text-muted-foreground">Values</span>
      {shown.map((value) => (
        <SchemaCode key={JSON.stringify(value)}>
          {formatValue(value)}
        </SchemaCode>
      ))}
      {hiddenCount > 0 && (
        <Button
          variant="link"
          size="inline"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs"
        >
          {isExpanded ? 'Show less' : `Show ${hiddenCount} more`}
        </Button>
      )}
    </div>
  );
}

function SchemaFacts({ facts }: { facts: TFact[] }) {
  return (
    <dl className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
      {facts.map(({ label, value }) => (
        <div key={label} className="flex min-w-0 items-start gap-1.5">
          <dt className="py-0.5 text-muted-foreground">{label}</dt>
          <dd className="min-w-0">
            <SchemaCode>{value}</SchemaCode>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ApiSchemaDescription({ children }: { children: string }) {
  return (
    <Markdown className="[--typeset-flow:0.5em]! [--typeset-leading:1.5]! [--typeset-size:var(--text-sm)]!">
      {children}
    </Markdown>
  );
}

function SchemaSummary({ schema }: { schema: TApiSchema }) {
  const facts = getFacts(schema);

  return (
    <>
      {schema.description && (
        <ApiSchemaDescription>{schema.description}</ApiSchemaDescription>
      )}
      {schema.enum && <SchemaEnum values={schema.enum} />}
      {facts.length > 0 && <SchemaFacts facts={facts} />}
    </>
  );
}

type TSchemaProps = { schema: TApiSchema };

type TSchemaNodeProps = TSchemaContext &
  TSchemaProps & {
    parents: string[];
  };

function SchemaVariants({
  variants,
  schemas,
  ...context
}: Omit<TSchemaNodeProps, 'schema'> & { variants: TApiSchema[] }) {
  const labelId = useId();
  const labels = getVariantLabels(variants, schemas);

  return (
    <Tabs defaultValue="0" className="min-w-0 gap-3">
      <div className="flex flex-col gap-1.5">
        <span id={labelId} className="text-xs text-muted-foreground">
          One of {variants.length} variants
        </span>
        <TabsList
          aria-labelledby={labelId}
          className="w-full flex-wrap justify-start gap-1.5 bg-transparent p-0 group-data-[orientation=horizontal]/tabs:h-auto"
        >
          {labels.map((label, index) => (
            <TabsTrigger
              key={label}
              value={String(index)}
              className="h-auto max-w-full flex-none rounded-xs border-border text-xs wrap-anywhere whitespace-normal data-active:border-foreground dark:data-active:border-foreground"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {variants.map((variant, index) => (
        <TabsContent
          key={labels[index]}
          value={String(index)}
          className="flex min-w-0 flex-col gap-2"
        >
          <SchemaNode schema={variant} schemas={schemas} {...context} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

function SchemaChildren({
  schema,
  schemas,
  direction,
  parents,
}: TSchemaNodeProps) {
  const { properties, additionalProperties, items, variants } = schema;
  const context = { schemas, direction };

  return (
    <>
      {(properties || additionalProperties) && (
        <SchemaFieldList>
          {properties?.map((field) => (
            <SchemaField key={field.name} {...field} {...context} />
          ))}
          {additionalProperties && (
            <SchemaField
              name={
                <span className="font-normal text-muted-foreground italic">
                  {properties ? '{any other key}' : '{any key}'}
                </span>
              }
              schema={additionalProperties}
              {...context}
            />
          )}
        </SchemaFieldList>
      )}
      {items && <SchemaNode schema={items} parents={parents} {...context} />}
      {variants && (
        <SchemaVariants variants={variants} parents={parents} {...context} />
      )}
    </>
  );
}

function SchemaNode({ schema, schemas, direction, parents }: TSchemaNodeProps) {
  const { ref } = schema;

  if (ref !== undefined && parents.includes(ref)) {
    return (
      <SchemaFieldList>
        <SchemaField
          name={
            <span className="font-normal text-muted-foreground italic">
              value
            </span>
          }
          schema={schema}
          schemas={schemas}
          direction={direction}
        />
      </SchemaFieldList>
    );
  }

  const resolved = resolveSchema(schema, schemas);

  return (
    <>
      <SchemaSummary schema={resolved} />
      <SchemaChildren
        schema={resolved}
        schemas={schemas}
        direction={direction}
        parents={ref === undefined ? parents : [...parents, ref]}
      />
    </>
  );
}

function SchemaFieldList({ className, ...props }: ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="schema-field-list"
      className={cn('min-w-0 divide-y', className)}
      {...props}
    />
  );
}

type TSchemaFieldProps = TSchemaContext &
  TSchemaProps & {
    name: ReactNode;
    required?: boolean;
    className?: string;
  };

function SchemaField({
  name,
  schema,
  schemas,
  required,
  direction = 'request',
  className,
}: TSchemaFieldProps) {
  const resolved = resolveSchema(schema, schemas);
  const isExpandable = hasChildren(resolved, schemas);
  const NameTag = resolved.deprecated ? 's' : 'span';

  const heading = (
    <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <NameTag className="font-mono text-sm font-medium wrap-anywhere text-foreground">
        {name}
      </NameTag>
      <SchemaType schema={schema} schemas={schemas} />
      <SchemaMarkers
        schema={resolved}
        required={required}
        direction={direction}
      />
    </span>
  );

  if (!isExpandable) {
    return (
      <li
        data-slot="schema-field"
        className={cn('flex min-w-0 flex-col gap-1.5 py-2.5', className)}
      >
        {heading}
        <SchemaSummary schema={resolved} />
      </li>
    );
  }

  const { example, ...summary } = resolved;

  return (
    <Collapsible
      render={<li />}
      data-slot="schema-field"
      className={cn('flex min-w-0 flex-col gap-1.5 py-2.5', className)}
    >
      <CollapsibleTrigger className="group/schema-field flex w-full cursor-pointer items-start justify-between gap-3 rounded-xs text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
        {heading}
        <ChevronDownIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover/schema-field:text-foreground group-data-panel-open/schema-field:rotate-180" />
      </CollapsibleTrigger>
      <SchemaSummary schema={summary} />
      <CollapsibleContent className="flex min-w-0 flex-col gap-2 border-l pl-3 sm:pl-4">
        <SchemaSummary schema={{ example }} />
        <SchemaChildren
          schema={resolved}
          schemas={schemas}
          direction={direction}
          parents={schema.ref === undefined ? [] : [schema.ref]}
        />
      </CollapsibleContent>
    </Collapsible>
  );
}

type TApiSchemaFieldGroupProps = TSchemaContext & {
  title: string;
  fields: TApiField[];
};

function ApiSchemaFieldGroup({
  title,
  fields,
  ...context
}: TApiSchemaFieldGroupProps) {
  const titleId = useId();

  return (
    <section aria-labelledby={titleId} className="min-w-0">
      <SectionLabel id={titleId} render={<h4 />} className="border-b pb-2">
        {title}
      </SectionLabel>
      <SchemaFieldList>
        {fields.map(({ name, required, schema }) => (
          <SchemaField
            key={name}
            name={name}
            required={required}
            schema={schema}
            {...context}
          />
        ))}
      </SchemaFieldList>
    </section>
  );
}

type TApiSchemaTreeProps = TSchemaContext &
  TSchemaProps & { className?: string };

function ApiSchemaTree({
  schema,
  schemas,
  direction = 'request',
  className,
}: TApiSchemaTreeProps) {
  const resolved = resolveSchema(schema, schemas);
  const hasType = schema.name !== undefined || !resolved.variants;

  return (
    <div
      data-slot="api-schema-tree"
      className={cn('flex w-full min-w-0 flex-col gap-2', className)}
    >
      <div className="flex flex-wrap items-baseline gap-x-2 empty:hidden">
        {hasType && <SchemaType schema={schema} schemas={schemas} />}
        <SchemaMarkers schema={resolved} direction={direction} />
      </div>
      <SchemaNode
        schema={schema}
        schemas={schemas}
        direction={direction}
        parents={[]}
      />
    </div>
  );
}

export {
  ApiSchemaDescription,
  ApiSchemaFieldGroup,
  ApiSchemaTree,
  type TApiSchemaFieldGroupProps,
  type TApiSchemaTreeProps,
};
