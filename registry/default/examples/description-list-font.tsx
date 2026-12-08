import {
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
} from '@/registry/default/ui/description-list';

export default function DescriptionListFont() {
  return (
    <DescriptionList className="w-full max-w-lg">
      <DescriptionTerm>Name</DescriptionTerm>
      <DescriptionDetails font="sans">Main ledger</DescriptionDetails>
      <DescriptionTerm>Reference</DescriptionTerm>
      <DescriptionDetails font="mono">main-ledger</DescriptionDetails>
    </DescriptionList>
  );
}
