export type Category = 'all' | 'books' | 'games';

export interface Product {
  id: number;
  name: string;
  category: Exclude<Category, 'all'>;
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Clean Code', category: 'books' },
  { id: 2, name: 'Refactoring', category: 'books' },
  { id: 3, name: 'Chess', category: 'games' },
  { id: 4, name: 'Go board', category: 'games' },
];

export const calls: Category[] = [];

export function resetCalls(): void {
  calls.length = 0;
}

export async function fetchProducts(category: Category): Promise<Product[]> {
  calls.push(category);
  await new Promise((resolve) => setTimeout(resolve, 30));
  return category === 'all' ? [...PRODUCTS] : PRODUCTS.filter((product) => product.category === category);
}
