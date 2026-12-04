import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { fireEvent, render, screen } from '@testing-library/react';

import { App } from '../../src/App';
import { makeStore } from '../../src/app/store';
import {
  completedCleared,
  filterChanged,
  selectRemainingCount,
  selectVisibleTodos,
  todoAdded,
  todoToggled,
} from '../../src/features/todos/todos-slice';

function storeWith(...texts: string[]) {
  const store = makeStore();
  texts.forEach((text) => store.dispatch(todoAdded(text)));
  return store;
}

describe('Redux Toolkit 1 — slice', () => {
  it('todoAdded trims the text and creates an unfinished todo', () => {
    const store = storeWith('  Learn RTK  ');
    const [todo] = store.getState().todos.items;

    expect(todo).toMatchObject({ text: 'Learn RTK', completed: false });
    expect(typeof todo!.id).toBe('string');
  });

  it('todoToggled flips completed without mutating the previous state', () => {
    const store = storeWith('A');
    const before = store.getState();
    const id = before.todos.items[0]!.id;

    store.dispatch(todoToggled(id));

    expect(store.getState().todos.items[0]!.completed).toBe(true);
    expect(before.todos.items[0]!.completed).toBe(false);
  });

  it('completedCleared removes finished todos', () => {
    const store = storeWith('A', 'B');
    store.dispatch(todoToggled(store.getState().todos.items[0]!.id));

    store.dispatch(completedCleared());

    expect(store.getState().todos.items.map((todo) => todo.text)).toEqual(['B']);
  });
});

describe('Redux Toolkit 1 — selectors', () => {
  it('filters visible todos and counts the remaining ones', () => {
    const store = storeWith('A', 'B', 'C');
    store.dispatch(todoToggled(store.getState().todos.items[1]!.id));
    store.dispatch(filterChanged('active'));

    expect(selectVisibleTodos(store.getState()).map((todo) => todo.text)).toEqual(['A', 'C']);
    expect(selectRemainingCount(store.getState())).toBe(2);
  });

  it('selectVisibleTodos is memoized', () => {
    const store = storeWith('A', 'B');
    store.dispatch(filterChanged('active'));
    const state = store.getState();

    expect(selectVisibleTodos(state)).toBe(selectVisibleTodos(state));
  });
});

describe('Redux Toolkit 1 — UI', () => {
  it('adds, completes and filters todos', () => {
    render(<App />);

    for (const text of ['Write slice', 'Write selectors']) {
      fireEvent.change(screen.getByRole('textbox', { name: 'New todo' }), { target: { value: text } });
      fireEvent.click(screen.getByRole('button', { name: 'Add' }));
    }
    fireEvent.click(screen.getByRole('checkbox', { name: 'Write slice' }));

    expect(screen.getByText('1 items left')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'completed' }));
    expect(screen.getByText('Write slice')).toBeInTheDocument();
    expect(screen.queryByText('Write selectors')).not.toBeInTheDocument();
  });
});

describe('Redux Toolkit 1 — source checks', () => {
  const read = (file: string) => readFileSync(resolve(process.cwd(), file), 'utf8');

  it('creates typed hooks with withTypes', () => {
    const hooks = read('src/app/hooks.ts');
    expect(hooks).toMatch(/useDispatch\.withTypes<AppDispatch>\(\)/);
    expect(hooks).toMatch(/useSelector\.withTypes<RootState>\(\)/);
  });

  it('builds selectVisibleTodos with createSelector', () => {
    expect(read('src/features/todos/todos-slice.ts')).toMatch(/selectVisibleTodos\s*=\s*createSelector\(/);
  });
});
