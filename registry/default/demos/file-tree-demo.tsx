import {
  FileTreeFile,
  FileTree,
  FileTreeFolder,
} from '@/components/ui-fragments/file-tree';

export default function FileTreeDemo() {
  return (
    <FileTree className="w-full max-w-md">
      <FileTreeFolder name="numscript" defaultOpen>
        <FileTreeFolder name="payments">
          <FileTreeFile name="deposit.num" />
          <FileTreeFile name="payout.num" />
        </FileTreeFolder>
        <FileTreeFile name="transfer.num" />
      </FileTreeFolder>
      <FileTreeFolder name="schemas">
        <FileTreeFile name="main.json" />
      </FileTreeFolder>
      <FileTreeFile name="README.md" />
    </FileTree>
  );
}
