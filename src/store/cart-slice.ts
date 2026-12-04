import type { StateCreator } from 'zustand';

import type { AppState, CartSlice } from './types';

export const createCartSlice: StateCreator<AppState, [], [], CartSlice> = (_set) => ({
  cartIds: [],
  // TODO: add the id if it is not in the cart yet (new array)
  addToCart: (_productId) => {},
  // TODO: empty the cart
  clearCart: () => {},
});
