'use client';

import { useState, type ComponentProps } from 'react';

import { cn } from '@/lib/utils';
import { CopyButton } from '@/registry/default/ui-fragments/copy-button';
import {
  CodeSnippet,
  type TCodeSnippetProps,
} from '@/registry/default/ui/code/code-snippet';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/registry/default/ui/tabs';

export type TDocCodeFile = {
  title: string;
  language: NonNullable<TCodeSnippetProps['language']>;
  code: string;
};

export type TDocCodeGroupProps = Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue'
> & {
  files: TDocCodeFile[];
};

export function DocCodeGroup({
  files,
  className,
  ...props
}: TDocCodeGroupProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeIndex = selectedIndex < files.length ? selectedIndex : 0;
  const activeFile = files[activeIndex];

  if (!activeFile) return null;

  return (
    <Tabs
      data-slot="doc-code-group"
      value={activeIndex}
      onValueChange={setSelectedIndex}
      className={cn(
        'min-w-0 gap-0 overflow-hidden rounded-md border bg-card text-card-foreground',
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2 border-b bg-muted/40 pr-2">
        <TabsList activateOnFocus variant="line" scroll>
          {files.map(({ title }, index) => (
            <TabsTrigger key={index} value={index}>
              {title}
            </TabsTrigger>
          ))}
        </TabsList>
        <CopyButton
          key={activeIndex}
          text={activeFile.code}
          className="ml-auto shrink-0"
        />
      </div>
      {files.map(({ code, language }, index) => (
        <TabsContent key={index} value={index} className="min-w-0">
          <CodeSnippet
            code={code}
            language={language}
            bordered={false}
            canCopy={false}
          />
        </TabsContent>
      ))}
    </Tabs>
  );
}
