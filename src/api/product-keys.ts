import type { Category } from './products';

// A query key factory: one place that knows how keys are built.
// Keys go from general to specific, so ['products'] matches every product query.
export const productKeys = {
  all: ['products'] as const,
  list: (category: Category) => [...productKeys.all, 'list', { category }] as const,
};
