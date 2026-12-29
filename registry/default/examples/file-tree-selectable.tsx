'use client';

import { useState } from 'react';

import {
  FileTree,
  FileTreeFile,
  FileTreeFolder,
} from '@/components/ui-fragments/file-tree';

const scripts = ['deposit.num', 'withdrawal.num', 'accrue-interest.num'];

export default function FileTreeSelectable() {
  const [selected, setSelected] = useState('accrue-interest.num');

  return (
    <FileTree className="w-full max-w-xs">
      <FileTreeFolder name="numscript" defaultOpen>
        {scripts.map((name) => (
          <FileTreeFile
            key={name}
            name={name}
            isSelected={selected === name}
            onSelect={() => setSelected(name)}
          />
        ))}
      </FileTreeFolder>
      <FileTreeFile
        name="schema.yaml"
        isSelected={selected === 'schema.yaml'}
        onSelect={() => setSelected('schema.yaml')}
      />
    </FileTree>
  );
}
