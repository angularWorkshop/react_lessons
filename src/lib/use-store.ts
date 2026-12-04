import type { Store } from './create-store';

export function useStore<T extends object, U>(store: Store<T>, selector: (state: T) => U): U {
  // TODO: this reads the state once and never subscribes, so the component will not update.
  // Use useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) from 'react',
  // where the snapshot is selector(store.getState()).
  return selector(store.getState());
}
