import { create } from 'zustand';

export type Filter = 'all' | 'active' | 'done';

export interface Task {
  id: number;
  title: string;
  done: boolean;
}

export interface TaskState {
  tasks: Task[];
  filter: Filter;
  nextId: number;
  addTask: (title: string) => void;
  toggleTask: (id: number) => void;
  setFilter: (filter: Filter) => void;
}

export const useTaskStore = create<TaskState>()((_set) => ({
  tasks: [],
  filter: 'all',
  nextId: 1,

  addTask: (_title) => {
    // TODO: trim the title; ignore empty titles;
    // append { id: nextId, title, done: false } and increase nextId (immutably, via set)
  },

  toggleTask: (_id) => {
    // TODO: flip `done` of the task with this id (return a new array)
  },

  setFilter: (_filter) => {
    // TODO: save the filter
  },
}));

export function selectVisibleTasks(state: Pick<TaskState, 'tasks' | 'filter'>): Task[] {
  // TODO: 'active' → not done, 'done' → done, 'all' → every task
  return state.tasks;
}
