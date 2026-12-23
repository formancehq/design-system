'use client';

import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import { CheckIcon, ChevronsUpDown, SearchIcon } from 'lucide-react';
import * as React from 'react';

import { cn } from '@/lib/utils';
import { Button } from '@/registry/default/ui/button';
import { sectionLabelVariants } from '@/registry/default/ui/section-label';

type ComboboxProps = {
  groups: { label: string; value: string }[];
  label: string;
  placeholder: string;
};

function Combobox({ groups, label, placeholder }: ComboboxProps) {
  const items = React.useMemo(
    () =>
      ComboboxPrimitive.createItems(groups, {
        getValue: (group) => group.value,
        getLabel: (group) => group.label,
      }),
    [groups]
  );

  return (
    <ComboboxPrimitive.Root
      items={items}
      defaultValue={groups[0]?.value ?? null}
      autoHighlight
    >
      <ComboboxPrimitive.Trigger
        render={
          <Button variant="outline" className="w-[200px] justify-between" />
        }
      >
        <ComboboxPrimitive.Value placeholder={label} />
        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
      </ComboboxPrimitive.Trigger>
      <ComboboxContent>
        <ComboboxSearch placeholder={placeholder} />
        <ComboboxEmpty>No group found.</ComboboxEmpty>
        <ComboboxList>
          {(group: ComboboxProps['groups'][number]) => (
            <ComboboxItem key={group.value} value={group.value}>
              {group.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </ComboboxPrimitive.Root>
  );
}

function ComboboxContent({
  className,
  align = 'center',
  anchor,
  sideOffset = 4,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<ComboboxPrimitive.Positioner.Props, 'align' | 'anchor' | 'sideOffset'>) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        align={align}
        anchor={anchor}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          className={cn(
            'flex max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) flex-col overflow-hidden border border-border bg-popover text-popover-foreground shadow-md outline-none data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
            className
          )}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

function ComboboxSearch({
  className,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <div
      data-slot="combobox-search-wrapper"
      className="flex h-9 shrink-0 items-center gap-2 border-b px-3"
    >
      <SearchIcon className="size-4 shrink-0 opacity-50" />
      <ComboboxPrimitive.Input
        data-slot="combobox-search"
        className={cn(
          'placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    </div>
  );
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn('text-center text-sm not-empty:py-6', className)}
      {...props}
    />
  );
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        'max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto p-1 data-empty:p-0',
        className
      )}
      {...props}
    />
  );
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={cn(
        '-mx-1 px-1 not-first:mt-1 not-first:border-t not-first:pt-1',
        className
      )}
      {...props}
    />
  );
}

function ComboboxLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn(sectionLabelVariants(), 'px-2 py-1.5', className)}
      {...props}
    />
  );
}

type ComboboxItemProps = ComboboxPrimitive.Item.Props & {
  /** Replaces the check that marks a selected item. */
  icon?: React.ReactNode;
};

function ComboboxItem({
  className,
  children,
  icon,
  ...props
}: ComboboxItemProps) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "group/combobox-item data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {icon ?? (
        <CheckIcon className="mr-2 size-4 opacity-0 group-data-[selected]/combobox-item:opacity-100" />
      )}
      {children}
    </ComboboxPrimitive.Item>
  );
}

export {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSearch,
};
