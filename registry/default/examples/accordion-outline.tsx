import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';

export default function AccordionOutline() {
  return (
    <Accordion
      variant="outline"
      multiple
      hiddenUntilFound
      defaultValue={['transaction']}
      className="max-w-2xl"
    >
      <AccordionItem value="account">
        <AccordionTrigger>What is an account?</AccordionTrigger>
        <AccordionContent>
          An account holds the balances of one or more assets.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="transaction">
        <AccordionTrigger>What is a transaction?</AccordionTrigger>
        <AccordionContent>
          A transaction is a list of postings. Each posting has a source, a
          destination, an amount and an asset.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="numscript">
        <AccordionTrigger>What is Numscript?</AccordionTrigger>
        <AccordionContent>
          Numscript is a language that describes how money moves between
          accounts.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
