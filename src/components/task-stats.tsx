import type { ReactElement } from 'react';

import { useTaskStore } from '../store/task-store';

export function TaskStats(): ReactElement {
  // TODO: this subscribes to the whole store, so stats re-render when the filter changes.
  // Select { total, done } with one selector wrapped in useShallow from 'zustand/react/shallow'.
  const { tasks } = useTaskStore();
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;

  return (
    <p className="muted">
      Done: {done} / {total}
    </p>
  );
}
