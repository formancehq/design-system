import { Database, SquareTerminal, Terminal } from 'lucide-react';

import {
  DocPrerequisite,
  DocPrerequisites,
} from '@/components/ui-fragments/doc-prerequisites';

export default function DocPrerequisitesDemo() {
  return (
    <DocPrerequisites className="w-full max-w-xl">
      <DocPrerequisite
        icon={Terminal}
        href="https://github.com/formancehq/fctl"
      >
        The <strong>fctl</strong> CLI installed
      </DocPrerequisite>
      <DocPrerequisite icon={Database} href="#ledger">
        A <strong>ledger</strong> created
      </DocPrerequisite>
      <DocPrerequisite icon={SquareTerminal}>
        <code>curl</code> and <code>jq</code> in your shell
      </DocPrerequisite>
    </DocPrerequisites>
  );
}
