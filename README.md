# Jotai 1: Atoms, Derived Atoms, Action Atoms

Lesson branch for the EduTec React course exercise.

## Goal

Build a temperature converter where only Celsius is stored and everything else is derived from it.

## Requirements

- `celsiusAtom` is the only primitive value for the current temperature
- `fahrenheitAtom` is a read-write derived atom: reading converts from Celsius, writing converts back
- `saveReadingAtom` is a write-only atom that appends the current Celsius value to `readingsAtom`
- `averageAtom` is a read-only derived atom (`null` for an empty list)
- every `<Provider>` gets its own independent set of values

## Files to edit

- `src/atoms.ts`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
