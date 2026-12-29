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

export type TFileTreeProps = ComponentProps<'ul'>;

export function FileTree({ className, ...props }: TFileTreeProps) {
  return (
    <ul
      data-slot="file-tree"
      className={cn(
        'min-w-0 rounded-md border bg-card p-2 text-sm text-card-foreground',
        className
      )}
      {...props}
    />
  );
}

const interactiveRowClasses =
  'flex w-full cursor-pointer items-center gap-2 rounded-xs py-1.5 pe-2 text-left outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50';

export type TFileTreeFolderProps = {
  name: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

export function FileTreeFolder({
  name,
  defaultOpen,
  children,
}: TFileTreeFolderProps) {
  return (
    <li data-slot="file-tree-folder">
      <Collapsible defaultOpen={defaultOpen}>
        <CollapsibleTrigger
          className={cn(
            interactiveRowClasses,
            'group/file-tree-folder ps-2 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground'
          )}
        >
          <ChevronRightIcon className="transition-transform group-data-panel-open/file-tree-folder:rotate-90" />
          <FolderIcon className="group-data-panel-open/file-tree-folder:hidden" />
          <FolderOpenIcon className="hidden group-data-panel-open/file-tree-folder:block" />
          <span className="min-w-0 wrap-anywhere">{name}</span>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <ul className="ms-4 border-l ps-2">{children}</ul>
        </CollapsibleContent>
      </Collapsible>
    </li>
  );
}

export type TFileTreeFileProps = {
  name: string;
  icon?: LucideIcon;
  isSelected?: boolean;
  onSelect?: () => void;
};

export function FileTreeFile({
  name,
  icon: Icon = FileIcon,
  isSelected = false,
  onSelect,
}: TFileTreeFileProps) {
  const content = (
    <>
      <Icon className="size-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 wrap-anywhere">{name}</span>
    </>
  );

  return (
    <li data-slot="file-tree-file">
      {onSelect ? (
        <button
          type="button"
          aria-current={isSelected || undefined}
          onClick={onSelect}
          className={cn(
            interactiveRowClasses,
            'ps-8 aria-[current=true]:bg-accent aria-[current=true]:text-accent-foreground'
          )}
        >
          {content}
        </button>
      ) : (
        <div className="flex items-center gap-2 py-1.5 ps-8 pe-2">
          {content}
        </div>
      )}
    </li>
  );
}
