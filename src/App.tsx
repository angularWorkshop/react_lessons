import { useEffect, useState, type ReactElement } from 'react';

import { filterProducts } from './filter-products';
import { PRODUCTS, type Product } from './products';

export function App(): ReactElement {
  const [query, setQuery] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  // TODO: this is a copy of data that can be computed from query + inStockOnly.
  // Remove `visible` / `count` state and the effect below,
  // compute the list with filterProducts(...) right during render.
  const [visible, setVisible] = useState<Product[]>(PRODUCTS);
  const [count, setCount] = useState(PRODUCTS.length);

  useEffect(() => {
    const next = filterProducts(PRODUCTS, query, inStockOnly);
    setVisible(next);
    setCount(next.length);
  }, [query]); // a typical bug: inStockOnly is missing here

  function resetFilters(): void {
    // TODO: reset both the query and the checkbox
    setQuery('');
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
        <button type="button" onClick={resetFilters}>
          Reset filters
        </button>
      </div>

      <p>
        Showing {count} of {PRODUCTS.length}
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
