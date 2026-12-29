import { FileCodeIcon, FileJsonIcon, FileTextIcon } from 'lucide-react';

import { DocFile, DocFiles } from '@/components/ui-fragments/doc-files';

export default function DocFilesIcons() {
  return (
    <DocFiles className="w-full max-w-md">
      <DocFile name="transfer.num" icon={FileCodeIcon} />
      <DocFile name="schema.json" icon={FileJsonIcon} />
      <DocFile name="README.md" icon={FileTextIcon} />
    </DocFiles>
  );
}
