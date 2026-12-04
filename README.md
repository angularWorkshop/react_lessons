# State Map 2: External Store

Lesson branch for the EduTec React course exercise.

## Goal

Build a tiny global store (the core idea behind Zustand and Redux) and connect it to React with `useSyncExternalStore`.

## Requirements

- `createStore(initial)` returns `getState`, `setState` and `subscribe`
- `setState` accepts a partial object or an updater function and merges it into the state
- listeners are not called when the state did not change; `subscribe` returns an unsubscribe function
- `useStore(store, selector)` is built on `useSyncExternalStore`
- a component re-renders only when the value returned by its selector changes

## Files to edit

- `src/lib/create-store.ts`
- `src/lib/use-store.ts`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
