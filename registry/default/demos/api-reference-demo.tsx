'use client';

import { useState } from 'react';

import {
  ApiSnippet,
  ApiSnippetTab,
} from '@/components/ui-fragments/api-snippet';
import {
  generateCurl,
  generateHttpie,
  resolvePathParams,
  type TResolvedOperation,
} from '@/components/ui-fragments/_api-snippet/generators';
import { Markdown } from '@/components/ui-fragments/markdown';
import { ParameterList } from '@/components/ui-fragments/parameter-list';
import {
  getInitialRequestFormValue,
  type TRequestFormValue,
} from '@/components/ui-fragments/_request-form/value';
import { RequestForm } from '@/components/ui-fragments/request-form';
import { ResponseList } from '@/components/ui-fragments/response-list';
import {
  ResponseViewer,
  type TApiResult,
} from '@/components/ui-fragments/response-viewer';
import { SchemaTree } from '@/components/ui-fragments/schema-tree';
import operationsData from '@/registry/default/demos/_data/api-operations.json';
import {
  buildExample,
  type TApiOperation,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';
import { Badge } from '@/registry/default/ui/badge';
import { Endpoint } from '@/registry/default/ui/endpoint';
import { SectionLabel } from '@/registry/default/ui/section-label';

type TOperationEntry = { operation: TApiOperation; schemas: TApiSchemas };

const ENTRIES = operationsData as Record<string, TOperationEntry>;
const BASE_URL = '$FORMANCE_API_URL';

function parseBody(body: string): unknown {
  try {
    return JSON.parse(body);
  } catch {
    // The snippet shows the text as it is while the person types.
    return body;
  }
}

function toRequest(
  { operation }: TOperationEntry,
  { parameters, body }: TRequestFormValue
): TResolvedOperation {
  const valuesIn = (location: string) =>
    operation.parameters
      .filter((parameter) => parameter.in === location)
      .map(({ name }): [string, string] => [
        name,
        parameters[`${location}:${name}`] ?? '',
      ])
      .filter(([, value]) => value !== '');

  return {
    method: operation.method,
    baseUrl: BASE_URL,
    path: resolvePathParams(
      operation.path,
      Object.fromEntries(valuesIn('path'))
    ),
    query: valuesIn('query'),
    headers: Object.fromEntries(valuesIn('header')),
    body: body.trim() ? parseBody(body) : undefined,
  };
}

function simulateResult({ operation, schemas }: TOperationEntry): TApiResult {
  const response = operation.responses[0]!;
  const content = response.contents[0];

  return {
    status: Number(response.status),
    durationMs: 128,
    headers: content ? { 'content-type': content.mediaType } : {},
    body: content?.schema
      ? JSON.stringify(buildExample(content.schema, schemas, 'response'))
      : '',
  };
}

function OperationNav({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav aria-label="Operations" className="min-w-0 border-b">
      <ul className="flex flex-col py-2">
        {Object.values(ENTRIES).map(({ operation }) => (
          <li key={operation.id}>
            <button
              type="button"
              aria-current={operation.id === selectedId ? 'page' : undefined}
              onClick={() => onSelect(operation.id)}
              className="flex w-full items-center gap-3 px-4 py-1.5 text-left text-sm outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-[current=page]:bg-muted"
            >
              <span className="w-14 shrink-0">
                <Endpoint method={operation.method} />
              </span>
              <span className="truncate">{operation.summary}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function OperationHeader({ operation }: { operation: TApiOperation }) {
  return (
    <header className="flex min-w-0 flex-col items-start gap-3">
      <h2 className="font-heading text-xl font-medium">{operation.summary}</h2>
      <Endpoint
        method={operation.method}
        path={operation.path}
        className="max-w-full"
      />
      {operation.description && <Markdown>{operation.description}</Markdown>}
      <div className="flex flex-wrap gap-2">
        {operation.scopes.map((scope) => (
          <Badge key={scope} variant="outline" size="sm" casing="normal">
            {scope}
          </Badge>
        ))}
      </div>
    </header>
  );
}

function OperationDocs({ operation, schemas }: TOperationEntry) {
  const bodySchema = operation.requestBody?.contents[0]?.schema;

  return (
    <div className="flex min-w-0 flex-col gap-8 p-4 @4xl:p-6">
      <OperationHeader operation={operation} />
      <ParameterList parameters={operation.parameters} schemas={schemas} />
      {bodySchema && (
        <section className="flex min-w-0 flex-col gap-3">
          <SectionLabel render={<h3 />}>Request body</SectionLabel>
          {operation.requestBody?.description && (
            <Markdown>{operation.requestBody.description}</Markdown>
          )}
          <SchemaTree schema={bodySchema} schemas={schemas} />
        </section>
      )}
      <section className="flex min-w-0 flex-col gap-3">
        <SectionLabel render={<h3 />}>Responses</SectionLabel>
        <ResponseList responses={operation.responses} schemas={schemas} />
      </section>
    </div>
  );
}

function OperationPlayground({ entry }: { entry: TOperationEntry }) {
  const [value, setValue] = useState(() =>
    getInitialRequestFormValue(entry.operation, entry.schemas)
  );
  const [result, setResult] = useState<TApiResult>();
  const request = toRequest(entry, value);

  return (
    <div className="flex min-w-0 flex-col gap-6 border-t bg-muted/20 p-4 @4xl:border-t-0 @4xl:border-l">
      <ApiSnippet clipCodeHeight>
        <ApiSnippetTab
          value="curl"
          label="curl"
          language="bash"
          code={generateCurl(request)}
        />
        <ApiSnippetTab
          value="httpie"
          label="HTTPie"
          language="bash"
          code={generateHttpie(request)}
        />
      </ApiSnippet>
      <RequestForm
        operation={entry.operation}
        schemas={entry.schemas}
        value={value}
        onValueChange={setValue}
        onSubmit={() => setResult(simulateResult(entry))}
      />
      <ResponseViewer result={result} />
    </div>
  );
}

export default function ApiReferenceDemo() {
  const [selectedId, setSelectedId] = useState('v2CreateTransaction');
  const entry = ENTRIES[selectedId]!;

  return (
    <div className="@container w-full min-w-0 border bg-background">
      <OperationNav selectedId={selectedId} onSelect={setSelectedId} />
      <div
        key={selectedId}
        className="grid min-w-0 grid-cols-1 @4xl:grid-cols-2"
      >
        <OperationDocs {...entry} />
        <OperationPlayground entry={entry} />
      </div>
    </div>
  );
}
