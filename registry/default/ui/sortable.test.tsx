import type { Active, DndContextProps, Over } from '@dnd-kit/core';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';

import { Sortable } from './sortable';

const dndContext = vi.hoisted((): { props?: DndContextProps } => ({}));

vi.mock('@dnd-kit/core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@dnd-kit/core')>()),
  DndContext: (props: DndContextProps) => {
    dndContext.props = props;

    return null;
  },
}));

const items = ['a', 'b', 'c'];

function sortableData(id: string) {
  return { current: { sortable: { index: items.indexOf(id) } } };
}

function activeItem(id: string): Active {
  return {
    id,
    data: sortableData(id),
    rect: { current: { initial: null, translated: null } },
  };
}

function overItem(id: string): Over {
  return {
    id,
    data: sortableData(id),
    rect: { top: 0, right: 0, bottom: 0, left: 0, width: 0, height: 0 },
    disabled: false,
  };
}

function renderAnnouncements() {
  renderToStaticMarkup(<Sortable value={items} />);
  const announcements = dndContext.props?.accessibility?.announcements;
  if (!announcements) throw new Error('Sortable gave no announcements');

  return announcements;
}

it('commits a move made with the keyboard, whose activator event dnd-kit prevents', () => {
  const onValueChange = vi.fn();
  const activatorEvent = new Event('keydown', { cancelable: true });
  activatorEvent.preventDefault();

  renderToStaticMarkup(
    <Sortable value={items} onValueChange={onValueChange} />
  );
  dndContext.props?.onDragEnd?.({
    activatorEvent,
    active: activeItem('c'),
    over: overItem('a'),
    collisions: null,
    delta: { x: 0, y: 0 },
  });

  expect(onValueChange.mock.calls).toEqual([[['c', 'a', 'b']]]);
});

it('gives no announcement on a move, which dnd-kit can run after the drop', () => {
  expect(renderAnnouncements().onDragMove).toBeUndefined();
});

it('keeps the grab announcement until the item leaves its position', () => {
  const announcements = renderAnnouncements();
  const active = activeItem('b');
  const over = (id: string) =>
    announcements.onDragOver({ active, over: overItem(id) });

  announcements.onDragStart({ active });
  expect(over('b')).toBeUndefined();
  expect(over('a')).toBe('Sortable item "b" moved to position 1 of 3.');
  expect(over('b')).toBe('Sortable item "b" moved to position 2 of 3.');

  announcements.onDragStart({ active });
  expect(over('b')).toBeUndefined();
});
