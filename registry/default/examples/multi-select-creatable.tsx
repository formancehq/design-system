'use client';

import { useState } from 'react';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectTrigger,
  MultiSelectValue,
} from '@/registry/default/ui-fragments/multi-select';

export default function MultiSelectCreatable() {
  const [values, setValues] = useState<string[]>([]);
  const [tags, setTags] = useState([
    'bug',
    'feature',
    'enhancement',
    'documentation',
    'question',
  ]);

  return (
    <MultiSelect
      creatable
      items={tags.map((tag) => ({ value: tag, label: tag }))}
      values={values}
      onValuesChange={(next) => {
        setValues(next);
        setTags((prev) => [...new Set([...prev, ...next])]);
      }}
    >
      <MultiSelectTrigger className="w-[280px]">
        <MultiSelectValue placeholder="Add tags..." />
      </MultiSelectTrigger>
      <MultiSelectContent
        search={{
          placeholder: 'Search or create tags...',
          emptyMessage: 'Type to create a new tag.',
        }}
      />
    </MultiSelect>
  );
}
