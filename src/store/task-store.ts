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

export const useTaskStore = create<TaskState>()((set) => ({
  tasks: [],
  filter: 'all',
  nextId: 1,

  addTask: (title) => {
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }
    set((state) => ({
      tasks: [...state.tasks, { id: state.nextId, title: trimmed, done: false }],
      nextId: state.nextId + 1,
    }));
  },

  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    })),

  setFilter: (filter) => set({ filter }),
}));

// Selectors are plain functions: easy to test and to reuse.
export function selectVisibleTasks(state: Pick<TaskState, 'tasks' | 'filter'>): Task[] {
  if (state.filter === 'active') return state.tasks.filter((task) => !task.done);
  if (state.filter === 'done') return state.tasks.filter((task) => task.done);
  return state.tasks;
}
