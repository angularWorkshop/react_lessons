import type { Product } from './products';

export function filterProducts(products: Product[], _query: string, _inStockOnly: boolean): Product[] {
  // TODO: return a new array:
  // 1. keep products whose name contains the query (case-insensitive, trimmed)
  // 2. when inStockOnly is true, keep only products with inStock === true
  // The function must be pure: no state, no mutation of `products`.
  return products;
}
