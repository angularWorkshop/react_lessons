# Jotai 2: Persisted Settings with atomWithStorage

Lesson branch for the EduTec React course exercise.

## Goal

Keep user settings in atoms that survive a page reload.

## Requirements

- `themeAtom` and `fontSizeAtom` use `atomWithStorage` with keys `settings:theme` and `settings:font-size`
- both atoms pick up the saved value from localStorage (`{ getOnInit: true }` avoids a flash of default values on page load)
- `changeFontSizeAtom` is a write-only atom that changes the size by a delta and keeps it within 12–24
- `resetSettingsAtom` writes `RESET` to both atoms, which also removes the keys from localStorage

## Files to edit

- `src/settings-atoms.ts`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
