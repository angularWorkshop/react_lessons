export interface Product {
  id: string;
  name: string;
  inStock: boolean;
}

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'React Handbook', inStock: true },
  { id: 'p2', name: 'TypeScript Deep Dive', inStock: false },
  { id: 'p3', name: 'React Patterns', inStock: false },
  { id: 'p4', name: 'Vite Cookbook', inStock: true },
  { id: 'p5', name: 'Testing React Apps', inStock: true },
];
