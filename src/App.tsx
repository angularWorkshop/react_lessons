import { useState, type ReactElement } from 'react';

import { filterProducts } from './filter-products';
import { PRODUCTS } from './products';

export function App(): ReactElement {
  // Minimal state: only what the user typed and clicked.
  const [query, setQuery] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  // Everything else is derived during render.
  const visible = filterProducts(PRODUCTS, query, inStockOnly);
  const hasFilters = query !== '' || inStockOnly;

  function resetFilters(): void {
    setQuery('');
    setInStockOnly(false);
  }

  return (
    <main className="page">
      <h1>Product catalog</h1>

      <div className="filters">
        <input
          aria-label="Search products"
          placeholder="Search…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) => setInStockOnly(event.target.checked)}
          />
          In stock only
        </label>
        <button type="button" onClick={resetFilters} disabled={!hasFilters}>
          Reset filters
        </button>
      </div>

      <p>
        Showing {visible.length} of {PRODUCTS.length}
      </p>

      {visible.length === 0 ? (
        <p>No products found</p>
      ) : (
        <ul aria-label="Products">
          {visible.map((product) => (
            <li key={product.id}>{product.name}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
