import { DocBanner } from '@/components/ui-fragments/doc-banner';

export default function DocBannerDismissible() {
  return (
    <div className="w-full">
      <DocBanner type="warning" id="ledger-v1-end-of-support">
        <p>
          Ledger v1 has no more updates. Move to v2 with the{' '}
          <a href="https://docs.formance.com">migration guide</a>.
        </p>
      </DocBanner>
    </div>
  );
}
