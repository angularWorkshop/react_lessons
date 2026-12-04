# Server State 1: Query Keys and Cache

Lesson branch for the EduTec React course exercise.

## Goal

Make the product list cache work per category: correct query keys, staleTime, placeholder data and invalidation.

## Requirements

- `productKeys.all` is `['products']`, `productKeys.list(category)` is `['products', 'list', { category }]`
- the list query uses `productKeys.list(category)` — the key contains everything the request depends on
- `staleTime: 60_000`: going back to a category that is already loaded does not hit the server
- `placeholderData: keepPreviousData`: the old list stays on screen with `Updating…` while a new category loads
- `Refresh` invalidates every query under `productKeys.all`

## Files to edit

- `src/api/product-keys.ts`
- `src/App.tsx`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
