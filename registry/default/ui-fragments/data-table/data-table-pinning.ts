import type { CSSProperties } from 'react';

import type { RowData } from '@tanstack/react-table';

import type { Column } from '@/components/ui-fragments/data-table/data-table-features';

const COLUMN_RULE = '1px solid var(--border)';

export const getCommonPinningStyles = <TData extends RowData>(
  column: Column<TData>,
  isLastRow?: boolean,
  hasStartPinnedColumns?: boolean
): CSSProperties => {
  const isPinned = column.getIsPinned();
  const isLastStartPinnedColumn =
    isPinned === 'start' && column.getIsLastColumn('start');
  const isFirstCenterColumnAfterStartPins =
    hasStartPinnedColumns && !isPinned && column.getIsFirstColumn('center');
  const setsAnotherPinInset =
    (isPinned === 'start' && !isLastStartPinnedColumn) ||
    (isPinned === 'end' && !column.getIsFirstColumn('end'));
  const fitsContent =
    column.columnDef.meta?.fitsContent && !setsAnotherPinInset;

  return {
    borderInlineEnd:
      isLastStartPinnedColumn && !column.getIsLastColumn()
        ? COLUMN_RULE
        : undefined,
    borderInlineStart: column.getIsFirstColumn()
      ? undefined
      : isFirstCenterColumnAfterStartPins
        ? 'none'
        : COLUMN_RULE,
    borderBlockEnd: !isLastRow ? COLUMN_RULE : undefined,
    insetInlineStart:
      isPinned === 'start' ? `${column.getStart('start')}px` : undefined,
    insetInlineEnd:
      isPinned === 'end' ? `${column.getAfter('end')}px` : undefined,
    position: isPinned ? 'sticky' : 'relative',
    width: fitsContent ? '1%' : column.getSize(),
    ...((fitsContent || setsAnotherPinInset) && {
      boxSizing: 'border-box',
      minWidth: column.getSize(),
    }),
    ...(setsAnotherPinInset && { maxWidth: column.getSize() }),
    zIndex: isPinned ? 1 : 0,
  };
};
