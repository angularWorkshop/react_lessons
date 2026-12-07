export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
}

export const CATEGORIES = ['all', 'electronics', 'clothing', 'books'] as const;
export type Category = (typeof CATEGORIES)[number];

// Unknown or missing values from the URL fall back to 'all'
export function parseCategory(value: string | null): Category {
  return CATEGORIES.find((category) => category === value) ?? 'all';
}
