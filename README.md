# Topic 8.1: Autofocus Search Input

Completed solution for the EduTec React course exercise.

## Goal

Pass an input ref through a reusable search component as a regular prop (React 19).

## Requirements

- create a `SearchInput` component for the textbox UI
- focus the input from the parent by clicking a button
- accept `ref?: Ref<HTMLInputElement>` as a regular prop, without `forwardRef`
- keep the input fully controlled by React state

## Solution highlights

- `SearchInputProps` declares `ref?: Ref<HTMLInputElement>`
- the `ref` prop is passed to the native input element
- the parent focuses the field with `inputRef.current?.focus()`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
