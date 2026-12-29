import { DocAccordion } from '@/components/ui-fragments/doc-accordion';

export default function DocAccordionGroup() {
  return (
    <div className="w-full max-w-2xl">
      <DocAccordion title="What is an account?">
        <p>
          An account holds the balances of one or more assets. Its address is a
          path, for example <code>users:001:wallet</code>.
        </p>
      </DocAccordion>
      <DocAccordion title="What is a transaction?" defaultOpen>
        <p>A transaction is a list of postings. Each posting has:</p>
        <ul>
          <li>a source account,</li>
          <li>a destination account,</li>
          <li>an amount and an asset.</li>
        </ul>
      </DocAccordion>
      <DocAccordion title="What is Numscript?">
        <p>
          Numscript is a language that describes how money moves between
          accounts.
        </p>
      </DocAccordion>
    </div>
  );
}
