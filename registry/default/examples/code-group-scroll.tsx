import { CodeGroup } from '@/components/ui-fragments/code-group';

const scripts = [
  { title: 'deposit.num', source: 'world', destination: 'users:001' },
  { title: 'transfer.num', source: 'users:001', destination: 'users:002' },
  { title: 'payment.num', source: 'users:002', destination: 'merchants:042' },
  { title: 'payout.num', source: 'merchants:042', destination: 'world' },
];

export default function CodeGroupScroll() {
  return (
    <CodeGroup
      className="w-full max-w-xs"
      files={scripts.map(({ title, source, destination }) => ({
        title,
        language: 'numscript',
        code: `send [USD/2 1000] (
  source = @${source}
  destination = @${destination}
)`,
      }))}
    />
  );
}
