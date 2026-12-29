import { afterEach, beforeEach, expect, it, vi } from 'vitest';

beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal('window', new EventTarget());
});

afterEach(() => {
  vi.unstubAllGlobals();
});

it('keeps a dismissal for the next visit, for its own id only', async () => {
  const items = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => items.set(key, value),
  });

  const visit = await import('./dismissal');
  visit.dismiss('a');

  vi.resetModules();
  const nextVisit = await import('./dismissal');

  expect(nextVisit.isDismissed('a')).toBe(true);
  expect(nextVisit.isDismissed('b')).toBe(false);
});

it('dismisses for the visit when storage throws', async () => {
  const blocked = () => {
    throw new Error('blocked');
  };
  vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked });

  const { dismiss, isDismissed, subscribe } = await import('./dismissal');
  const seen: boolean[] = [];
  subscribe(() => seen.push(isDismissed('a')));

  expect(isDismissed('a')).toBe(false);
  dismiss('a');
  expect(seen).toEqual([true]);
});
