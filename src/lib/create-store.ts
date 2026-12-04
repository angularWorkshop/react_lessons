export type Listener = () => void;

export interface Store<T extends object> {
  getState: () => T;
  setState: (patch: Partial<T> | ((state: T) => Partial<T>)) => void;
  subscribe: (listener: Listener) => () => void;
}

export function createStore<T extends object>(initialState: T): Store<T> {
  let state = initialState;
  const listeners = new Set<Listener>();

  return {
    getState: () => state,

    setState: (patch) => {
      const partial = typeof patch === 'function' ? patch(state) : patch;
      const changed = Object.keys(partial).some(
        (key) => !Object.is(partial[key as keyof T], state[key as keyof T]),
      );

      if (!changed) {
        return;
      }

      // Never mutate: a new object tells React that the snapshot changed.
      state = { ...state, ...partial };
      listeners.forEach((listener) => listener());
    },

    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
