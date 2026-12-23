'use client';

import { useState } from 'react';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectInput,
  MultiSelectTrigger,
  MultiSelectValue,
} from '@/registry/default/ui-fragments/multi-select';

export default function MultiSelectInlineCreatable() {
  const [values, setValues] = useState<string[]>([]);
  const [tags, setTags] = useState([
    'bug',
    'feature',
    'enhancement',
    'documentation',
  ]);

  return (
    <MultiSelect
      mode="inline"
      creatable
      items={tags.map((tag) => ({ value: tag, label: tag }))}
      values={values}
      onValuesChange={(next) => {
        setValues(next);
        setTags((prev) => [...new Set([...prev, ...next])]);
      }}
    >
      <MultiSelectTrigger className="w-[320px] flex-wrap">
        <MultiSelectValue
          placeholder="Add tags..."
          overflowBehavior="wrap"
          clickToRemove
        />
        <MultiSelectInput placeholder="Search or create..." />
      </MultiSelectTrigger>
      <MultiSelectContent />
    </MultiSelect>
  );
}
