import { DocTab, DocTabs } from '@/components/ui-fragments/doc-tabs';

export default function DocTabsDefault() {
  return (
    <DocTabs defaultTab="Postings" className="w-full max-w-2xl">
      <DocTab label="Numscript">
        <p>Describe the movement of money in a script.</p>
      </DocTab>
      <DocTab label="Postings">
        <p>
          Send the list of postings. Each posting has a source, a destination,
          an asset and an amount.
        </p>
      </DocTab>
    </DocTabs>
  );
}
