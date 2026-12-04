import {
  keepPreviousData,
  QueryClient,
  QueryClientProvider,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useState, type ReactElement } from 'react';

import { productKeys } from './api/product-keys';
import { fetchProducts, type Category } from './api/products';

const CATEGORIES: Category[] = ['all', 'books', 'games'];

export function ProductCatalog(): ReactElement {
  const [category, setCategory] = useState<Category>('all');
  const queryClient = useQueryClient();

  const { data, isPending, isPlaceholderData } = useQuery({
    queryKey: productKeys.list(category),
    queryFn: () => fetchProducts(category),
    staleTime: 60_000,
    placeholderData: keepPreviousData,
  });

  return (
    <section>
      <div className="row" role="group" aria-label="Category">
        {CATEGORIES.map((value) => (
          <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>
            {value}
          </button>
        ))}
        <button type="button" onClick={() => void queryClient.invalidateQueries({ queryKey: productKeys.all })}>
          Refresh
        </button>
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
