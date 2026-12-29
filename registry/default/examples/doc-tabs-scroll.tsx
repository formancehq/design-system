import { DocTab, DocTabs } from '@/components/ui-fragments/doc-tabs';

const events = [
  'Committed transactions',
  'Reverted transactions',
  'Saved metadata',
  'Deleted metadata',
];

export default function DocTabsScroll() {
  return (
    <DocTabs className="w-full max-w-xs">
      {events.map((event) => (
        <DocTab key={event} label={event}>
          <p>The ledger sends this event: {event.toLowerCase()}.</p>
        </DocTab>
      ))}
    </DocTabs>
  );
}
