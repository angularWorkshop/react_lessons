import type { ReactElement } from 'react';

import { useTaskStore, type Filter } from '../store/task-store';

const FILTERS: Filter[] = ['all', 'active', 'done'];

export function FilterBar(): ReactElement {
  // TODO: this subscribes to the WHOLE store, so the bar re-renders on every new task.
  // Select only `filter` and `setFilter` (two separate selectors).
  const { filter, setFilter } = useTaskStore();

  return (
    <div className="row" role="group" aria-label="Filter">
      {FILTERS.map((value) => (
        <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>
          {value}
        </button>
      ))}
    </div>
  );
}
