import { useState, type FormEvent, type ReactElement } from 'react';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import {
  completedCleared,
  filterChanged,
  selectFilter,
  selectRemainingCount,
  selectVisibleTodos,
  todoAdded,
  todoToggled,
  type TodosFilter,
} from './todos-slice';

const FILTERS: TodosFilter[] = ['all', 'active', 'completed'];

export function TodosPage(): ReactElement {
  const dispatch = useAppDispatch();
  const todos = useAppSelector(selectVisibleTodos);
  const remaining = useAppSelector(selectRemainingCount);
  const filter = useAppSelector(selectFilter);
  const [draft, setDraft] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!draft.trim()) return;
    dispatch(todoAdded(draft));
    setDraft('');
  }

  return (
    <section>
      <form className="row" onSubmit={handleSubmit}>
        <input aria-label="New todo" value={draft} onChange={(event) => setDraft(event.target.value)} />
        <button type="submit">Add</button>
      </form>

      <div className="row" role="group" aria-label="Filter">
        {FILTERS.map((value) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => dispatch(filterChanged(value))}>
            {value}
          </button>
        ))}
      </div>

      <ul aria-label="Todos">
        {todos.map((todo) => (
          <li key={todo.id}>
            <label>
              <input type="checkbox" checked={todo.completed} onChange={() => dispatch(todoToggled(todo.id))} />
              {todo.text}
            </label>
          </li>
        ))}
      </ul>

      <div className="row">
        <span>{remaining} items left</span>
        <button type="button" onClick={() => dispatch(completedCleared())}>
          Clear completed
        </button>
      </div>
    </section>
  );
}
