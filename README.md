# State Map 1: Derived State

Lesson branch for the EduTec React course exercise.

## Goal

Keep only the minimal state (search query and the in-stock flag) and compute the visible list and counters during render.

## Requirements

- implement `filterProducts(products, query, inStockOnly)` as a pure function (case-insensitive, trims the query)
- do not store the filtered list or counters in `useState`
- do not sync derived values with `useEffect`
- show `Showing N of M` and the `No products found` message
- `Reset filters` clears both the query and the checkbox

## Files to edit

- `src/filter-products.ts`
- `src/App.tsx`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
