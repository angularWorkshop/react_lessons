# Topic 19.1: startTransition Search

Starter code for the EduTec React course exercise.

## Goal

Keep a large search UI responsive by moving the expensive list update into a transition.

## Requirements

- keep the input value updating immediately
- wrap the expensive search state update in `startTransition`
- expose an `isPending` indicator while the list update is in flight
- make all tests pass

## What is incomplete

- `src/SearchResults.tsx` renders up to 200 deliberately slow cards (about 1 ms each)
- `App` still updates the search query synchronously, so the input waits for the whole list
- the component does not show a pending state yet

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
