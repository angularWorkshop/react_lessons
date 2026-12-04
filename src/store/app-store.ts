import { create } from 'zustand';

import type { AppState } from './types';

// TODO: combine the slices:
// create<AppState>()((...args) => ({ ...createSessionSlice(...args), ...createCartSlice(...args) }))
export const useAppStore = create<AppState>()(() => ({
  user: null,
  token: null,
  cartIds: [],
  login: () => {},
  logout: () => {},
  addToCart: () => {},
  clearCart: () => {},
}));
