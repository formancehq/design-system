import { DocAccordion } from '@/components/ui-fragments/doc-accordion';

export default function DocAccordionDemo() {
  return (
    <div className="w-full max-w-2xl">
      <DocAccordion
        title="Why does my transaction fail with insufficient funds?"
        defaultOpen
      >
        <p>
          The source account does not hold enough of the asset. Add funds to it,
          or allow an overdraft in the Numscript with{' '}
          <code>allowing overdraft up to</code>.
        </p>
      </DocAccordion>
    </div>
  );
}
