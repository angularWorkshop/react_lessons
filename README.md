# Topic 8.1: Autofocus Search Input

Starter version for the EduTec React course exercise.

## Goal

Pass an input ref through a reusable search component as a regular prop (React 19).

## Requirements

- create a `SearchInput` component for the textbox UI
- focus the input from the parent by clicking a button
- accept `ref?: Ref<HTMLInputElement>` as a regular prop, without `forwardRef`
- keep the input fully controlled by React state

## What to finish

- replace the `inputRef` prop with an optional `ref` prop
- pass that `ref` to the native `<input>` and give it `ref={inputRef}` in `App`
- make the focus button work through `inputRef.current?.focus()`

## Scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run test`
- `npm run check`
