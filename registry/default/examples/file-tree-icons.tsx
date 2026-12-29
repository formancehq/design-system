import { FileCodeIcon, FileJsonIcon, FileTextIcon } from 'lucide-react';

import { FileTreeFile, FileTree } from '@/components/ui-fragments/file-tree';

export default function FileTreeIcons() {
  return (
    <FileTree className="w-full max-w-md">
      <FileTreeFile name="transfer.num" icon={FileCodeIcon} />
      <FileTreeFile name="schema.json" icon={FileJsonIcon} />
      <FileTreeFile name="README.md" icon={FileTextIcon} />
    </FileTree>
  );
}
