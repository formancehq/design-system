import { DocScreenshot } from '@/components/ui-fragments/doc-screenshot';

export default function DocScreenshotCaption() {
  return (
    <div className="w-full max-w-2xl">
      <DocScreenshot
        src="/images/ledger-transactions.svg"
        alt="A table of three ledger transactions with their source, destination and amount"
        width={1280}
        height={480}
        caption="Select a transaction to see its postings."
      />
    </div>
  );
}
