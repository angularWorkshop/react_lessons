import { atom } from 'jotai';
import { atomWithStorage, RESET } from 'jotai/utils';

export type Theme = 'light' | 'dark';

export const MIN_FONT = 12;
export const MAX_FONT = 24;

// getOnInit: read localStorage right away, so the first render already has the saved value.
export const themeAtom = atomWithStorage<Theme>('settings:theme', 'light', undefined, { getOnInit: true });
export const fontSizeAtom = atomWithStorage('settings:font-size', 16, undefined, { getOnInit: true });

export const changeFontSizeAtom = atom(null, (get, set, delta: number) => {
  const next = Math.min(MAX_FONT, Math.max(MIN_FONT, get(fontSizeAtom) + delta));
  set(fontSizeAtom, next);
});

// RESET returns the initial value and removes the key from storage.
export const resetSettingsAtom = atom(null, (_get, set) => {
  set(themeAtom, RESET);
  set(fontSizeAtom, RESET);
});
