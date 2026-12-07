import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { DataTable } from './data-table';

type TRow = { id: string };

const rows: TRow[] = Array.from({ length: 11 }, (_, index) => ({
  id: `row-${index}`,
}));

describe('DataTable without a pager', () => {
  it('draws every row', () => {
    const html = renderToStaticMarkup(
      <DataTable<TRow>
        columns={[{ accessorKey: 'id', header: 'Id' }]}
        data={rows}
        displayPagination={false}
      />
    );

    expect(html).toContain('>row-10<');
  });
});
