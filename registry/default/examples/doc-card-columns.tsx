import { DocCard, DocCardGroup } from '@/components/ui-fragments/doc-card';

export default function DocCardColumns() {
  return (
    <DocCardGroup cols={3} className="w-full max-w-3xl">
      <DocCard title="Create" description="Create a ledger." href="#create" />
      <DocCard
        title="Post"
        description="Write a Numscript and post your first transaction."
        href="#post"
      />
      <DocCard title="Read" description="Read a balance." href="#read" />
    </DocCardGroup>
  );
}
