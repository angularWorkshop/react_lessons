# Redux Toolkit 1: createSlice, Typed Hooks, Selectors

Completed solution for the EduTec React course exercise.

## Goal

Write a todos slice with Redux Toolkit, typed hooks and memoized selectors.

## Requirements

- reducers `todoAdded` (with a `prepare` callback that trims the text and creates the todo), `todoToggled`, `filterChanged`, `completedCleared`
- write reducers in the "mutating" style — Immer turns it into immutable updates
- `selectVisibleTodos` is built with `createSelector` and returns the same array for the same input
- `selectRemainingCount` counts unfinished todos
- `useAppDispatch` / `useAppSelector` are created with `.withTypes<...>()`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
