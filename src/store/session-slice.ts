import type { StateCreator } from 'zustand';

import type { AppState, SessionSlice } from './types';

export const createSessionSlice: StateCreator<AppState, [], [], SessionSlice> = (set) => ({
  user: null,
  token: null,
  // TODO: login(name) → user = { name }, token = `token-${name in lower case}`
  login: (_name) => {},
  // TODO: logout() → user = null, token = null AND empty the cart (cartIds lives in another slice,
  // but `set` works with the whole AppState)
  logout: () => set({ user: null }),
});
