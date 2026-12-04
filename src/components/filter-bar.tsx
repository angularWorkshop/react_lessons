import type { ReactElement } from 'react';

import { useTaskStore, type Filter } from '../store/task-store';

const FILTERS: Filter[] = ['all', 'active', 'done'];

export function FilterBar(): ReactElement {
  // Two separate primitive selectors: the component ignores changes in `tasks`.
  const filter = useTaskStore((state) => state.filter);
  const setFilter = useTaskStore((state) => state.setFilter);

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
