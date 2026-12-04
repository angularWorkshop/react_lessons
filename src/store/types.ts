export interface User {
  name: string;
}

export interface SessionSlice {
  user: User | null;
  token: string | null;
  login: (name: string) => void;
  logout: () => void;
}

export interface CartSlice {
  cartIds: string[];
  addToCart: (productId: string) => void;
  clearCart: () => void;
}

export type AppState = SessionSlice & CartSlice;
