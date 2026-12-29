import {
  DocPrerequisite,
  DocPrerequisites,
} from '@/components/ui-fragments/doc-prerequisites';

export default function DocPrerequisitesTitle() {
  return (
    <DocPrerequisites title="Before you start" className="w-full max-w-xl">
      <DocPrerequisite>Know the name of your ledger</DocPrerequisite>
      <DocPrerequisite>
        Have a balance on the <code>users:001</code> account
      </DocPrerequisite>
    </DocPrerequisites>
  );
}
