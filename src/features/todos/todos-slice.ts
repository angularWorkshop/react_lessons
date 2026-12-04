import { createSelector, createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';

export type TodosFilter = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export interface TodosState {
  items: Todo[];
  filter: TodosFilter;
}

const initialState: TodosState = { items: [], filter: 'all' };

export const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    todoAdded: {
      // Immer lets us "mutate" the draft; RTK produces a new immutable state.
      reducer(state, action: PayloadAction<Todo>) {
        state.items.push(action.payload);
      },
      // prepare keeps reducers pure: random ids and normalization happen here.
      prepare(text: string) {
        return { payload: { id: nanoid(), text: text.trim(), completed: false } };
      },
    },
    todoToggled(state, action: PayloadAction<string>) {
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    filterChanged(state, action: PayloadAction<TodosFilter>) {
      state.filter = action.payload;
    },
    completedCleared(state) {
      state.items = state.items.filter((item) => !item.completed);
    },
  },
  selectors: {
    selectTodos: (state) => state.items,
    selectFilter: (state) => state.filter,
  },
});

export const { todoAdded, todoToggled, filterChanged, completedCleared } = todosSlice.actions;
export const { selectTodos, selectFilter } = todosSlice.selectors;

export const selectVisibleTodos = createSelector([selectTodos, selectFilter], (items, filter) => {
  if (filter === 'active') return items.filter((item) => !item.completed);
  if (filter === 'completed') return items.filter((item) => item.completed);
  return items;
});

export const selectRemainingCount = createSelector(
  [selectTodos],
  (items) => items.filter((item) => !item.completed).length,
);
