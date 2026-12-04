import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { useState, type ReactElement } from 'react';

import { fetchProducts, type Category } from './api/products';

const CATEGORIES: Category[] = ['all', 'books', 'games'];

export function ProductCatalog(): ReactElement {
  const [category, setCategory] = useState<Category>('all');

  const { data, isPending, isPlaceholderData } = useQuery({
    // TODO: the key does not depend on the category, so every category shares one cache entry
    // and the list never changes. Use productKeys.list(category).
    queryKey: ['products'],
    queryFn: () => fetchProducts(category),
    // TODO: staleTime: 60_000 — do not refetch a category that was loaded a minute ago
    // TODO: placeholderData: keepPreviousData — keep the old list while the new one loads
  });

  return (
    <section>
      <div className="row" role="group" aria-label="Category">
        {CATEGORIES.map((value) => (
          <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>
            {value}
          </button>
        ))}
        {/* TODO: invalidate every query under productKeys.all (useQueryClient().invalidateQueries) */}
        <button type="button">Refresh</button>
      </div>

      {isPending ? <p>Loading…</p> : null}
      {isPlaceholderData ? <p className="muted">Updating…</p> : null}

      <ul aria-label="Products">
        {data?.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </section>
  );
}

export function App(): ReactElement {
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));

  return (
    <QueryClientProvider client={queryClient}>
      <main className="page">
        <h1>Query keys</h1>
        <ProductCatalog />
      </main>
    </QueryClientProvider>
  );
}
