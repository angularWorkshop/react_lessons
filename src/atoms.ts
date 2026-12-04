import { atom } from 'jotai';

// Primitive atom: the single source of truth.
export const celsiusAtom = atom(20);

// Read-write derived atom: no value of its own, it reads and writes celsiusAtom.
export const fahrenheitAtom = atom(
  (get) => (get(celsiusAtom) * 9) / 5 + 32,
  (_get, set, fahrenheit: number) => set(celsiusAtom, ((fahrenheit - 32) * 5) / 9),
);

export const readingsAtom = atom<number[]>([]);

// Write-only "action" atom: the first argument (read) is null.
export const saveReadingAtom = atom(null, (get, set) => {
  set(readingsAtom, [...get(readingsAtom), get(celsiusAtom)]);
});

// Read-only derived atom.
export const averageAtom = atom((get) => {
  const readings = get(readingsAtom);
  if (readings.length === 0) return null;
  return readings.reduce((sum, value) => sum + value, 0) / readings.length;
});
