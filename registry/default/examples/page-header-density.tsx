'use client';

import { Button } from '@/registry/default/ui/button';
import {
  PageHeader,
  PageHeaderAside,
  PageHeaderDescription,
  PageHeaderMeta,
  PageHeaderSummary,
  PageHeaderTitle,
} from '@/components/ui-fragments/page-header';

const densities = ['default', 'compact'] as const;

export default function PageHeaderDensity() {
  return (
    <div className="w-full flex flex-col gap-4">
      {densities.map((density) => (
        <div key={density} className="w-full border rounded-lg overflow-hidden">
          <PageHeader size="full" density={density} background border>
            <PageHeaderMeta>
              <PageHeaderSummary>
                <PageHeaderTitle>Ledger Overview</PageHeaderTitle>
                <PageHeaderDescription>
                  {density === 'compact'
                    ? 'Compact: py-3, a text-2xl title and a text-sm description.'
                    : 'Default: the padding of the size, and a text-4xl title.'}
                </PageHeaderDescription>
              </PageHeaderSummary>
              <PageHeaderAside>
                <Button variant="outline" size="sm">
                  Manage module
                </Button>
              </PageHeaderAside>
            </PageHeaderMeta>
          </PageHeader>
        </div>
      ))}
    </div>
  );
}
