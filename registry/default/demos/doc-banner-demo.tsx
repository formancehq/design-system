import { DocBanner } from '@/components/ui-fragments/doc-banner';

export default function DocBannerDemo() {
  return (
    <div className="w-full">
      <DocBanner>
        <p>
          Ledger v3 is in preview.{' '}
          <a href="https://docs.formance.com">Read what is new</a>.
        </p>
      </DocBanner>
    </div>
  );
}
