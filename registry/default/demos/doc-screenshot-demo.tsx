import { DocScreenshot } from '@/components/ui-fragments/doc-screenshot';

export default function DocScreenshotDemo() {
  return (
    <div className="w-full max-w-2xl">
      <DocScreenshot
        src="/images/ledger-transactions.svg"
        alt="A table of three ledger transactions with their source, destination and amount"
        width={1280}
        height={480}
        caption="The transactions of a ledger, newest first."
        product="ledger"
        version="v2.3"
        date="2026-01"
      />
    </div>
  );
}
