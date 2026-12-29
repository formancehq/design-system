'use client';

import { useMemo, useState, type ReactNode } from 'react';

import { cn } from '@/lib/utils';
import {
  formatBody,
  formatByteSize,
  formatDuration,
  getByteSize,
  type TFormattedBody,
} from '@/registry/default/ui-fragments/_api-response-viewer/format';
import { Badge } from '@/registry/default/ui/badge';
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
} from '@/registry/default/ui/code-block';
import { CodeSnippet } from '@/registry/default/ui/code/code-snippet';
import { Endpoint } from '@/registry/default/ui/endpoint';
import { Skeleton } from '@/registry/default/ui/skeleton';
import {
  Tabs,
  TabsContent,
  TabsCount,
  TabsList,
  TabsTrigger,
} from '@/registry/default/ui/tabs';

type TApiResponseResult = {
  status: number;
  statusText?: string;
  durationMs: number;
  headers: Record<string, string>;
  body: string;
};

export type TApiResult = TApiResponseResult | { error: string };

export type TApiResponseViewerProps = {
  result?: TApiResult;
  isPending?: boolean;
  className?: string;
};

const MAX_HIGHLIGHTED_LENGTH = 50_000;

const CODE_CLASS_NAME = 'max-h-96 ring-inset';

function getStatusLabel({ status, statusText }: TApiResponseResult) {
  return statusText ? `${status} ${statusText}` : String(status);
}

function getAnnouncement(result?: TApiResult, isPending?: boolean) {
  if (isPending) return 'Waiting for the response';
  if (!result) return '';
  if ('error' in result) return `No response: ${result.error}`;

  return `Response received: ${getStatusLabel(result)}`;
}

function ViewerHeader({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-10 flex-wrap items-center gap-x-3 gap-y-1 border-b px-3 py-2 font-mono text-xs text-muted-foreground tabular-nums">
      {children}
    </div>
  );
}

function ViewerMessage({ children }: { children: ReactNode }) {
  return (
    <p className="px-3 py-8 text-center text-sm text-muted-foreground">
      {children}
    </p>
  );
}

function ResponseSkeleton() {
  return (
    <div aria-hidden>
      <ViewerHeader>
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-12" />
      </ViewerHeader>
      <div className="flex flex-col gap-2.5 p-3">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/4" />
      </div>
    </div>
  );
}

function ResponseError({ message }: { message: string }) {
  return (
    <>
      <ViewerHeader>
        <Badge variant="destructive" casing="normal">
          No response
        </Badge>
      </ViewerHeader>
      <CodeSnippet
        code={message}
        language="plaintext"
        variant="error"
        bordered={false}
      />
    </>
  );
}

function ResponseBody({ language, text }: TFormattedBody) {
  if (text === '') {
    return <ViewerMessage>This response has no body.</ViewerMessage>;
  }

  if (language === 'json' && text.length <= MAX_HIGHLIGHTED_LENGTH) {
    return (
      <CodeSnippet
        code={text}
        language="json"
        canCopy={false}
        bordered={false}
        className={CODE_CLASS_NAME}
      />
    );
  }

  return (
    <>
      {language === 'json' && (
        <p className="border-b px-3 py-2 text-xs text-muted-foreground">
          This body is large, so it is shown without syntax colors.
        </p>
      )}
      <CodeBlock
        className={cn(
          'border-0 bg-(--shiki-background) text-(--shiki-foreground) dark:bg-(--shiki-background)',
          CODE_CLASS_NAME
        )}
      >
        <CodeBlockContent wrap={language === 'plaintext'}>
          {text}
        </CodeBlockContent>
      </CodeBlock>
    </>
  );
}

function ResponseHeaders({ headers }: { headers: [string, string][] }) {
  if (headers.length === 0) {
    return <ViewerMessage>This response has no headers to show.</ViewerMessage>;
  }

  return (
    <dl className="divide-y font-mono text-xs/relaxed">
      {headers.map(([name, value]) => (
        <div
          key={name}
          className="grid gap-x-4 px-3 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
        >
          <dt className="wrap-anywhere text-muted-foreground">{name}</dt>
          <dd className="wrap-anywhere">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ResponseDetails({ result }: { result: TApiResponseResult }) {
  const [tab, setTab] = useState('body');
  const { body } = result;
  const formattedBody = useMemo(() => formatBody(body), [body]);
  const byteSize = useMemo(() => getByteSize(body), [body]);
  const headers = Object.entries(result.headers);

  return (
    <>
      <ViewerHeader>
        <Endpoint statusCode={result.status} />
        {result.statusText && (
          <span className="text-foreground">{result.statusText}</span>
        )}
        <span>{formatDuration(result.durationMs)}</span>
        <span>{formatByteSize(byteSize)}</span>
      </ViewerHeader>
      <Tabs value={tab} onValueChange={setTab} className="gap-0">
        <div className="flex items-center border-b bg-muted/40 pr-2">
          <TabsList
            activateOnFocus
            variant="line"
            aria-label="Response"
            className="-ml-px px-2 pl-0"
          >
            <TabsTrigger value="body">Body</TabsTrigger>
            <TabsTrigger value="headers">
              Headers <TabsCount>{headers.length}</TabsCount>
            </TabsTrigger>
          </TabsList>
          {tab === 'body' && body !== '' && (
            <CodeBlockCopyButton
              type="button"
              value={formattedBody.text}
              className="ml-auto"
            />
          )}
        </div>
        <TabsContent value="body">
          <ResponseBody {...formattedBody} />
        </TabsContent>
        <TabsContent
          value="headers"
          className="max-h-96 overflow-y-auto focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
        >
          <ResponseHeaders headers={headers} />
        </TabsContent>
      </Tabs>
    </>
  );
}

function ResponseContent({
  result,
  isPending,
}: Pick<TApiResponseViewerProps, 'result' | 'isPending'>) {
  if (!result) {
    return isPending ? (
      <ResponseSkeleton />
    ) : (
      <ViewerMessage>Send the request to see the response here.</ViewerMessage>
    );
  }

  return 'error' in result ? (
    <ResponseError message={result.error} />
  ) : (
    <ResponseDetails result={result} />
  );
}

function ApiResponseViewer({
  result,
  isPending = false,
  className,
}: TApiResponseViewerProps) {
  return (
    <section
      data-slot="api-response-viewer"
      aria-label="Response"
      className={cn(
        'not-prose relative w-full min-w-0 overflow-hidden rounded-md border bg-card text-card-foreground',
        className
      )}
    >
      <p role="status" className="sr-only">
        {getAnnouncement(result, isPending)}
      </p>
      <div
        aria-busy={isPending}
        className={cn(
          'transition-opacity',
          isPending && result && 'opacity-50'
        )}
      >
        <ResponseContent result={result} isPending={isPending} />
      </div>
    </section>
  );
}

export { ApiResponseViewer };
