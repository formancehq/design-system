'use client';

import { type ComponentProps, type ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { useHighlightedCode } from '@/registry/default/hooks/use-highlighted-code';
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from '@/registry/default/ui/code-block';
import { type TCodeLanguage } from '@/registry/default/ui/code/code-themes';

// A one-line CodeBlock: highlights `code` with the same highlighter as
// CodeBlock, and keeps the Shiki background of the Formance code theme.

type TCodeSnippetProps = {
  code: string;
  language?: TCodeLanguage;
  showLineNumbers?: boolean;
  canCopy?: boolean;
  /**
   * Render a top bar with the language on the left and the actions on the
   * right, instead of actions that show on hover.
   */
  showHeader?: boolean;
  /** A filename or a caption, shown in the header instead of the language. */
  title?: string;
  /** Rendered next to the copy button, in the header or in the hover actions. */
  headerActions?: ReactNode;
  /** Force a theme instead of inheriting it from the document. */
  isDark?: boolean;
  bordered?: boolean;
  /** `error` shows a failure: red border and text, long lines wrap. */
  variant?: 'default' | 'error';
  size?: ComponentProps<typeof CodeBlock>['size'];
  className?: string;
};

function CodeSnippet({
  code,
  language = 'typescript',
  showLineNumbers = false,
  canCopy = true,
  showHeader = false,
  title,
  headerActions,
  size,
  bordered = true,
  variant = 'default',
  isDark,
  className,
}: TCodeSnippetProps) {
  const highlightedLines = useHighlightedCode(code, language);
  const lines =
    variant === 'error'
      ? code.replace(/\n$/, '').split('\n')
      : highlightedLines;
  const hasActions = canCopy || headerActions !== undefined;

  const actions = hasActions && (
    <CodeBlockActions>
      {headerActions}
      {canCopy && <CodeBlockCopyButton value={code.trim()} />}
    </CodeBlockActions>
  );

  return (
    <CodeBlock
      size={size}
      data-shiki-theme={
        isDark === undefined ? undefined : isDark ? 'dark' : 'light'
      }
      variant={variant === 'error' ? 'destructive' : 'default'}
      className={cn(
        'bg-(--shiki-background) dark:bg-(--shiki-background)',
        variant === 'default' && 'text-(--shiki-foreground)',
        !bordered && 'border-0',
        className
      )}
    >
      {showHeader ? (
        <CodeBlockHeader>
          <CodeBlockTitle className={cn(!title && 'uppercase')}>
            {title ?? language}
          </CodeBlockTitle>
          {actions}
        </CodeBlockHeader>
      ) : (
        actions
      )}
      <CodeBlockContent
        lineNumbers={showLineNumbers}
        wrap={variant === 'error'}
        className={variant === 'error' ? 'break-all' : undefined}
      >
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}

export { CodeSnippet, type TCodeSnippetProps };
