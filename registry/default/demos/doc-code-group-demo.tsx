import {
  DocCodeGroup,
  type TDocCodeFile,
} from '@/components/ui-fragments/doc-code-group';

const files: TDocCodeFile[] = [
  {
    title: 'payment.num',
    language: 'numscript',
    code: `send [USD/2 1000] (
  source = @users:001
  destination = {
    2% to @platform:fees
    remaining to @merchants:042
  }
)`,
  },
  {
    title: 'payment.sh',
    language: 'bash',
    code: 'fctl ledger transactions num payment.num --ledger main',
  },
  {
    title: 'postings.json',
    language: 'json',
    code: `[
  {
    "source": "users:001",
    "destination": "platform:fees",
    "asset": "USD/2",
    "amount": 20
  },
  {
    "source": "users:001",
    "destination": "merchants:042",
    "asset": "USD/2",
    "amount": 980
  }
]`,
  },
];

export default function DocCodeGroupDemo() {
  return <DocCodeGroup files={files} className="w-full max-w-2xl" />;
}
