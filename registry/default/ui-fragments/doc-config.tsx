import { type ComponentProps } from 'react';

import { DocBody } from '@/registry/default/ui-fragments/doc-body';
import { Card } from '@/registry/default/ui/card';

function ConfigFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-baseline gap-1.5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-0 font-mono wrap-anywhere">{value}</dd>
    </div>
  );
}

export type TDocConfigProps = ComponentProps<'div'> & {
  /** The key of the setting. */
  setting: string;
  type?: string;
  defaultValue?: string;
  example?: string;
  description?: string;
};

export function DocConfig({
  setting,
  type,
  defaultValue,
  example,
  description,
  children,
  ...props
}: TDocConfigProps) {
  const hasFacts = defaultValue !== undefined || example !== undefined;

  return (
    <Card data-slot="doc-config" {...props}>
      <div className="flex flex-col gap-2 px-4 py-3">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <code className="min-w-0 bg-transparent p-0 font-mono text-sm font-medium wrap-anywhere">
            {setting}
          </code>
          {type && (
            <span className="font-mono text-xs text-muted-foreground">
              {type}
            </span>
          )}
        </div>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        {hasFacts && (
          <dl className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            {defaultValue !== undefined && (
              <ConfigFact label="Default" value={defaultValue} />
            )}
            {example !== undefined && (
              <ConfigFact label="Example" value={example} />
            )}
          </dl>
        )}
      </div>
      {children && (
        <DocBody className="border-t px-4 py-3 text-sm text-muted-foreground has-[>[data-slot=code-block]:only-child]:p-0">
          {children}
        </DocBody>
      )}
    </Card>
  );
}
