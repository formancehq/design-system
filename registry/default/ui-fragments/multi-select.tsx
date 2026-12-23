'use client';

import { cn } from '@/lib/utils';
import { Badge } from '@/registry/default/ui/badge';
import {
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSearch,
} from '@/registry/default/ui/combobox';
import { selectTriggerVariants } from '@/registry/default/ui/select';
import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import { cva, type VariantProps } from 'class-variance-authority';
import { ChevronDownIcon, PlusIcon, XIcon } from 'lucide-react';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
  type RefObject,
  type SyntheticEvent,
} from 'react';

type TMultiSelectMode = 'popover' | 'inline';

export type TMultiSelectItem = {
  value: string;
  /** The text of the option. The search matches it. */
  label: string;
  /** The content of the badge, when it is not the label. */
  badgeLabel?: ReactNode;
  disabled?: boolean;
};

export type TMultiSelectGroup = {
  heading: string;
  items: TMultiSelectItem[];
};

type TMultiSelectContext = {
  mode: TMultiSelectMode;
  open: boolean;
  isGrouped: boolean;
  itemsByValue: Map<string, TMultiSelectItem>;
  selectedValues: string[];
  removeValue: (value: string) => void;
  anchorRef: RefObject<HTMLDivElement | null>;
};

const MultiSelectContext = createContext<TMultiSelectContext | null>(null);

const CREATE_VALUE = '__create__';

function isGroups(
  items: TMultiSelectItem[] | TMultiSelectGroup[]
): items is TMultiSelectGroup[] {
  return items[0] !== undefined && 'items' in items[0];
}

export function MultiSelect({
  children,
  items,
  values,
  defaultValues = [],
  onValuesChange,
  creatable = false,
  disabled,
  mode = 'popover',
}: {
  children: ReactNode;
  items: TMultiSelectItem[] | TMultiSelectGroup[];
  values?: string[];
  defaultValues?: string[];
  onValuesChange?: (values: string[]) => void;
  /** Offers to create the typed text when no item has it. */
  creatable?: boolean;
  disabled?: boolean;
  mode?: TMultiSelectMode;
}) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [internalValues, setInternalValues] = useState(defaultValues);
  const anchorRef = useRef<HTMLDivElement>(null);
  const selectedValues = values ?? internalValues;
  const isGrouped = isGroups(items);

  const itemsByValue = useMemo(() => {
    const flatItems = isGroups(items)
      ? items.flatMap((group) => group.items)
      : items;

    return new Map(flatItems.map((item) => [item.value, item]));
  }, [items]);

  const isKnown = [...itemsByValue.keys(), ...selectedValues].some(
    (value) => value.toLowerCase() === inputValue.toLowerCase()
  );
  const isCreatable = creatable && inputValue.trim() !== '' && !isKnown;

  const collection = useMemo(() => {
    const createItem = {
      value: CREATE_VALUE,
      label: `Create “${inputValue}”`,
    };
    const options = {
      getValue: (item: TMultiSelectItem) => item.value,
      getLabel: (item: TMultiSelectItem) => item.label,
    };

    if (isGroups(items)) {
      const groups: TMultiSelectGroup[] = isCreatable
        ? [...items, { heading: '', items: [createItem] }]
        : items;

      return ComboboxPrimitive.createItems(groups, options);
    }

    return ComboboxPrimitive.createItems(
      isCreatable ? [...items, createItem] : items,
      options
    );
  }, [items, isCreatable, inputValue]);

  function changeValues(next: string[]) {
    setInternalValues(next);
    onValuesChange?.(next);
  }

  const contextValue: TMultiSelectContext = {
    mode,
    open,
    isGrouped,
    itemsByValue,
    selectedValues,
    removeValue: (value) =>
      changeValues(selectedValues.filter((one) => one !== value)),
    anchorRef,
  };

  return (
    <MultiSelectContext value={contextValue}>
      <ComboboxPrimitive.Root
        multiple
        autoHighlight
        modal={mode === 'popover'}
        items={collection}
        value={selectedValues}
        onValueChange={(next: string[]) =>
          changeValues(
            next.map((value) => (value === CREATE_VALUE ? inputValue : value))
          )
        }
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        onOpenChange={setOpen}
        disabled={disabled}
      >
        {children}
      </ComboboxPrimitive.Root>
    </MultiSelectContext>
  );
}

