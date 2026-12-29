const STORAGE_PREFIX = 'docs-banner-dismissed:';

const dismissedIds = new Set<string>();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

function isDismissed(id: string): boolean {
  if (dismissedIds.has(id)) {
    return true;
  }

  try {
    return localStorage.getItem(STORAGE_PREFIX + id) === '1';
  } catch {
    return false;
  }
}

function dismiss(id: string) {
  dismissedIds.add(id);

  try {
    localStorage.setItem(STORAGE_PREFIX + id, '1');
  } catch {
    // Storage can be blocked or full: the banner stays hidden for this visit.
  }

  listeners.forEach((listener) => listener());
}

export { dismiss, isDismissed, subscribe };
