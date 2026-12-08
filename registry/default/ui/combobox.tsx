'use client';

import { Check, ChevronsUpDown } from 'lucide-react';
import React from 'react';

import { Button } from '@/registry/default/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/registry/default/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/registry/default/ui/popover';
import { cn } from '@/lib/utils';

type ComboboxProps = {
  groups: { label: string; value: string }[];
  label: string;
  placeholder: string;
};

function Combobox({ groups, label, placeholder }: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState<string>(groups[0]!.value || '');

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {value ? groups.find((group) => group.value === value)?.label : label}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px]" padding="none">
        <Command>
          <CommandInput placeholder={placeholder} />
          <CommandEmpty>No group found.</CommandEmpty>
          <CommandGroup>
            <CommandList>
              {groups.map((group) => (
                <CommandItem
                  key={group.value}
                  value={group.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? '' : currentValue);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      'mr-2 h-4 w-4',
                      value === group.value ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                  {group.label}
                </CommandItem>
              ))}
            </CommandList>
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

Combobox.displayName = 'Combobox';

export { Combobox };
