import type { StateCreator } from 'zustand';

import type { AppState, CartSlice } from './types';

export const createCartSlice: StateCreator<AppState, [], [], CartSlice> = (set) => ({
  cartIds: [],
  addToCart: (productId) =>
    set((state) => (state.cartIds.includes(productId) ? state : { cartIds: [...state.cartIds, productId] })),
  clearCart: () => set({ cartIds: [] }),
});
