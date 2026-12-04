# Zustand 1: Selectors and useShallow

Lesson branch for the EduTec React course exercise.

## Goal

Finish a task store and make every component subscribe only to the data it renders.

## Requirements

- implement `addTask` (trims, ignores empty titles), `toggleTask`, `setFilter`
- implement the pure selector `selectVisibleTasks(state)`
- `FilterBar` selects only `filter` and `setFilter` and does not re-render when tasks change
- `TaskStats` selects an object `{ total, done }` through `useShallow` and does not re-render when the filter changes
- import `useShallow` from `zustand/react/shallow`

## Files to edit

- `src/store/task-store.ts`
- `src/components/task-stats.tsx`
- `src/components/filter-bar.tsx`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
