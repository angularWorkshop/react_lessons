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
      reducer(_state, _action: PayloadAction<Todo>) {
        // TODO: push the todo into state.items (Immer allows "mutations" here)
      },
      prepare(text: string) {
        // TODO: trim the text; the id comes from nanoid(); completed is false
        return { payload: { id: nanoid(), text, completed: true } };
      },
    },
    todoToggled(_state, _action: PayloadAction<string>) {
      // TODO: find the todo by id and flip `completed`
    },
    filterChanged(_state, _action: PayloadAction<TodosFilter>) {
      // TODO: save the filter
    },
    completedCleared(_state) {
      // TODO: keep only unfinished todos
    },
  },
  selectors: {
    selectTodos: (state) => state.items,
    selectFilter: (state) => state.filter,
  },
});

export const { todoAdded, todoToggled, filterChanged, completedCleared } = todosSlice.actions;
export const { selectTodos, selectFilter } = todosSlice.selectors;

// TODO: rewrite with createSelector([selectTodos, selectFilter], (items, filter) => ...)
// Right now a NEW array is created on every call, so components re-render on any action.
export const selectVisibleTodos = (state: { todos: TodosState }): Todo[] => [...selectTodos(state)];

// TODO: number of unfinished todos (createSelector is welcome here too)
export const selectRemainingCount = createSelector([selectTodos], (_items) => 0);
