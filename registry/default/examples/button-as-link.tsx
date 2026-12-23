import Link from 'next/link';

import { cn } from '@/lib/utils';
import { buttonVariants } from '@/registry/default/ui/button';

export default function ButtonAsLink() {
  return (
    <Link href="/docs/components/button" className={cn(buttonVariants())}>
      As Link
    </Link>
  );
}
