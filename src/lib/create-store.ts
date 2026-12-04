export type Listener = () => void;

export interface Store<T extends object> {
  getState: () => T;
  setState: (patch: Partial<T> | ((state: T) => Partial<T>)) => void;
  subscribe: (listener: Listener) => () => void;
}

export function createStore<T extends object>(initialState: T): Store<T> {
  const state = initialState;

  return {
    getState: () => state,

    setState: (_patch) => {
      // TODO:
      // 1. patch can be an object or a function (state) => partial
      // 2. if no key actually changed (Object.is), do nothing
      // 3. otherwise create a NEW state object: { ...state, ...partial }
      // 4. call every subscribed listener
    },

    subscribe: (_listener) => {
      // TODO: remember the listener (a Set is handy) and return a function that removes it
      return () => {};
    },
  };
}
