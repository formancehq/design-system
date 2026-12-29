import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

type TDocBodyProps = ComponentProps<'div'>;

function DocBody({ className, ...props }: TDocBodyProps) {
  return (
    <div
      data-slot="doc-body"
      className={cn(
        'min-w-0 wrap-anywhere *:first:mt-0 *:last:mb-0',
        '[:where(&>*+*)]:mt-3',
        '[:where(&>ul:not([data-slot]),&>:is(ul,ol):not([data-slot])_ul)]:list-disc',
        '[:where(&>ol:not([data-slot]),&>:is(ul,ol):not([data-slot])_ol)]:list-decimal',
        '[:where(&>:is(ul,ol):not([data-slot]),&>:is(ul,ol):not([data-slot])_:is(ul,ol))]:pl-5',
        '[:where(&>:is(ul,ol):not([data-slot])_:is(li+li,li>ul,li>ol,li>p+*))]:mt-1.5',
        '[:where(&>a:not([data-slot]),&>:is(p,ul,ol)_a:not([data-slot]))]:font-medium',
        '[:where(&>a:not([data-slot]),&>:is(p,ul,ol)_a:not([data-slot]))]:underline',
        '[:where(&>a:not([data-slot]),&>:is(p,ul,ol)_a:not([data-slot]))]:underline-offset-4',
        '[:where(&>a:not([data-slot]),&>:is(p,ul,ol)_a:not([data-slot]))]:hover:no-underline',
        '[:where(&>code,&>:is(p,ul,ol)_code:not(pre_*))]:bg-muted',
        '[:where(&>code,&>:is(p,ul,ol)_code:not(pre_*))]:px-1',
        '[:where(&>code,&>:is(p,ul,ol)_code:not(pre_*))]:py-0.5',
        '[:where(&>code,&>:is(p,ul,ol)_code:not(pre_*))]:font-mono',
        '[:where(&>code,&>:is(p,ul,ol)_code:not(pre_*))]:text-[0.875em]',
        className
      )}
      {...props}
    />
  );
}

export { DocBody, type TDocBodyProps };
