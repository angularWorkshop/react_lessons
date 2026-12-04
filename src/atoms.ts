import { atom } from 'jotai';

export const celsiusAtom = atom(20);

// TODO: read-write derived atom.
//   read:  (get) => get(celsiusAtom) * 9 / 5 + 32
//   write: (get, set, fahrenheit: number) => set(celsiusAtom, (fahrenheit - 32) * 5 / 9)
export const fahrenheitAtom = atom(
  (_get) => 0,
  (_get, _set, _fahrenheit: number) => {},
);

export const readingsAtom = atom<number[]>([]);

// TODO: write-only atom (first argument is null) that appends get(celsiusAtom) to readingsAtom
export const saveReadingAtom = atom(null, (_get, _set) => {});

// TODO: read-only derived atom: null for an empty list, otherwise the average of readings
export const averageAtom = atom<number | null>((_get) => null);
