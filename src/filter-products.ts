import type { Product } from './products';

export function filterProducts(products: Product[], query: string, inStockOnly: boolean): Product[] {
  const normalized = query.trim().toLowerCase();

  return products.filter((product) => {
    if (inStockOnly && !product.inStock) {
      return false;
    }

    return product.name.toLowerCase().includes(normalized);
  });
}
