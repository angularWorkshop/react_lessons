import type { Category } from './products';

// TODO: a query key factory.
//   all:  ['products']
//   list: (category) => ['products', 'list', { category }]   (build it from `all`)
export const productKeys = {
  all: ['products'] as const,
  list: (_category: Category) => ['products'] as readonly unknown[],
};
