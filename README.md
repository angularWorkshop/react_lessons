# Redux Toolkit 2: RTK Query Cache and Tags

Lesson branch for the EduTec React course exercise.

## Goal

Describe server data with RTK Query: one cached list query and two mutations that refresh it through tags.

## Requirements

- `getNotes` is a query that `providesTags: ['Note']`
- `addNote` and `deleteNote` are mutations that call the fake server and `invalidatesTags: ['Note']`
- the server is not called again when a second component reads the same list
- the store already contains `notesApi.reducer` and `notesApi.middleware` — keep them
- the fake server is in `src/server/fake-server.ts`; do not use `fetch`

## Files to edit

- `src/services/notes-api.ts`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
