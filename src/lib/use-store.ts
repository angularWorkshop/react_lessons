import { useSyncExternalStore } from 'react';

import type { Store } from './create-store';

export function useStore<T extends object, U>(store: Store<T>, selector: (state: T) => U): U {
  // The selector runs on every snapshot read; React re-renders only when the result is different (Object.is).
  return useSyncExternalStore(
    store.subscribe,
    () => selector(store.getState()),
    () => selector(store.getState()),
  );
}
