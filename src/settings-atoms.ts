import { atom } from 'jotai';

export type Theme = 'light' | 'dark';

export const MIN_FONT = 12;
export const MAX_FONT = 24;

// TODO: replace with atomWithStorage from 'jotai/utils' (getOnInit reads storage when the module loads,
// so the very first render already shows the saved value):
//   atomWithStorage<Theme>('settings:theme', 'light', undefined, { getOnInit: true })
//   atomWithStorage('settings:font-size', 16, undefined, { getOnInit: true })
export const themeAtom = atom<Theme>('light');
export const fontSizeAtom = atom(16);

// TODO: write-only atom: add `delta` to the font size, keep the result within MIN_FONT..MAX_FONT
export const changeFontSizeAtom = atom(null, (_get, _set, _delta: number) => {});

// TODO: write-only atom: set RESET (from 'jotai/utils') to both storage atoms
export const resetSettingsAtom = atom(null, (_get, _set) => {});
