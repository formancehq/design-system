import type { DndContextProps } from '@dnd-kit/core';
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

it('commits a move made with the keyboard, whose activator event dnd-kit prevents', () => {
  const onValueChange = vi.fn();
  const activatorEvent = new Event('keydown', { cancelable: true });
  activatorEvent.preventDefault();

  renderToStaticMarkup(
    <Sortable value={['a', 'b', 'c']} onValueChange={onValueChange} />
  );
  dndContext.props?.onDragEnd?.({
    activatorEvent,
    active: {
      id: 'c',
      data: { current: undefined },
      rect: { current: { initial: null, translated: null } },
    },
    over: {
      id: 'a',
      data: { current: undefined },
      rect: { top: 0, right: 0, bottom: 0, left: 0, width: 0, height: 0 },
      disabled: false,
    },
    collisions: null,
    delta: { x: 0, y: 0 },
  });

  expect(onValueChange.mock.calls).toEqual([[['c', 'a', 'b']]]);
});
