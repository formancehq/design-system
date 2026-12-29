'use client';

import { cn } from '@/lib/utils';
import { isJsonMediaType } from '@/registry/default/lib/json-text';
import {
  buildExample,
  type TApiContent,
  type TApiExample,
  type TApiResponse,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';
import {
  ApiSchemaFieldGroup,
  ApiSchemaTree,
} from '@/registry/default/ui-fragments/api-schema-tree';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';
import { Endpoint } from '@/registry/default/ui/endpoint';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/registry/default/ui/tabs';

const STATUS_ORDER = '21345';

function getStatusRank({ status }: TApiResponse): number {
  const rank = STATUS_ORDER.indexOf(status.charAt(0));

  return rank === -1 ? STATUS_ORDER.length : rank;
}

function sortResponses(responses: TApiResponse[]): TApiResponse[] {
  return [...responses].sort(
    (a, b) =>
      getStatusRank(a) - getStatusRank(b) || a.status.localeCompare(b.status)
  );
}

function getExamples(
  { schema, examples }: TApiContent,
  schemas: TApiSchemas
): TApiExample[] {
  if (examples.length > 0 || !schema) {
    return examples;
  }

  return [
    { name: 'Example', value: buildExample(schema, schemas, 'response') },
  ];
}

function ResponseExample({
  example,
  mediaType,
  hasTitle,
}: {
  example: TApiExample;
  mediaType: string;
  hasTitle: boolean;
}) {
  const isText =
    typeof example.value === 'string' && !isJsonMediaType(mediaType);

  return (
    <CodeSnippet
      code={
        isText ? String(example.value) : JSON.stringify(example.value, null, 2)
      }
      language={isText ? 'plaintext' : 'json'}
      showHeader={hasTitle}
      title={hasTitle ? example.name : undefined}
    />
  );
}

function ResponseContent({
  content,
  schemas,
  hasTitle,
}: {
  content: TApiContent;
  schemas: TApiSchemas;
  hasTitle: boolean;
}) {
  const { mediaType, schema } = content;
  const examples = getExamples(content, schemas);

  return (
    <div className="flex min-w-0 flex-col gap-2">
      {hasTitle && <span className="font-mono text-xs">{mediaType}</span>}
      {examples.length === 0 ? (
        <p className="text-muted-foreground">No schema documented.</p>
      ) : (
        <Tabs
          defaultValue={schema ? 'schema' : 'example'}
          className="min-w-0 gap-3"
        >
          <TabsList aria-label={`${mediaType} body`}>
            {schema && <TabsTrigger value="schema">Schema</TabsTrigger>}
            <TabsTrigger value="example">Example</TabsTrigger>
          </TabsList>
          {schema && (
            <TabsContent value="schema" className="min-w-0">
              <ApiSchemaTree
                schema={schema}
                schemas={schemas}
                direction="response"
              />
            </TabsContent>
          )}
          <TabsContent value="example" className="flex min-w-0 flex-col gap-3">
            {examples.map((example) => (
              <ResponseExample
                key={example.name}
                example={example}
                mediaType={mediaType}
                hasTitle={examples.length > 1}
              />
            ))}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}

function ResponseHeading({
  response: { status, description, contents },
}: {
  response: TApiResponse;
}) {
  const mediaTypes = contents.map((content) => content.mediaType).join(', ');

  return (
    <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-1 text-sm font-normal [font-variation-settings:normal]">
      <Endpoint statusCode={status} />
      {description && (
        <span className="min-w-0 wrap-anywhere">{description}</span>
      )}
      <span className="font-mono text-xs wrap-anywhere text-muted-foreground sm:ml-auto">
        {mediaTypes || 'No content'}
      </span>
    </span>
  );
}

function ResponseItem({
  response,
  schemas,
}: {
  response: TApiResponse;
  schemas: TApiSchemas;
}) {
  const { status, headers, contents } = response;

  if (headers.length === 0 && contents.length === 0) {
    return (
      <AccordionItem value={status} className="flex py-3 pr-11 pl-3">
        <ResponseHeading response={response} />
      </AccordionItem>
    );
  }

  return (
    <AccordionItem value={status}>
      <AccordionTrigger className="cursor-pointer px-3 py-3 hover:bg-muted/40 hover:no-underline">
        <ResponseHeading response={response} />
      </AccordionTrigger>
      <AccordionContent className="flex min-w-0 flex-col gap-5 px-3 pt-1">
        {headers.length > 0 && (
          <ApiSchemaFieldGroup
            title="Headers"
            fields={headers}
            schemas={schemas}
            direction="response"
          />
        )}
        {contents.map((content) => (
          <ResponseContent
            key={content.mediaType}
            content={content}
            schemas={schemas}
            hasTitle={contents.length > 1}
          />
        ))}
      </AccordionContent>
    </AccordionItem>
  );
}

type TApiResponseListProps = {
  responses: TApiResponse[];
  schemas: TApiSchemas;
  className?: string;
};

function ApiResponseList({
  responses,
  schemas,
  className,
}: TApiResponseListProps) {
  const sorted = sortResponses(responses);

  if (sorted.length === 0) {
    return null;
  }

  return (
    <Accordion
      multiple
      defaultValue={[sorted[0]!.status]}
      data-slot="api-response-list"
      className={cn('min-w-0 rounded-md border bg-background', className)}
    >
      {sorted.map((response) => (
        <ResponseItem
          key={response.status}
          response={response}
          schemas={schemas}
        />
      ))}
    </Accordion>
  );
}

export { ApiResponseList, type TApiResponseListProps };
