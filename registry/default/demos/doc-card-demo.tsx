import { ArrowRightLeft, BookOpen, CreditCard, Users } from 'lucide-react';

import { DocCard, DocCardGroup } from '@/components/ui-fragments/doc-card';

export default function DocCardDemo() {
  return (
    <DocCardGroup className="w-full max-w-2xl">
      <DocCard
        title="Ledger"
        description="Record every movement of money in one place."
        icon={BookOpen}
        href="#ledger"
      />
      <DocCard
        title="Accounts"
        description="Give each user a balance. You do not need to create an account before you use it."
        icon={Users}
        href="#accounts"
      />
      <DocCard
        title="Transactions"
        description="Move funds between accounts."
        icon={ArrowRightLeft}
        href="#transactions"
      />
      <DocCard
        title="Payments"
        description="Connect your payment providers."
        icon={CreditCard}
        href="#payments"
      />
    </DocCardGroup>
  );
}
