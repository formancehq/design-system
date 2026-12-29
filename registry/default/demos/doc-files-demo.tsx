import {
  DocFile,
  DocFiles,
  DocFolder,
} from '@/components/ui-fragments/doc-files';

export default function DocFilesDemo() {
  return (
    <DocFiles className="w-full max-w-md">
      <DocFolder name="numscript" defaultOpen>
        <DocFolder name="payments">
          <DocFile name="deposit.num" />
          <DocFile name="payout.num" />
        </DocFolder>
        <DocFile name="transfer.num" />
      </DocFolder>
      <DocFolder name="schemas">
        <DocFile name="main.json" />
      </DocFolder>
      <DocFile name="README.md" />
    </DocFiles>
  );
}
