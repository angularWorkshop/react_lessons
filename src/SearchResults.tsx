import { memo, type ReactElement } from 'react';

const PRODUCTS = Array.from({ length: 50000 }, (_, index) => {
  const id = index + 1;
  return `Product ${id.toString().padStart(5, '0')}`;
});

const MAX_RESULTS = 200;

// Each card burns ~1 ms of CPU on every render, so 200 cards take ~200 ms.
// In tests the delay is switched off to keep them fast.
const ITEM_RENDER_MS = import.meta.env.MODE === 'test' ? 0 : 1;

function filterProducts(query: string): string[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return PRODUCTS.slice(0, MAX_RESULTS);
  }

  return PRODUCTS.filter((product) => product.toLowerCase().includes(normalizedQuery)).slice(
    0,
    MAX_RESULTS,
  );
}

function SlowItem({ product }: { product: string }): ReactElement {
  const start = performance.now();
  while (performance.now() - start < ITEM_RENDER_MS) {
    // Busy loop: imitates an expensive card.
  }

  return (
    <li className="result-card">
      <span className="result-card__badge">Catalog</span>
      <strong>{product}</strong>
    </li>
  );
}

type SearchResultsProps = {
  query: string;
};

// memo: when the parent re-renders with the same query, the list is skipped.
export const SearchResults = memo(function SearchResults({
  query,
}: SearchResultsProps): ReactElement {
  const products = filterProducts(query);

  return (
    <>
      <p className="results-count">{products.length} visible cards</p>
      <ul className="results-grid" aria-label="Search results">
        {products.map((product) => (
          <SlowItem key={product} product={product} />
        ))}
      </ul>
    </>
  );
});
