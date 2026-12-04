import type { StateCreator } from 'zustand';

import type { AppState, SessionSlice } from './types';

// The slice knows the shape of the WHOLE store (AppState), so it may touch other slices.
export const createSessionSlice: StateCreator<AppState, [], [], SessionSlice> = (set) => ({
  user: null,
  token: null,
  login: (name) => set({ user: { name }, token: `token-${name.toLowerCase()}` }),
  logout: () => set({ user: null, token: null, cartIds: [] }),
});
