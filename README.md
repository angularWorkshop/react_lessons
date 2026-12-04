# Server State 2: useOptimistic

Lesson branch for the EduTec React course exercise.

## Goal

Show a sent message instantly with React 19 `useOptimistic` and roll it back when the server fails.

## Requirements

- the form uses `action={...}` (React 19 form actions), not `onSubmit`
- `useOptimistic(messages, reducer)` adds a pending message with the `Sending…` label right after submit
- after the server confirms, the message stays without `Sending…`
- if the server fails, the optimistic message disappears and `Could not send: <reason>` is shown
- empty messages are not sent

## Files to edit

- `src/Chat.tsx`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
