import {
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
  type LucideIcon,
} from 'lucide-react';
import { type ComponentProps, type ReactNode } from 'react';

import { cn } from '@/lib/utils';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';

export type TDocFilesProps = ComponentProps<'ul'>;

export function DocFiles({ className, ...props }: TDocFilesProps) {
  return (
    <ul
      data-slot="doc-files"
      className={cn(
        'min-w-0 rounded-md border bg-card p-2 font-mono text-sm text-card-foreground',
        className
      )}
      {...props}
    />
  );
}

export type TDocFolderProps = {
  name: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

export function DocFolder({ name, defaultOpen, children }: TDocFolderProps) {
  return (
    <li data-slot="doc-folder">
      <Collapsible defaultOpen={defaultOpen}>
        <CollapsibleTrigger className="group/doc-folder flex w-full cursor-pointer items-center gap-2 rounded-xs px-2 py-1.5 text-left outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground">
          <ChevronRightIcon className="transition-transform group-data-panel-open/doc-folder:rotate-90" />
          <FolderIcon className="group-data-panel-open/doc-folder:hidden" />
          <FolderOpenIcon className="hidden group-data-panel-open/doc-folder:block" />
          <span className="min-w-0 wrap-anywhere">{name}</span>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <ul className="ms-4 border-l ps-2">{children}</ul>
        </CollapsibleContent>
      </Collapsible>
    </li>
  );
}

export type TDocFileProps = {
  name: string;
  icon?: LucideIcon;
};

export function DocFile({ name, icon: Icon = FileIcon }: TDocFileProps) {
  return (
    <li
      data-slot="doc-file"
      className="flex items-center gap-2 py-1.5 ps-8 pe-2"
    >
      <Icon className="size-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 wrap-anywhere">{name}</span>
    </li>
  );
}