const multiSelectTriggerVariants = cva('', {
  variants: {
    size: {
      sm: 'min-h-7 py-1',
      md: 'min-h-8 py-1.5',
      lg: 'min-h-9 py-2',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

type MultiSelectTriggerProps = {
  className?: string;
  children?: ReactNode;
} & VariantProps<typeof selectTriggerVariants> &
  VariantProps<typeof multiSelectTriggerVariants> &
  Omit<ComboboxPrimitive.Trigger.Props, 'className'>;

export function MultiSelectTrigger({
  className,
  children,
  size = 'md',
  font,
  ...props
}: MultiSelectTriggerProps) {
  const { mode, anchorRef } = useMultiSelectContext();

  if (mode === 'inline') {
    return (
      <ComboboxPrimitive.InputGroup
        ref={anchorRef}
        className={cn(
          selectTriggerVariants({ font }),
          multiSelectTriggerVariants({ size }),
          'h-auto w-fit justify-start gap-1.5 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-popup-open:border-ring data-popup-open:ring-[3px] data-popup-open:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 [&_svg:not([class*=text-])]:text-muted-foreground',
          className
        )}
      >
        <ComboboxPrimitive.Chips className="contents">
          {children}
        </ComboboxPrimitive.Chips>
      </ComboboxPrimitive.InputGroup>
    );
  }

  return (
    <ComboboxPrimitive.Trigger
      {...props}
      className={cn(
        selectTriggerVariants({ font }),
        multiSelectTriggerVariants({ size }),
        'h-auto w-fit cursor-pointer overflow-hidden whitespace-nowrap',
        className
      )}
    >
      {children}
      <ChevronDownIcon className="size-4 shrink-0 opacity-50" />
    </ComboboxPrimitive.Trigger>
  );
}

export function MultiSelectInput({
  className,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      className={cn(
        'flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground min-w-[80px]',
        className
      )}
      {...props}
    />
  );
}

export function MultiSelectValue({
  placeholder,
  clickToRemove = true,
  className,
  overflowBehavior = 'wrap-when-open',
  ...props
}: {
  placeholder?: string;
  clickToRemove?: boolean;
  overflowBehavior?: 'wrap' | 'wrap-when-open' | 'cutoff';
} & Omit<ComponentPropsWithoutRef<'div'>, 'children'>) {
  const { selectedValues, removeValue, itemsByValue, open, mode } =
    useMultiSelectContext();
  const [overflowAmount, setOverflowAmount] = useState(0);
  // Held in state rather than a ref so the observers below can live in an effect
  // that owns — and therefore disconnects — them.
  const [valueNode, setValueNode] = useState<HTMLDivElement | null>(null);
  const overflowRef = useRef<HTMLDivElement>(null);

  const shouldWrap =
    overflowBehavior === 'wrap' ||
    (overflowBehavior === 'wrap-when-open' && open);

  const checkOverflow = useCallback(() => {
    if (valueNode == null) return;

    const containerElement = valueNode;
    const overflowElement = overflowRef.current;
    const items = containerElement.querySelectorAll<HTMLElement>(
      '[data-selected-item]'
    );

    if (overflowElement != null) overflowElement.style.display = 'none';
    items.forEach((child) => child.style.removeProperty('display'));
    let amount = 0;
    for (let i = items.length - 1; i >= 0; i--) {
      const child = items[i]!;
      if (containerElement.scrollWidth <= containerElement.clientWidth) {
        break;
      }
      amount = items.length - i;
      child.style.display = 'none';
      overflowElement?.style.removeProperty('display');
    }
    setOverflowAmount(amount);
  }, [valueNode]);

  useEffect(() => {
    if (valueNode == null) return;

    const mutationObserver = new MutationObserver(checkOverflow);
    const resizeObserver = new ResizeObserver(debounce(checkOverflow, 100));

    mutationObserver.observe(valueNode, {
      childList: true,
      attributes: true,
      attributeFilter: ['class', 'style'],
    });
    resizeObserver.observe(valueNode);

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [valueNode, checkOverflow]);

  if (selectedValues.length === 0 && placeholder) {
    return (
      <span className="min-w-0 truncate text-muted-foreground">
        {placeholder}
      </span>
    );
  }

  return (
    <div
      {...props}
      ref={setValueNode}
      className={cn(
        'flex gap-1.5 overflow-hidden',
        mode !== 'inline' && 'w-full',
        shouldWrap && 'h-full flex-wrap',
        className
      )}
    >
      {selectedValues.map((value) => {
        const item = itemsByValue.get(value);

        if (!item) return null;

        const badge = (
          <Badge
            key={value}
            variant="outline"
            size="sm"
            data-selected-item
            className="group flex items-center gap-1"
            {...(clickToRemove && {
              // The badge is inside the trigger, which opens on press.
              onPointerDown: stopPropagation,
              onMouseDown: stopPropagation,
              onClick: (event) => {
                event.stopPropagation();
                removeValue(value);
              },
            })}
          >
            {item.badgeLabel ?? item.label}
            {clickToRemove && (
              <XIcon className="size-2 text-muted-foreground group-hover:text-destructive-foreground" />
            )}
          </Badge>
        );

        return mode === 'inline' ? (
          <ComboboxPrimitive.Chip key={value} render={badge} />
        ) : (
          badge
        );
      })}
      <div
        ref={overflowRef}
        style={{
          display: overflowAmount > 0 && !shouldWrap ? 'block' : 'none',
        }}
      >
        <Badge variant="outline" size="sm">
          +{overflowAmount}
        </Badge>
      </div>
    </div>
  );
}

export function MultiSelectContent({
  search = true,
  className,
  children,
  ...props
}: {
  search?: boolean | { placeholder?: string; emptyMessage?: string };
  /** Draws one option. Return a `ComboboxItem`. Defaults to the label. */
  children?: (item: TMultiSelectItem) => ReactNode;
  className?: string;
} & Omit<ComboboxPrimitive.Popup.Props, 'children' | 'className'>) {
  const { mode, anchorRef, isGrouped } = useMultiSelectContext();
  const { placeholder, emptyMessage } =
    typeof search === 'object' ? search : {};

  function renderItem(item: TMultiSelectItem) {
    if (item.value === CREATE_VALUE) {
      return (
        <ComboboxItem
          key={item.value}
          value={item.value}
          icon={<PlusIcon className="mr-2 size-4" />}
        >
          {item.label}
        </ComboboxItem>
      );
    }

    return (
      children?.(item) ?? (
        <ComboboxItem
          key={item.value}
          value={item.value}
          disabled={item.disabled}
        >
          {item.label}
        </ComboboxItem>
      )
    );
  }

  return (
    <ComboboxContent
      anchor={mode === 'inline' ? anchorRef : undefined}
      className={cn(
        mode === 'popover' && 'w-64 min-w-(--anchor-width)',
        className
      )}
      {...props}
    >
      {mode === 'popover' && search && (
        <ComboboxSearch placeholder={placeholder} />
      )}
      {mode === 'popover' && !search && (
        <ComboboxPrimitive.Input
          readOnly
          aria-label="Options"
          className="sr-only"
        />
      )}
      <ComboboxEmpty>{emptyMessage}</ComboboxEmpty>
      <ComboboxList>
        {isGrouped
          ? (group: TMultiSelectGroup) => (
              <ComboboxGroup key={group.heading} items={group.items}>
                {group.heading && (
                  <ComboboxLabel>{group.heading}</ComboboxLabel>
                )}
                <ComboboxPrimitive.Collection>
                  {renderItem}
                </ComboboxPrimitive.Collection>
              </ComboboxGroup>
            )
          : renderItem}
      </ComboboxList>
    </ComboboxContent>
  );
}

function stopPropagation(event: SyntheticEvent) {
  event.stopPropagation();
}

function useMultiSelectContext() {
  const context = useContext(MultiSelectContext);
  if (context == null) {
    throw new Error(
      'useMultiSelectContext must be used within a MultiSelectContext'
    );
  }

  return context;
}

function debounce<T extends (...args: never[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function (this: unknown, ...args: Parameters<T>) {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}
