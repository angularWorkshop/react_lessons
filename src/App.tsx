import { useState, useTransition, type ChangeEvent, type ReactElement } from 'react';

import { SearchResults } from './SearchResults';

export function App(): ReactElement {
  const [inputValue, setInputValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  const resultsLabel = searchQuery ? `Results for "${searchQuery}"` : 'Trending inventory';

  function handleChange(event: ChangeEvent<HTMLInputElement>): void {
    const nextValue = event.target.value;

    setInputValue(nextValue);
    startTransition(() => {
      setSearchQuery(nextValue);
    });
  }

  return (
    <main className="app-shell">
      <section className="search-panel">
        <p className="search-panel__eyebrow">Topic 19.1</p>
        <h1>Transition search workspace</h1>
        <p className="search-panel__description">
          Keep the input responsive while a slow list of results re-renders.
        </p>

        <label className="search-input">
          <span>Search 50k products</span>
          <input
            type="search"
            placeholder="Type product id"
            value={inputValue}
            onChange={handleChange}
          />
        </label>

        <div className="results-summary">
          <p>{isPending ? 'Updating results...' : resultsLabel}</p>
        </div>

        <SearchResults query={searchQuery} />
      </section>
    </main>
  );
}
