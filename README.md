# Zustand 2: Slices and Store Access Outside React

Lesson branch for the EduTec React course exercise.

## Goal

Split one Zustand store into typed slices and use it from plain TypeScript code (an API client).

## Requirements

- `createSessionSlice` and `createCartSlice` are typed with `StateCreator<AppState, [], [], Slice>`
- `useAppStore` combines both slices with spread
- `logout` clears the session AND the cart (cross-slice update through `set`)
- `authHeaders()` and `handleUnauthorized()` in `src/api/client.ts` use `useAppStore.getState()` — no hooks
- the cart ignores duplicate product ids

## Files to edit

- `src/store/session-slice.ts`
- `src/store/cart-slice.ts`
- `src/store/app-store.ts`
- `src/api/client.ts`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
